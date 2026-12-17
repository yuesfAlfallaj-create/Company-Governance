/* طبقة البيانات: نسخة محلية (IndexedDB) + مزامنة مع ملف قاعدة البيانات في المجلد المشترك */
(function () {
  const GOV = (window.GOV = window.GOV || {});
  const DB_NAME = 'governance-platform';
  const LOG_LIMIT = 1500;

  /* ---------- IndexedDB مبسّط ---------- */
  let dbp;
  function idb() {
    if (!dbp) {
      dbp = new Promise((res, rej) => {
        const r = indexedDB.open(DB_NAME, 1);
        r.onupgradeneeded = () => r.result.createObjectStore('kv');
        r.onsuccess = () => res(r.result);
        r.onerror = () => rej(r.error);
      });
    }
    return dbp;
  }
  async function idbGet(key) {
    const db = await idb();
    return new Promise((res, rej) => {
      const r = db.transaction('kv').objectStore('kv').get(key);
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej(r.error);
    });
  }
  async function idbSet(key, val) {
    const db = await idb();
    return new Promise((res, rej) => {
      const tx = db.transaction('kv', 'readwrite');
      tx.objectStore('kv').put(val, key);
      tx.oncomplete = () => res();
      tx.onerror = () => rej(tx.error);
    });
  }
  async function idbDel(key) {
    const db = await idb();
    return new Promise((res) => {
      const tx = db.transaction('kv', 'readwrite');
      tx.objectStore('kv').delete(key);
      tx.oncomplete = () => res();
    });
  }

  /* ---------- أدوات ---------- */
  const now = () => new Date().toISOString();
  const uid = () =>
    (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2)).slice(0, 13);

  function blank() {
    const s = { app: 'governance-platform', schema: 1, org: { name: '' }, collections: {}, log: [] };
    for (const k of Object.keys(GOV.collections)) s.collections[k] = [];
    return s;
  }
  function normalize(s) {
    if (!s || typeof s !== 'object' || !s.collections) throw new Error('الملف ليس قاعدة بيانات للمنصة');
    s.org = s.org || { name: '' };
    s.log = Array.isArray(s.log) ? s.log : [];
    for (const k of Object.keys(GOV.collections)) if (!Array.isArray(s.collections[k])) s.collections[k] = [];
    return s;
  }

  /* دمج نسختين: لكل سجل تُعتمد النسخة الأحدث تعديلاً (بما فيها الحذف) */
  function merge(a, b) {
    const out = { ...a, org: (b.org && b.org._updated || '') > (a.org && a.org._updated || '') ? b.org : a.org, collections: {} };
    const keys = new Set([...Object.keys(a.collections), ...Object.keys(b.collections)]);
    for (const k of keys) {
      const m = new Map();
      for (const r of a.collections[k] || []) m.set(r.id, r);
      for (const r of b.collections[k] || []) {
        const e = m.get(r.id);
        if (!e || (r._updated || '') > (e._updated || '')) m.set(r.id, r);
      }
      out.collections[k] = [...m.values()];
    }
    const lm = new Map();
    for (const l of [...(a.log || []), ...(b.log || [])]) lm.set(l.id, l);
    out.log = [...lm.values()].sort((x, y) => (y.at > x.at ? 1 : -1)).slice(0, LOG_LIMIT);
    return out;
  }

  /* ---------- الحالة ---------- */
  let state = blank();
  const listeners = new Set();
  const emit = (why) => listeners.forEach((fn) => fn(why));

  const user = () => localStorage.getItem('gov.user') || 'مستخدم';

  function log(action, col, rec) {
    const c = GOV.collections[col];
    state.log.unshift({
      id: uid(), at: now(), by: user(), action, col,
      rid: rec.id, title: (c && rec[c.title]) || '',
    });
    if (state.log.length > LOG_LIMIT) state.log.length = LOG_LIMIT;
  }

  const store = {
    events: listeners,
    get org() { return state.org; },
    setOrg(patch) { state.org = { ...state.org, ...patch, _updated: now() }; persist(); emit('org'); },
    all(col) { return (state.collections[col] || []).filter((r) => !r._deleted); },
    get(col, id) { return (state.collections[col] || []).find((r) => r.id === id && !r._deleted); },
    log() { return state.log; },
    snapshot() { return JSON.parse(JSON.stringify(state)); },

    upsert(col, data) {
      const list = state.collections[col];
      const t = now();
      let rec = data.id && list.find((r) => r.id === data.id);
      if (rec) {
        Object.assign(rec, data, { _updated: t, _by: user() });
        log('تعديل', col, rec);
      } else {
        rec = { ...data, id: data.id || uid(), _created: t, _createdBy: user(), _updated: t, _by: user() };
        list.push(rec);
        log('إضافة', col, rec);
      }
      persist(); emit(col);
      return rec;
    },
    remove(col, id) {
      const rec = state.collections[col].find((r) => r.id === id);
      if (!rec) return;
      log('حذف', col, rec);
      Object.keys(rec).forEach((k) => { if (!['id', GOV.collections[col].title].includes(k)) delete rec[k]; });
      Object.assign(rec, { _deleted: true, _updated: now(), _by: user() });
      persist(); emit(col);
    },
    importData(data, mode) {
      const incoming = normalize(data);
      state = mode === 'replace' ? incoming : merge(state, incoming);
      persist(); emit('import');
    },
    async wipe() { state = blank(); await idbSet('state', state); emit('import'); },
  };

  /* ---------- الحفظ ---------- */
  let saveTimer;
  function persist() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(async () => {
      await idbSet('state', state);
      if (file.handle && file.status === 'connected') queueWrite();
    }, 300);
  }

  /* ---------- ملف قاعدة البيانات المشترك ---------- */
  const file = { handle: null, status: 'none', stamp: 0, name: '', lastSync: null, error: '' };
  const supported = 'showOpenFilePicker' in window;
  const pickerOpts = { types: [{ description: 'قاعدة بيانات الحوكمة', accept: { 'application/json': ['.json'] } }] };

  let chain = Promise.resolve();
  const serial = (fn) => (chain = chain.then(fn, fn));

  async function pull() {
    const f = await file.handle.getFile();
    if (f.lastModified <= file.stamp) return false;
    const txt = (await f.text()).trim();
    file.stamp = f.lastModified;
    if (!txt) return false;
    state = merge(state, normalize(JSON.parse(txt)));
    await idbSet('state', state);
    return true;
  }
  async function write() {
    const changed = await pull();
    const w = await file.handle.createWritable();
    await w.write(JSON.stringify(state));
    await w.close();
    file.stamp = (await file.handle.getFile()).lastModified;
    file.lastSync = new Date();
    if (changed) emit('sync');
  }
  function queueWrite() {
    return serial(async () => {
      try { await write(); file.status = 'connected'; file.error = ''; }
      catch (e) { file.status = 'error'; file.error = e.message; }
      emit('file');
    });
  }
  async function attach(handle) {
    file.handle = handle; file.name = handle.name; file.stamp = 0;
    await idbSet('fileHandle', handle);
    file.status = 'connected';
    await serial(write); // write() يقرأ محتوى الملف ويدمجه أولاً فلا تضيع بيانات الزملاء
    emit('import'); emit('file');
  }

  store.file = file;
  store.fileSupported = supported;
  store.createFile = async () => attach(await showSaveFilePicker({ suggestedName: 'governance-db.json', ...pickerOpts }));
  store.openFile = async () => { const [h] = await showOpenFilePicker(pickerOpts); await attach(h); };
  store.reconnect = async () => {
    if (!file.handle) return;
    if ((await file.handle.requestPermission({ mode: 'readwrite' })) === 'granted') await attach(file.handle);
  };
  store.disconnect = async () => {
    file.handle = null; file.status = 'none'; file.name = '';
    await idbDel('fileHandle'); emit('file');
  };
  store.syncNow = () => file.handle && file.status === 'connected' ? queueWrite() : Promise.resolve();

  /* مراقبة تعديلات الزملاء على الملف المشترك */
  async function poll() {
    if (!file.handle || file.status !== 'connected') return;
    serial(async () => {
      try {
        if (await pull()) { file.lastSync = new Date(); emit('sync'); }
      } catch (e) { file.status = 'error'; file.error = e.message; emit('file'); }
    });
  }

  store.init = async () => {
    try { const s = await idbGet('state'); if (s) state = normalize(s); } catch (e) { console.warn(e); }
    if (supported) {
      const h = await idbGet('fileHandle').catch(() => null);
      if (h) {
        file.handle = h; file.name = h.name;
        const p = await h.queryPermission({ mode: 'readwrite' }).catch(() => 'denied');
        if (p === 'granted') { file.status = 'connected'; await serial(async () => { try { await pull(); } catch (e) { file.status = 'error'; file.error = e.message; } }); }
        else file.status = 'needs-permission';
      }
    }
    setInterval(poll, 20000);
    window.addEventListener('focus', poll);
  };

  GOV.store = store;
  GOV.uid = uid;
})();
