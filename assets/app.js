/* واجهة منصة الحوكمة */
(function () {
  const GOV = window.GOV;
  const S = GOV.store;
  const C = GOV.collections;

  /* ---------- أدوات عامة ---------- */
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const ICONS = {
    home: '<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    layers: '<path d="M12 2 2 7l10 5 10-5-10-5z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',
    meeting: '<path d="M2 3h20M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3M7 21l5-5 5 5"/>',
    check: '<path d="m9 11 3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
    alert: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0zM12 9v4M12 17h.01"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5v15z"/><path d="M6.5 17A2.5 2.5 0 0 0 4 19.5 2.5 2.5 0 0 0 6.5 22H20v-5"/>',
    list: '<path d="M3 6h.01M3 12h.01M3 18h.01M8 6h13M8 12h13M8 18h13"/>',
    folder: '<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>',
    scale: '<path d="M12 3v18M5 21h14M3 7h18M6 7l-3 7a3 3 0 0 0 6 0L6 7zM18 7l-3 7a3 3 0 0 0 6 0l-3-7z"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    settings: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>',
    print: '<path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
    menu: '<path d="M3 12h18M3 6h18M3 18h18"/>',
    moon: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
    db: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    external: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3"/>',
    trash: '<path d="M3 6h18M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>',
  };
  const ico = (n, cls = '') => `<svg class="ico ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n] || ''}</svg>`;

  /* ---------- التواريخ ---------- */
  const pad = (n) => String(n).padStart(2, '0');
  const todayStr = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
  const parseD = (s) => { if (!s) return null; const [y, m, d] = s.slice(0, 10).split('-').map(Number); return new Date(y, m - 1, d); };
  const daysUntil = (s) => { const d = parseD(s); if (!d) return null; const t = parseD(todayStr()); return Math.round((d - t) / 864e5); };
  const hijriFmt = new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura-nu-latn', { day: 'numeric', month: 'long', year: 'numeric' });
  const monthFmt = new Intl.DateTimeFormat('ar-SA-u-ca-gregory-nu-latn', { month: 'long', year: 'numeric' });
  const longFmt = new Intl.DateTimeFormat('ar-SA-u-ca-gregory-nu-latn', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const fmtDate = (s) => { const d = parseD(s); return d ? `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}` : ''; };
  const fmtTime = (s) => (s && s.length > 10 ? s.slice(11, 16) : '');
  const hijri = (s) => { const d = parseD(s); return d ? hijriFmt.format(d) : ''; };
  const relDays = (n) => n === 0 ? 'اليوم' : n === 1 ? 'غداً' : n === -1 ? 'أمس' : n > 0 ? `بعد ${n} يوماً` : `متأخر ${-n} يوماً`;
  const addPeriod = (s, rec) => {
    const d = parseD(s); const m = { 'شهري': 1, 'ربع سنوي': 3, 'نصف سنوي': 6, 'سنوي': 12 }[rec];
    if (!d || !m) return null;
    const last = d.getDate() === new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
    const n = new Date(d.getFullYear(), d.getMonth() + m, 1);
    const dim = new Date(n.getFullYear(), n.getMonth() + 1, 0).getDate();
    n.setDate(last ? dim : Math.min(d.getDate(), dim));
    return `${n.getFullYear()}-${pad(n.getMonth() + 1)}-${pad(n.getDate())}`;
  };

  /* ---------- منطق الحالة والاستحقاق ---------- */
  function dueInfo(col, r) {
    const c = C[col];
    if (!c.due) return null;
    const v = r[c.due.field];
    if (!v) return null;
    const d = daysUntil(v);
    let done = false;
    if (c.due.ignoreStatus) done = r.status === 'ملغاة';
    else if (c.status) done = c.done.includes(r[c.status]);
    return {
      d, done,
      overdue: !done && d < 0 && !c.due.upcomingOnly,
      soon: !done && d >= 0 && d <= c.due.days,
      upcoming: !done && d >= 0,
    };
  }
  function tone(v) {
    if (!v) return 'mute';
    if (/متأخر|منتهية|مرفوض|غير مكتمل/.test(v)) return 'bad';
    if (/ملغ|منحلة|غير منطبق|مؤجل/.test(v)) return 'mute';
    if (/مكتمل|منفذ|معتمد|سارية|موقّع|منعقد|قائمة|مغلق/.test(v)) return 'good';
    if (/قيد|مسودة|تحت|مرفوع|معلق|إرسال|عالية/.test(v)) return 'warn';
    return 'info';
  }
  const badge = (v, t) => (v ? `<span class="badge ${t || tone(v)}">${esc(v)}</span>` : '');
  function refTitle(col, id) {
    const r = id && S.get(col, id);
    if (!r) return '';
    const t = r[C[col].title] || '';
    return col === 'meetings' && r.date ? `${t} (${fmtDate(r.date)})` : t;
  }
  function recTitle(col, r) { return r[C[col].title] || `${C[col].single} بدون عنوان`; }

  function cell(col, f, r) {
    const v = r[f.k];
    if (f.k === C[col].status) {
      const di = dueInfo(col, r);
      return badge(v) + (di && di.overdue ? ' ' + badge('متأخر', 'bad') : '');
    }
    if (v === undefined || v === '' || v === null) {
      if (C[col].due && f.k === C[col].due.field) return '<span class="mute">—</span>';
      return '';
    }
    switch (f.t) {
      case 'date':
      case 'datetime-local': {
        const di = C[col].due && C[col].due.field === f.k ? dueInfo(col, r) : null;
        const extra = di && !di.done && (di.overdue || di.soon) ? `<small class="${di.overdue ? 'bad-t' : 'warn-t'}">${relDays(di.d)}</small>` : '';
        return `<span title="${esc(hijri(v))}">${fmtDate(v)} ${fmtTime(v)}</span>${extra}`;
      }
      case 'ref': return esc(refTitle(f.ref, v));
      case 'path': return pathLink(v, true);
      case 'number':
        return f.k === 'progress' ? `<div class="bar" title="${esc(v)}%"><i style="width:${Math.max(0, Math.min(100, +v))}%"></i></div>` : esc(v);
      case 'select': return f.k === 'priority' ? badge(v) : esc(v);
      default: return esc(v);
    }
  }
  const isUrl = (v) => /^https?:\/\//i.test(v || '');
  function pathLink(v, short) {
    if (!v) return '';
    const label = short ? esc(v.split(/[\\/]/).filter(Boolean).pop() || v) : esc(v);
    return isUrl(v)
      ? `<a class="plink" href="${esc(v)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">${ico('external')} ${label}</a>`
      : `<button class="plink" data-copy="${esc(v)}" title="نسخ المسار: ${esc(v)}">${ico('copy')} ${label}</button>`;
  }

  /* ---------- رسائل ---------- */
  function toast(msg, kind = '') {
    const t = document.createElement('div');
    t.className = `toast ${kind}`;
    t.textContent = msg;
    const box = $('#toasts');
    box.appendChild(t);
    while (box.children.length > 3) box.firstChild.remove();
    setTimeout(() => t.classList.add('out'), 2800);
    setTimeout(() => t.remove(), 3300);
  }
  async function copyText(txt, msg = 'تم النسخ') {
    try { await navigator.clipboard.writeText(txt); toast(msg, 'ok'); }
    catch { prompt('انسخ النص:', txt); }
  }

  /* ---------- التنقل ---------- */
  const NAV = [
    { id: 'dashboard', group: 'home', icon: 'home', label: 'لوحة المتابعة', href: '#/' },
    { id: 'timeline', group: 'home', icon: 'calendar', label: 'الجدول الزمني', href: '#/timeline' },
    ...Object.entries(C).map(([k, c]) => ({ id: k, group: c.group, icon: c.icon, label: c.label, href: `#/c/${k}`, col: k })),
    { id: 'laws', group: 'tools', icon: 'scale', label: 'البحث في الأنظمة', href: '#/laws' },
    { id: 'log', group: 'tools', icon: 'clock', label: 'سجل النشاط', href: '#/log' },
    { id: 'settings', group: 'tools', icon: 'settings', label: 'الإعدادات وقاعدة البيانات', href: '#/settings' },
    { id: 'guide', group: 'tools', icon: 'book', label: 'دليل الاستخدام', href: 'guide.html' },
  ];

  function alertCount(col) {
    return S.all(col).filter((r) => { const d = dueInfo(col, r); return d && (d.overdue || (d.soon && col !== 'meetings')); }).length;
  }

  function renderNav(active) {
    $('#nav').innerHTML = GOV.groups.map((g) => {
      const items = NAV.filter((n) => n.group === g.id);
      return `<div class="nav-group"><div class="nav-label">${g.label}</div>${items.map((n) => {
        const cnt = n.col ? alertCount(n.col) : 0;
        return `<a href="${n.href}" class="nav-item ${n.id === active ? 'active' : ''}">${ico(n.icon)}<span>${n.label}</span>${cnt ? `<em class="pill">${cnt}</em>` : ''}</a>`;
      }).join('')}</div>`;
    }).join('');
    $('#orgName').textContent = S.org.name || 'منصة الحوكمة';
  }

  function renderSync() {
    const f = S.file;
    const el = $('#sync');
    const map = {
      connected: ['ok', `متصل بالملف المشترك: ${f.name}`, 'متصل'],
      'needs-permission': ['warn', 'اضغط لإعادة الاتصال بملف قاعدة البيانات المشترك', 'إعادة الاتصال'],
      error: ['bad', `تعذر الوصول للملف: ${f.error}`, 'خطأ في المزامنة'],
      none: ['mute', 'البيانات محفوظة على هذا الجهاز فقط', 'محلي'],
    };
    const [k, title, txt] = map[f.status] || map.none;
    el.className = `sync ${k}`;
    el.title = title;
    el.innerHTML = `${ico('db')}<span>${txt}</span>`;
  }

  /* ---------- الصفحات ---------- */
  const view = () => $('#view');
  function setTitle(t, sub = '') {
    $('#pageTitle').textContent = t;
    document.title = `${t} — ${S.org.name || 'منصة الحوكمة'}`;
    $('#pageSub').textContent = sub;
  }

  /* لوحة المتابعة */
  function dashboard() {
    setTitle('لوحة المتابعة', `${longFmt.format(new Date())} — ${hijriFmt.format(new Date())}`);
    const total = Object.keys(C).reduce((n, k) => n + S.all(k).length, 0);

    const att = [];
    for (const col of Object.keys(C)) {
      for (const r of S.all(col)) {
        const d = dueInfo(col, r);
        if (d && (d.overdue || d.soon) && col !== 'meetings') att.push({ col, r, d });
      }
    }
    att.sort((a, b) => a.d.d - b.d.d);

    const meetings = S.all('meetings').filter((r) => { const d = dueInfo('meetings', r); return d && d.upcoming; })
      .sort((a, b) => (a.date > b.date ? 1 : -1)).slice(0, 6);

    const cnt = (col, pred) => S.all(col).filter((r) => pred(dueInfo(col, r) || {}, r)).length;
    const kpis = [
      { l: 'اجتماعات خلال 30 يوماً', v: cnt('meetings', (d) => d.soon), href: '#/c/meetings', ic: 'meeting' },
      { l: 'قرارات متأخرة التنفيذ', v: cnt('resolutions', (d) => d.overdue), href: '#/c/resolutions?f=overdue', ic: 'check', bad: true },
      { l: `التزامات نظامية مستحقة${cnt('obligations', (d) => d.overdue) ? ` (منها ${cnt('obligations', (d) => d.overdue)} متأخر)` : ''}`, v: cnt('obligations', (d) => d.soon || d.overdue), href: '#/c/obligations?f=due', ic: 'shield', bad: cnt('obligations', (d) => d.overdue) > 0 },
      { l: 'سياسات تستحق المراجعة', v: cnt('policies', (d) => d.overdue || d.soon), href: '#/c/policies?f=due', ic: 'book' },
      { l: 'مهام مفتوحة', v: cnt('tasks', (d, r) => !C.tasks.done.includes(r.status)), href: '#/c/tasks', ic: 'list' },
    ];

    view().innerHTML = `
      ${total === 0 ? onboarding() : ''}
      <section class="kpis">${kpis.map((k) => `
        <a class="kpi ${k.bad && k.v && k.v !== '0' ? 'is-bad' : ''}" href="${k.href}">${ico(k.ic)}<b>${k.v}</b><span>${k.l}</span></a>`).join('')}
      </section>
      <section class="grid2">
        <div class="card">
          <h3>يحتاج انتباهك</h3>
          ${att.length ? `<ul class="list">${att.slice(0, 12).map(({ col, r, d }) => `
            <li><a href="#/c/${col}/${r.id}"><span class="dot ${d.overdue ? 'bad' : 'warn'}"></span>
              <span class="grow"><b>${esc(recTitle(col, r))}</b><small>${esc(C[col].due.text)} · ${esc(C[col].label)}</small></span>
              <span class="${d.overdue ? 'bad-t' : 'warn-t'}">${relDays(d.d)}</span></a></li>`).join('')}</ul>`
            : '<p class="empty">لا توجد بنود متأخرة أو مستحقة قريباً 👌</p>'}
        </div>
        <div class="card">
          <h3>الاجتماعات القادمة</h3>
          ${meetings.length ? `<ul class="list">${meetings.map((r) => `
            <li><a href="#/c/meetings/${r.id}"><span class="datebox"><b>${parseD(r.date).getDate()}</b><small>${monthFmt.format(parseD(r.date)).split(' ')[0]}</small></span>
              <span class="grow"><b>${esc(r.title)}</b><small>${esc(r.body || '')} ${fmtTime(r.date) ? '· ' + fmtTime(r.date) : ''}</small></span>${badge(r.status)}</a></li>`).join('')}</ul>`
            : `<p class="empty">لا توجد اجتماعات مجدولة. <a href="#/c/meetings/new">جدولة اجتماع</a></p>`}
        </div>
      </section>
      <section class="card">
        <h3>مؤشرات الحوكمة <small class="mute">(استرشادية)</small></h3>
        <div class="indicators">${indicators()}</div>
      </section>`;
  }

  function onboarding() {
    return `<section class="card onboard">
      <h3>مرحباً بك في منصة الحوكمة</h3>
      <ol>
        <li><a href="#/settings">اكتب اسم المنشأة واسمك</a> ليظهر في سجل النشاط.</li>
        <li><a href="#/settings">اربط ملف قاعدة البيانات في المجلد المشترك</a> ليعمل عليه الفريق كاملاً.</li>
        <li><a href="#/settings">حمّل قوالب الالتزامات النظامية</a> ثم أضف الأعضاء واللجان والاجتماعات.</li>
      </ol>
      <p class="small">تحتاج مساعدة؟ <a href="guide.html">اقرأ دليل الاستخدام المفصّل</a>.</p></section>`;
  }

  function indicators() {
    const pct = (a, b) => (b ? Math.round((a / b) * 100) : null);
    const out = [];
    const res = S.all('resolutions').filter((r) => r.status !== 'ملغي');
    out.push({ l: 'نسبة تنفيذ القرارات', v: pct(res.filter((r) => r.status === 'منفذ').length, res.length), sub: `${res.length} قرار` });

    const y = String(new Date().getFullYear());
    const ob = S.all('obligations').filter((r) => (r.dueDate || '').startsWith(y) && r.status !== 'غير منطبق');
    const onTime = ob.filter((r) => r.status === 'مكتمل' && (!r.completedOn || r.completedOn <= r.dueDate)).length;
    out.push({ l: `الالتزام بالمواعيد النظامية ${y}`, v: pct(onTime, ob.filter((r) => r.status === 'مكتمل' || daysUntil(r.dueDate) < 0).length), sub: `${ob.length} التزام هذا العام` });

    const board = S.all('members').filter((m) => /مجلس|الرئيس$|نائب/.test(m.position || '') && !/خارج/.test(m.position || ''));
    if (board.length) {
      const ind = board.filter((m) => m.classification === 'مستقل').length;
      const need = Math.max(2, Math.ceil(board.length / 3));
      out.push({ l: 'الأعضاء المستقلون', v: pct(ind, board.length), sub: `${ind} من ${board.length} — المطلوب ${need} على الأقل`, bad: ind < need });
      const nonExec = board.filter((m) => m.classification !== 'تنفيذي').length;
      out.push({ l: 'الأعضاء غير التنفيذيين', v: pct(nonExec, board.length), sub: 'يُشترط أن يكونوا الأغلبية', bad: nonExec <= board.length / 2 });
    }
    const pend = S.all('meetings').filter((m) => m.status === 'منعقد' && m.minutesStatus !== 'موقّع ومحفوظ').length;
    out.push({ l: 'محاضر لم تُستكمل', v: null, raw: pend, sub: 'اجتماعات منعقدة بلا محضر موقّع', bad: pend > 0 });

    const yearMeet = S.all('meetings').filter((m) => (m.date || '').startsWith(y) && m.status === 'منعقد');
    for (const c of S.all('committees').filter((c) => c.minMeetings && c.status !== 'منحلة')) {
      const n = yearMeet.filter((m) => (m.body || '').includes(c.name.replace(/^لجنة\s*/, ''))).length;
      out.push({ l: `اجتماعات ${c.name} ${y}`, v: pct(Math.min(n, +c.minMeetings), +c.minMeetings), sub: `${n} من ${c.minMeetings} اجتماعات`, bad: n < +c.minMeetings && new Date().getMonth() > 9 });
    }
    return out.map((i) => `
      <div class="ind ${i.bad ? 'is-bad' : ''}">
        <span>${esc(i.l)}</span>
        <b>${i.raw !== undefined ? i.raw : i.v === null ? '—' : i.v + '%'}</b>
        ${i.v !== null && i.raw === undefined ? `<div class="bar"><i style="width:${i.v}%"></i></div>` : ''}
        <small>${esc(i.sub)}</small>
      </div>`).join('');
  }

  /* الجدول الزمني */
  function timeline() {
    setTitle('الجدول الزمني', 'كل المواعيد من جميع الأقسام: المتأخر ثم القادم خلال 6 أشهر');
    const items = [];
    for (const col of Object.keys(C)) {
      if (!C[col].due) continue;
      for (const r of S.all(col)) {
        const d = dueInfo(col, r);
        if (d && !d.done && (d.overdue || (d.d >= 0 && d.d <= 183))) items.push({ col, r, d, date: r[C[col].due.field] });
      }
    }
    items.sort((a, b) => (a.date > b.date ? 1 : -1));
    const groups = new Map();
    for (const it of items) {
      const key = it.d.overdue ? 'متأخرات' : monthFmt.format(parseD(it.date));
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(it);
    }
    view().innerHTML = items.length ? [...groups].map(([g, list]) => `
      <section class="card tl"><h3 class="${g === 'متأخرات' ? 'bad-t' : ''}">${esc(g)} <small class="mute">(${list.length})</small></h3>
        <ul class="list">${list.map(({ col, r, d, date }) => `
          <li><a href="#/c/${col}/${r.id}">
            <span class="datebox ${d.overdue ? 'bad' : ''}"><b>${parseD(date).getDate()}</b><small>${pad(parseD(date).getMonth() + 1)}</small></span>
            <span class="grow"><b>${esc(recTitle(col, r))}</b><small>${ico(C[col].icon, 'sm')} ${esc(C[col].label)} · ${esc(C[col].due.text)} · ${esc(hijri(date))}</small></span>
            <span class="${d.overdue ? 'bad-t' : d.soon ? 'warn-t' : 'mute'}">${relDays(d.d)}</span></a></li>`).join('')}
        </ul></section>`).join('')
      : '<div class="card"><p class="empty">لا توجد مواعيد قادمة.</p></div>';
  }

  /* قائمة قسم */
  const listState = {};
  function collection(col, params) {
    const c = C[col];
    const st = (listState[col] = listState[col] || { q: '', status: '', sort: null, dir: 1 });
    if (params.get('f')) st.filter = params.get('f'); else if (!st.filter) st.filter = '';
    setTitle(c.label, `${S.all(col).length} سجل`);

    const statusField = c.status && c.fields.find((f) => f.k === c.status);
    view().innerHTML = `
      <div class="toolbar">
        <label class="search">${ico('search')}<input id="lq" type="search" placeholder="بحث في ${esc(c.label)}…" value="${esc(st.q)}"></label>
        ${statusField ? `<select id="ls"><option value="">كل الحالات</option>${statusField.o.map((o) => `<option ${o === st.status ? 'selected' : ''}>${esc(o)}</option>`).join('')}</select>` : ''}
        ${c.due ? `<select id="lf"><option value="">الكل</option><option value="open" ${st.filter === 'open' ? 'selected' : ''}>المفتوح فقط</option><option value="due" ${st.filter === 'due' ? 'selected' : ''}>المستحق والمتأخر</option><option value="overdue" ${st.filter === 'overdue' ? 'selected' : ''}>المتأخر فقط</option></select>` : ''}
        <span class="grow"></span>
        <button class="btn ghost" id="csv" title="تصدير Excel/CSV">${ico('download')}<span>تصدير</span></button>
        <button class="btn ghost" onclick="print()" title="طباعة السجل">${ico('print')}<span>طباعة</span></button>
        <a class="btn primary" href="#/c/${col}/new">${ico('plus')}<span>إضافة ${esc(c.single)}</span></a>
      </div>
      <div class="card flush"><div id="tbl"></div></div>`;

    const draw = () => {
      let rows = S.all(col);
      const q = st.q.trim().toLowerCase();
      if (q) rows = rows.filter((r) => c.fields.some((f) => String(f.t === 'ref' ? refTitle(f.ref, r[f.k]) : r[f.k] ?? '').toLowerCase().includes(q)));
      if (st.status) rows = rows.filter((r) => r[c.status] === st.status);
      if (st.filter && c.due) rows = rows.filter((r) => {
        const d = dueInfo(col, r) || {};
        return st.filter === 'overdue' ? d.overdue : st.filter === 'due' ? d.overdue || d.soon : !d.done;
      });
      const sk = st.sort || (c.due ? c.due.field : null);
      if (sk) rows.sort((a, b) => String(a[sk] ?? '').localeCompare(String(b[sk] ?? ''), 'ar') * st.dir);
      else rows.sort((a, b) => (a._created < b._created ? 1 : -1));
      const cols = c.cols.map((k) => c.fields.find((f) => f.k === k));
      $('#tbl').innerHTML = rows.length ? `
        <table class="tbl"><thead><tr>${cols.map((f) => `<th data-k="${f.k}" class="${sk === f.k ? (st.dir > 0 ? 'asc' : 'desc') : ''}">${esc(f.l)}</th>`).join('')}</tr></thead>
        <tbody>${rows.map((r) => {
          const d = dueInfo(col, r);
          return `<tr data-id="${r.id}" class="${d && d.overdue ? 'row-bad' : ''}">${cols.map((f) => `<td data-l="${esc(f.l)}">${cell(col, f, r)}</td>`).join('')}</tr>`;
        }).join('')}</tbody></table>`
        : `<p class="empty">${S.all(col).length ? 'لا توجد نتائج مطابقة.' : `لا توجد سجلات بعد. <a href="#/c/${col}/new">أضف ${esc(c.single)}</a>`}</p>`;
      $$('#tbl tbody tr').forEach((tr) => tr.addEventListener('click', (e) => { if (!e.target.closest('a,button')) location.hash = `#/c/${col}/${tr.dataset.id}`; }));
      $$('#tbl th').forEach((th) => th.addEventListener('click', () => { st.dir = st.sort === th.dataset.k ? -st.dir : 1; st.sort = th.dataset.k; draw(); }));
      return rows;
    };
    let rows = draw();
    $('#lq').addEventListener('input', (e) => { st.q = e.target.value; rows = draw(); });
    $('#ls') && $('#ls').addEventListener('change', (e) => { st.status = e.target.value; rows = draw(); });
    $('#lf') && $('#lf').addEventListener('change', (e) => { st.filter = e.target.value; rows = draw(); });
    $('#csv').addEventListener('click', () => exportCSV(col, draw()));
  }

  function exportCSV(col, rows) {
    const c = C[col];
    const q = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const head = c.fields.map((f) => q(f.l)).join(',');
    const body = rows.map((r) => c.fields.map((f) => q(f.t === 'ref' ? refTitle(f.ref, r[f.k]) : f.t.startsWith('date') && r[f.k] ? fmtDate(r[f.k]) + (fmtTime(r[f.k]) ? ' ' + fmtTime(r[f.k]) : '') : r[f.k])).join(','));
    download(`${c.label}-${todayStr()}.csv`, '\ufeff' + [head, ...body].join('\r\n'), 'text/csv');
  }
  function download(name, content, type) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([content], { type }));
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  /* نموذج السجل */
  function openForm(col, id) {
    const c = C[col];
    const isNew = id === 'new';
    const r = isNew ? {} : S.get(col, id);
    if (!r) { toast('السجل غير موجود أو تم حذفه', 'bad'); location.hash = `#/c/${col}`; return; }
    if (isNew) c.fields.forEach((f) => { if (f.t === 'select' && f.o[0]) r[f.k] = f.o[0]; });

    const input = (f) => {
      const v = r[f.k] ?? '';
      const common = `name="${f.k}" id="f_${f.k}" ${f.req ? 'required' : ''}`;
      switch (f.t) {
        case 'textarea': return `<textarea ${common} rows="3">${esc(v)}</textarea>`;
        case 'select': return `<select ${common}>${f.o.map((o) => `<option ${o === v ? 'selected' : ''} value="${esc(o)}">${esc(o || '—')}</option>`).join('')}${v && !f.o.includes(v) ? `<option selected>${esc(v)}</option>` : ''}</select>`;
        case 'ref': {
          const opts = S.all(f.ref).map((x) => [x.id, refTitle(f.ref, x.id)]).sort((a, b) => a[1].localeCompare(b[1], 'ar'));
          return `<select ${common}><option value="">—</option>${opts.map(([i, t]) => `<option value="${i}" ${i === v ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select>`;
        }
        case 'path': return `<div class="pathin"><input ${common} type="text" dir="ltr" value="${esc(v)}" placeholder="\\\\server\\share\\... أو https://...">${v ? pathLink(v, true) : ''}</div>`;
        case 'number': return `<input ${common} type="number" ${f.min !== undefined ? `min="${f.min}" max="${f.max}"` : ''} value="${esc(v)}">`;
        default: return `<input ${common} type="${f.t}" value="${esc(v)}" placeholder="${esc(f.ph || '')}">`;
      }
    };

    const m = $('#modal');
    m.innerHTML = `
      <form class="sheet" novalidate>
        <header>
          <div><small>${ico(c.icon, 'sm')} ${esc(c.label)}</small><h2>${isNew ? `${esc(c.single)} جديد` : esc(recTitle(col, r))}</h2></div>
          ${isNew ? '' : `<button type="button" class="icon-btn" id="fLink" title="نسخ رابط هذا السجل">${ico('link')}</button>`}
          <button type="button" class="icon-btn" data-close title="إغلاق">${ico('x')}</button>
        </header>
        <div class="fields">${c.fields.map((f) => `
          <label class="field ${f.wide || f.t === 'textarea' ? 'wide' : ''}"><span>${esc(f.l)}${f.req ? ' <i class="req">*</i>' : ''}</span>${input(f)}
          ${f.t === 'date' ? `<small class="hint" data-h="${f.k}">${esc(hijri(r[f.k]))}</small>` : ''}</label>`).join('')}
        </div>
        ${isNew ? '' : `<p class="meta">أُنشئ بواسطة ${esc(r._createdBy || '—')} في ${fmtDate(r._created)} · آخر تعديل ${esc(r._by || '—')} في ${fmtDate(r._updated)} ${(r._updated || '').slice(11, 16)}</p>`}
        <footer>
          ${isNew ? '' : `<button type="button" class="btn danger ghost" id="fDel">${ico('trash')}<span>حذف</span></button>`}
          <span class="grow"></span>
          <button type="button" class="btn ghost" data-close>إلغاء</button>
          <button type="submit" class="btn primary">حفظ</button>
        </footer>
      </form>`;
    m.hidden = false;
    document.body.classList.add('modal-open');
    const form = $('form', m);
    setTimeout(() => { const first = $('input,select,textarea', form); first && isNew && first.focus(); }, 30);

    $$('input[type=date]', form).forEach((el) => el.addEventListener('change', () => { $(`[data-h="${el.name}"]`, form).textContent = hijri(el.value); }));
    $$('[data-close]', m).forEach((b) => b.addEventListener('click', closeForm));
    $('#fLink', m) && $('#fLink', m).addEventListener('click', () => copyText(location.href, 'تم نسخ رابط السجل'));
    $('#fDel', m) && $('#fDel', m).addEventListener('click', () => {
      if (!confirm(`حذف "${recTitle(col, r)}"؟`)) return;
      S.remove(col, r.id); toast('تم الحذف'); closeForm();
    });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = { id: isNew ? undefined : r.id };
      for (const f of c.fields) {
        const el = form.elements[f.k];
        let v = el.value.trim();
        if (f.t === 'number' && v !== '') v = Number(v);
        data[f.k] = v;
        if (f.req && v === '') { el.focus(); el.classList.add('invalid'); toast(`الحقل "${f.l}" مطلوب`, 'bad'); return; }
      }
      const prevStatus = r.status;
      if (col === 'obligations' && data.status === 'مكتمل' && !data.completedOn) data.completedOn = todayStr();
      const saved = S.upsert(col, data);
      if (col === 'obligations' && data.status === 'مكتمل' && prevStatus !== 'مكتمل' && data.recurrence !== 'مرة واحدة' && !saved._next) {
        const next = addPeriod(saved.dueDate, saved.recurrence);
        if (next) {
          const { id, _created, _createdBy, _updated, _by, _next, completedOn, docPath, ...rest } = saved;
          const n = S.upsert(col, { ...rest, dueDate: next, status: 'مفتوح', completedOn: '', docPath: '' });
          S.upsert(col, { ...saved, _next: n.id });
          toast(`تم إنشاء الاستحقاق القادم بتاريخ ${fmtDate(next)}`, 'ok');
        }
      } else toast('تم الحفظ', 'ok');
      closeForm();
    });
  }
  function closeForm() {
    const m = $('#modal');
    if (m.hidden) return;
    m.hidden = true; m.innerHTML = '';
    document.body.classList.remove('modal-open');
    const [, , col] = location.hash.split('/');
    if (location.hash.split('/').length > 3) location.hash = `#/c/${col}`;
  }

  /* البحث الشامل */
  function find(q) {
    setTitle('نتائج البحث', q ? `"${q}"` : '');
    $('#gq').value = q;
    const s = q.trim().toLowerCase();
    const res = [];
    if (s) for (const [col, c] of Object.entries(C)) {
      const hits = S.all(col).filter((r) => c.fields.some((f) => String(f.t === 'ref' ? refTitle(f.ref, r[f.k]) : r[f.k] ?? '').toLowerCase().includes(s)));
      if (hits.length) res.push([col, hits]);
    }
    view().innerHTML = res.length ? res.map(([col, hits]) => `
      <section class="card"><h3>${ico(C[col].icon, 'sm')} ${esc(C[col].label)} <small class="mute">(${hits.length})</small></h3>
      <ul class="list">${hits.map((r) => `<li><a href="#/c/${col}/${r.id}"><span class="grow"><b>${esc(recTitle(col, r))}</b></span>${C[col].status ? badge(r[C[col].status]) : ''}</a></li>`).join('')}</ul></section>`).join('')
      : `<div class="card"><p class="empty">لا توجد نتائج داخل المنصة. <a href="#/laws?q=${encodeURIComponent(q)}">ابحث في الأنظمة واللوائح الرسمية</a></p></div>`;
  }

  /* البحث في الأنظمة */
  function laws(params) {
    setTitle('البحث في الأنظمة واللوائح', 'يفتح نتائج البحث من مواقع الجهات الرسمية');
    const hist = JSON.parse(localStorage.getItem('gov.lawHist') || '[]');
    view().innerHTML = `
      <section class="card">
        <label class="search big">${ico('search')}<input id="lawq" type="search" placeholder="مثال: الحوكمة، نصاب الجمعية، الإفصاح، تعارض المصالح…" value="${esc(params.get('q') || '')}"></label>
        <div class="sources">${GOV.lawSources.map((s, i) => `<button class="btn src" data-i="${i}">${ico('external')}<span>${esc(s.name)}</span></button>`).join('')}</div>
        ${hist.length ? `<div class="chips"><small class="mute">عمليات بحث سابقة:</small>${hist.map((h) => `<button class="chip" data-h="${esc(h)}">${esc(h)}</button>`).join('')}</div>` : ''}
      </section>
      <section class="card">
        <h3>روابط مرجعية سريعة</h3>
        <ul class="links">
          <li><a target="_blank" rel="noopener" href="https://laws.boe.gov.sa">${ico('external', 'sm')} منصة الأنظمة — هيئة الخبراء بمجلس الوزراء</a></li>
          <li><a target="_blank" rel="noopener" href="https://cma.org.sa">${ico('external', 'sm')} هيئة السوق المالية — اللوائح التنفيذية</a></li>
          <li><a target="_blank" rel="noopener" href="https://mc.gov.sa">${ico('external', 'sm')} وزارة التجارة — نظام الشركات</a></li>
          <li><a target="_blank" rel="noopener" href="https://ia.gov.sa">${ico('external', 'sm')} هيئة التأمين</a></li>
          <li><a target="_blank" rel="noopener" href="https://zatca.gov.sa">${ico('external', 'sm')} هيئة الزكاة والضريبة والجمارك</a></li>
          <li><a target="_blank" rel="noopener" href="https://www.saudiexchange.sa">${ico('external', 'sm')} تداول السعودية — الإفصاحات</a></li>
        </ul>
        <p class="mute small">تنبيه: النتائج تُعرض من المواقع الرسمية مباشرة، والمنصة لا تقدم رأياً نظامياً.</p>
      </section>`;
    const input = $('#lawq');
    $$('.src').forEach((b) => b.addEventListener('click', () => {
      const q = input.value.trim();
      if (!q) { input.focus(); toast('اكتب كلمة البحث أولاً'); return; }
      const h = [q, ...hist.filter((x) => x !== q)].slice(0, 8);
      localStorage.setItem('gov.lawHist', JSON.stringify(h));
      window.open(GOV.lawSources[b.dataset.i].url(encodeURIComponent(q)), '_blank', 'noopener');
    }));
    $$('.chip').forEach((b) => b.addEventListener('click', () => { input.value = b.dataset.h; input.focus(); }));
  }

  /* سجل النشاط */
  function activity() {
    setTitle('سجل النشاط', 'من أضاف أو عدّل أو حذف، ومتى');
    const logs = S.log().slice(0, 400);
    view().innerHTML = `<div class="card flush">${logs.length ? `
      <table class="tbl"><thead><tr><th>الوقت</th><th>المستخدم</th><th>الإجراء</th><th>القسم</th><th>السجل</th></tr></thead>
      <tbody>${logs.map((l) => `<tr ${l.action !== 'حذف' && C[l.col] ? `data-href="#/c/${l.col}/${l.rid}"` : ''}>
        <td data-l="الوقت">${fmtDate(l.at)} ${new Date(l.at).toTimeString().slice(0, 5)}</td>
        <td data-l="المستخدم">${esc(l.by)}</td>
        <td data-l="الإجراء">${badge(l.action, l.action === 'حذف' ? 'bad' : l.action === 'إضافة' ? 'good' : 'info')}</td>
        <td data-l="القسم">${esc(C[l.col] ? C[l.col].label : l.col)}</td>
        <td data-l="السجل">${esc(l.title)}</td></tr>`).join('')}</tbody></table>`
      : '<p class="empty">لا يوجد نشاط بعد.</p>'}</div>`;
    $$('tr[data-href]').forEach((tr) => tr.addEventListener('click', () => (location.hash = tr.dataset.href)));
  }

  /* الإعدادات */
  let installEvt = null;
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); installEvt = e; });

  function settings() {
    setTitle('الإعدادات وقاعدة البيانات');
    const f = S.file;
    const y = new Date().getFullYear();
    const statusTxt = {
      connected: `<span class="badge good">متصل</span> الملف: <b dir="ltr">${esc(f.name)}</b>${f.lastSync ? ` — آخر مزامنة ${f.lastSync.toTimeString().slice(0, 5)}` : ''}`,
      'needs-permission': `<span class="badge warn">بانتظار الإذن</span> الملف: <b dir="ltr">${esc(f.name)}</b> — اضغط "إعادة الاتصال"`,
      error: `<span class="badge bad">خطأ</span> ${esc(f.error)}`,
      none: '<span class="badge mute">غير متصل</span> البيانات محفوظة على هذا الجهاز فقط',
    }[f.status];
    view().innerHTML = `
      <section class="card">
        <h3>بيانات المنشأة والمستخدم</h3>
        <div class="fields">
          <label class="field"><span>اسم المنشأة (يظهر للجميع)</span><input id="sOrg" value="${esc(S.org.name || '')}" placeholder="مثال: شركة ... القابضة"></label>
          <label class="field"><span>اسمك على هذا الجهاز (لسجل النشاط)</span><input id="sUser" value="${esc(localStorage.getItem('gov.user') || '')}" placeholder="مثال: أمين السر"></label>
        </div>
      </section>

      <section class="card">
        <h3>${ico('db', 'sm')} قاعدة البيانات المشتركة</h3>
        <p>${statusTxt}</p>
        ${S.fileSupported ? `
        <p class="mute small">ضع ملف قاعدة البيانات (<span dir="ltr">governance-db.json</span>) في المجلد المشترك للإدارة. كل من يفتح المنصة ويربطها بنفس الملف يرى نفس البيانات، والتعديلات تُدمج تلقائياً كل 20 ثانية وعند العودة للنافذة.</p>
        <div class="row">
          <button class="btn primary" id="dbNew">${ico('plus')}<span>إنشاء ملف جديد في المجلد المشترك</span></button>
          <button class="btn" id="dbOpen">${ico('folder')}<span>فتح ملف موجود</span></button>
          ${f.status === 'needs-permission' ? `<button class="btn warn" id="dbRe">${ico('db')}<span>إعادة الاتصال</span></button>` : ''}
          ${f.status === 'connected' ? `<button class="btn" id="dbSync">مزامنة الآن</button>` : ''}
          ${f.handle ? `<button class="btn ghost" id="dbOff">قطع الاتصال</button>` : ''}
        </div>`
        : `<p class="note">المتصفح الحالي لا يدعم الربط المباشر بملف في المجلد المشترك (متاح في Edge و Chrome على الكمبيوتر). يمكنك استخدام "استيراد" و"تصدير" أدناه، أو فتح المنصة من Edge/Chrome.</p>`}
      </section>

      <section class="card">
        <h3>النسخ الاحتياطي والنقل</h3>
        <div class="row">
          <button class="btn" id="bkOut">${ico('download')}<span>تصدير نسخة كاملة (JSON)</span></button>
          <label class="btn">${ico('upload')}<span>استيراد ودمج</span><input type="file" id="bkIn" accept=".json,application/json" hidden></label>
          <label class="btn ghost">${ico('upload')}<span>استيراد واستبدال الكل</span><input type="file" id="bkRep" accept=".json,application/json" hidden></label>
        </div>
      </section>

      <section class="card">
        <h3>قوالب الالتزامات النظامية</h3>
        <p class="mute small">يضيف مجموعة من الالتزامات الدورية الشائعة (إفصاحات القوائم المالية، الجمعية العامة، الزكاة، اجتماعات المجلس…) كنقطة بداية. القوالب استرشادية ويجب التحقق منها.</p>
        <div class="row">
          <select id="tplY">${[y, y + 1].map((v) => `<option ${v === (new Date().getMonth() >= 9 ? y + 1 : y) ? 'selected' : ''}>${v}</option>`).join('')}</select>
          <button class="btn" id="tplGo">${ico('shield')}<span>إضافة القوالب</span></button>
        </div>
      </section>

      <section class="card">
        <h3>التطبيق والمظهر</h3>
        <div class="row">
          <button class="btn" id="thm">${ico('moon')}<span>الوضع الليلي</span></button>
          ${installEvt ? `<button class="btn primary" id="inst">${ico('download')}<span>تثبيت كتطبيق على هذا الجهاز</span></button>` : '<span class="mute small">للتثبيت كتطبيق: من قائمة المتصفح اختر "تثبيت التطبيق" أو "إضافة إلى الشاشة الرئيسية".</span>'}
          <button class="btn" id="cpy">${ico('link')}<span>نسخ رابط المنصة</span></button>
        </div>
        <div class="row danger-zone"><button class="btn danger ghost" id="wipe">${ico('trash')}<span>مسح البيانات من هذا الجهاز</span></button></div>
      </section>`;

    $('#sOrg').addEventListener('change', (e) => { S.setOrg({ name: e.target.value.trim() }); toast('تم الحفظ', 'ok'); });
    $('#sUser').addEventListener('change', (e) => { localStorage.setItem('gov.user', e.target.value.trim()); toast('تم الحفظ', 'ok'); });
    const act = (id, fn) => { const el = $(id); el && el.addEventListener('click', async () => { try { await fn(); } catch (e) { if (e.name !== 'AbortError') toast(e.message, 'bad'); } route(); }); };
    act('#dbNew', async () => { await S.createFile(); toast('تم إنشاء قاعدة البيانات وربطها', 'ok'); });
    act('#dbOpen', async () => { await S.openFile(); toast('تم الربط ودمج البيانات', 'ok'); });
    act('#dbRe', S.reconnect);
    act('#dbSync', async () => { await S.syncNow(); toast('تمت المزامنة', 'ok'); });
    act('#dbOff', async () => { if (confirm('قطع الاتصال بالملف المشترك؟ ستبقى نسخة على هذا الجهاز.')) await S.disconnect(); });
    $('#bkOut').addEventListener('click', () => download(`governance-backup-${todayStr()}.json`, JSON.stringify(S.snapshot(), null, 1), 'application/json'));
    const imp = (mode) => async (e) => {
      const file = e.target.files[0]; if (!file) return;
      try {
        const data = JSON.parse(await file.text());
        if (mode === 'replace' && !confirm('سيتم استبدال جميع البيانات الحالية. متابعة؟')) return;
        S.importData(data, mode); toast('تم الاستيراد', 'ok'); route();
      } catch (err) { toast('ملف غير صالح: ' + err.message, 'bad'); }
    };
    $('#bkIn').addEventListener('change', imp('merge'));
    $('#bkRep').addEventListener('change', imp('replace'));
    $('#tplGo').addEventListener('click', () => {
      const year = +$('#tplY').value;
      const existing = new Set(S.all('obligations').map((o) => o.title + o.dueDate));
      let n = 0;
      for (const o of GOV.obligationTemplates(year)) if (!existing.has(o.title + o.dueDate)) { S.upsert('obligations', o); n++; }
      toast(n ? `تمت إضافة ${n} التزاماً` : 'القوالب موجودة مسبقاً', 'ok');
    });
    $('#thm').addEventListener('click', toggleTheme);
    $('#inst') && $('#inst').addEventListener('click', async () => { installEvt.prompt(); installEvt = null; });
    $('#cpy').addEventListener('click', () => copyText(location.href.split('#')[0], 'تم نسخ رابط المنصة'));
    $('#wipe').addEventListener('click', async () => {
      if (!confirm('مسح كل البيانات المحفوظة على هذا الجهاز؟ (لا يؤثر على الملف المشترك)')) return;
      await S.disconnect(); await S.wipe(); toast('تم المسح'); location.hash = '#/';
    });
  }

  function toggleTheme() {
    const dark = document.documentElement.dataset.theme !== 'dark';
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    localStorage.setItem('gov.theme', dark ? 'dark' : 'light');
  }

  /* ---------- الموجّه ---------- */
  let current = '';
  function route() {
    const [path, qs] = (location.hash.slice(1) || '/').split('?');
    const params = new URLSearchParams(qs || '');
    const parts = path.split('/').filter(Boolean);
    const key = parts[0] === 'c' ? parts[1] : parts[0] || 'dashboard';
    document.body.classList.remove('nav-open');
    renderNav(key);
    renderSync();

    const base = parts[0] === 'c' ? `c/${parts[1]}` : path;
    const sameBase = current === base + '?' + qs;
    if (parts[0] === 'c' && C[parts[1]]) {
      if (!sameBase || !parts[2]) collection(parts[1], params);
      if (parts[2]) openForm(parts[1], parts[2]); else closeForm();
    } else {
      closeForm();
      if (key === 'dashboard') dashboard();
      else if (key === 'timeline') timeline();
      else if (key === 'find') find(params.get('q') || '');
      else if (key === 'laws') laws(params);
      else if (key === 'log') activity();
      else if (key === 'settings') settings();
      else dashboard();
    }
    current = base + '?' + qs;
    if (!parts[2]) window.scrollTo(0, 0);
  }

  /* ---------- التشغيل ---------- */
  async function start() {
    if (localStorage.getItem('gov.theme') === 'dark') document.documentElement.dataset.theme = 'dark';
    await S.init();
    $('#menuBtn').addEventListener('click', () => document.body.classList.toggle('nav-open'));
    $('#scrim').addEventListener('click', () => document.body.classList.remove('nav-open'));
    $('#themeBtn').addEventListener('click', toggleTheme);
    $('#sync').addEventListener('click', async () => {
      if (S.file.status === 'needs-permission') { try { await S.reconnect(); toast('تم الاتصال', 'ok'); } catch (e) { toast(e.message, 'bad'); } route(); }
      else location.hash = '#/settings';
    });
    $('#gsForm').addEventListener('submit', (e) => { e.preventDefault(); location.hash = `#/find?q=${encodeURIComponent($('#gq').value)}`; });
    $('#modal').addEventListener('mousedown', (e) => { if (e.target.id === 'modal') closeForm(); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeForm();
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); $('#gq').focus(); }
    });
    document.addEventListener('click', (e) => { const b = e.target.closest('[data-copy]'); if (b) { e.preventDefault(); e.stopPropagation(); copyText(b.dataset.copy, 'تم نسخ المسار — الصقه في مستكشف الملفات'); } });

    let rt;
    S.events.add((why) => {
      if (why === 'file') { renderSync(); return; }
      clearTimeout(rt);
      rt = setTimeout(() => {
        if (why === 'sync') toast('تم تحديث البيانات من الملف المشترك');
        if (!$('#modal').hidden) { renderNav(current.split('?')[0].split('/')[1]); renderSync(); return; }
        current = ''; route();
      }, 60);
    });
    window.addEventListener('hashchange', route);
    route();

    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
  }
  start();
})();
