/* تعريف أقسام المنصة وحقولها — أي قسم جديد يُضاف هنا فقط */
(function () {
  const GOV = (window.GOV = window.GOV || {});

  const DONE = ['مكتمل', 'منفذ', 'مغلق', 'معتمد', 'سارية', 'ملغي', 'ملغاة'];

  GOV.groups = [
    { id: 'home', label: 'الرئيسية' },
    { id: 'board', label: 'المجلس واللجان' },
    { id: 'compliance', label: 'الامتثال والسياسات' },
    { id: 'work', label: 'المتابعة والمستندات' },
    { id: 'tools', label: 'الأدوات' },
  ];

  GOV.collections = {
    members: {
      group: 'board', icon: 'users', label: 'الأعضاء', single: 'عضو',
      title: 'name', cols: ['name', 'position', 'classification', 'committees', 'termEnd'],
      due: { field: 'termEnd', days: 90, text: 'انتهاء دورة العضوية' },
      fields: [
        { k: 'name', l: 'الاسم', t: 'text', req: true },
        { k: 'position', l: 'المنصب', t: 'select', o: ['رئيس مجلس الإدارة', 'نائب الرئيس', 'عضو مجلس إدارة', 'عضو لجنة من خارج المجلس', 'أمين السر', 'الرئيس التنفيذي'] },
        { k: 'classification', l: 'التصنيف', t: 'select', o: ['مستقل', 'غير تنفيذي', 'تنفيذي', 'من خارج المجلس'] },
        { k: 'committees', l: 'اللجان', t: 'text', ph: 'مثال: لجنة المراجعة، لجنة الترشيحات والمكافآت' },
        { k: 'termStart', l: 'بداية الدورة', t: 'date' },
        { k: 'termEnd', l: 'نهاية الدورة', t: 'date' },
        { k: 'email', l: 'البريد الإلكتروني', t: 'email' },
        { k: 'phone', l: 'الجوال', t: 'tel' },
        { k: 'notes', l: 'ملاحظات', t: 'textarea', wide: true },
      ],
    },

    committees: {
      group: 'board', icon: 'layers', label: 'اللجان', single: 'لجنة',
      title: 'name', cols: ['name', 'chair', 'minMeetings', 'charterDate', 'status'],
      status: 'status',
      fields: [
        { k: 'name', l: 'اسم اللجنة', t: 'text', req: true },
        { k: 'chair', l: 'رئيس اللجنة', t: 'ref', ref: 'members' },
        { k: 'minMeetings', l: 'الحد الأدنى للاجتماعات سنوياً', t: 'number' },
        { k: 'charterDate', l: 'تاريخ اعتماد اللائحة', t: 'date' },
        { k: 'status', l: 'الحالة', t: 'select', o: ['قائمة', 'منحلة'] },
        { k: 'mandate', l: 'المهام والصلاحيات', t: 'textarea', wide: true },
        { k: 'docPath', l: 'لائحة عمل اللجنة (رابط/مسار)', t: 'path', wide: true },
      ],
    },

    meetings: {
      group: 'board', icon: 'meeting', label: 'الاجتماعات', single: 'اجتماع',
      title: 'title', cols: ['title', 'body', 'date', 'status', 'minutesStatus'],
      status: 'status', done: ['منعقد', 'ملغي'],
      due: { field: 'date', days: 30, text: 'اجتماع قادم', upcomingOnly: true },
      fields: [
        { k: 'title', l: 'عنوان الاجتماع', t: 'text', req: true, ph: 'مثال: اجتماع المجلس الأول 2027' },
        { k: 'body', l: 'الجهة', t: 'select', o: ['مجلس الإدارة', 'الجمعية العامة العادية', 'الجمعية العامة غير العادية', 'لجنة المراجعة', 'لجنة الترشيحات والمكافآت', 'اللجنة التنفيذية', 'لجنة المخاطر', 'أخرى'] },
        { k: 'number', l: 'رقم الاجتماع', t: 'text' },
        { k: 'date', l: 'التاريخ والوقت', t: 'datetime-local', req: true },
        { k: 'location', l: 'المكان / الرابط', t: 'text' },
        { k: 'status', l: 'الحالة', t: 'select', o: ['مجدول', 'تم إرسال الدعوة', 'منعقد', 'مؤجل', 'ملغي'] },
        { k: 'quorum', l: 'النصاب', t: 'select', o: ['', 'مكتمل', 'غير مكتمل'] },
        { k: 'minutesStatus', l: 'حالة المحضر', t: 'select', o: ['لم يُعد', 'مسودة', 'قيد التوقيع', 'موقّع ومحفوظ'] },
        { k: 'attendees', l: 'الحضور', t: 'textarea' },
        { k: 'agenda', l: 'جدول الأعمال', t: 'textarea' },
        { k: 'docPath', l: 'ملف الاجتماع في المجلد المشترك', t: 'path', wide: true },
      ],
    },

    resolutions: {
      group: 'board', icon: 'check', label: 'القرارات والمتابعة', single: 'قرار',
      title: 'title', cols: ['number', 'title', 'meeting', 'owner', 'dueDate', 'status'],
      status: 'status', done: ['منفذ', 'ملغي'],
      due: { field: 'dueDate', days: 14, text: 'موعد تنفيذ قرار' },
      fields: [
        { k: 'number', l: 'رقم القرار', t: 'text' },
        { k: 'title', l: 'نص القرار', t: 'text', req: true, wide: true },
        { k: 'type', l: 'النوع', t: 'select', o: ['قرار مجلس', 'قرار بالتمرير', 'قرار جمعية عامة', 'توصية لجنة'] },
        { k: 'meeting', l: 'الاجتماع', t: 'ref', ref: 'meetings' },
        { k: 'owner', l: 'المسؤول عن التنفيذ', t: 'text' },
        { k: 'dueDate', l: 'تاريخ الاستحقاق', t: 'date' },
        { k: 'status', l: 'الحالة', t: 'select', o: ['قيد التنفيذ', 'منفذ', 'معلق', 'ملغي'] },
        { k: 'progress', l: 'نسبة الإنجاز %', t: 'number', min: 0, max: 100 },
        { k: 'notes', l: 'ملاحظات المتابعة', t: 'textarea', wide: true },
        { k: 'docPath', l: 'المستند', t: 'path', wide: true },
      ],
    },

    obligations: {
      group: 'compliance', icon: 'shield', label: 'الالتزامات النظامية', single: 'التزام',
      title: 'title', cols: ['title', 'authority', 'dueDate', 'recurrence', 'owner', 'status'],
      status: 'status', done: ['مكتمل', 'غير منطبق'],
      due: { field: 'dueDate', days: 30, text: 'استحقاق نظامي' },
      fields: [
        { k: 'title', l: 'الالتزام', t: 'text', req: true, wide: true },
        { k: 'authority', l: 'الجهة', t: 'select', o: ['هيئة السوق المالية', 'وزارة التجارة', 'هيئة التأمين', 'البنك المركزي السعودي', 'هيئة الزكاة والضريبة والجمارك', 'تداول السعودية', 'داخلي', 'أخرى'] },
        { k: 'reference', l: 'المرجع النظامي', t: 'text', ph: 'النظام / اللائحة / المادة' },
        { k: 'dueDate', l: 'تاريخ الاستحقاق', t: 'date', req: true },
        { k: 'recurrence', l: 'التكرار', t: 'select', o: ['مرة واحدة', 'شهري', 'ربع سنوي', 'نصف سنوي', 'سنوي'] },
        { k: 'owner', l: 'المسؤول', t: 'text' },
        { k: 'status', l: 'الحالة', t: 'select', o: ['مفتوح', 'قيد الإعداد', 'مكتمل', 'غير منطبق'] },
        { k: 'completedOn', l: 'تاريخ الإنجاز', t: 'date' },
        { k: 'notes', l: 'ملاحظات', t: 'textarea', wide: true },
        { k: 'docPath', l: 'الإثبات / المستند', t: 'path', wide: true },
      ],
    },

    disclosures: {
      group: 'compliance', icon: 'alert', label: 'الإفصاحات وتعارض المصالح', single: 'إفصاح',
      title: 'subject', cols: ['person', 'type', 'subject', 'date', 'status'],
      status: 'status', done: ['معتمد', 'مرفوض', 'مغلق'],
      fields: [
        { k: 'person', l: 'العضو / الشخص', t: 'ref', ref: 'members' },
        { k: 'type', l: 'نوع الإفصاح', t: 'select', o: ['إقرار سنوي بعدم التعارض', 'تعارض مصالح', 'أعمال منافسة', 'تعامل مع طرف ذي علاقة', 'إفصاح عن ملكية أسهم', 'أخرى'] },
        { k: 'subject', l: 'الموضوع', t: 'text', req: true, wide: true },
        { k: 'date', l: 'تاريخ الإفصاح', t: 'date' },
        { k: 'status', l: 'الحالة', t: 'select', o: ['تحت الدراسة', 'مرفوع للمجلس', 'مرفوع للجمعية', 'معتمد', 'مرفوض', 'مغلق'] },
        { k: 'decision', l: 'القرار المتخذ', t: 'textarea', wide: true },
        { k: 'docPath', l: 'المستند', t: 'path', wide: true },
      ],
    },

    policies: {
      group: 'compliance', icon: 'book', label: 'السياسات واللوائح الداخلية', single: 'سياسة',
      title: 'title', cols: ['title', 'category', 'version', 'approvalDate', 'nextReview', 'status'],
      status: 'status',
      due: { field: 'nextReview', days: 60, text: 'مراجعة سياسة', ignoreStatus: true },
      fields: [
        { k: 'title', l: 'اسم السياسة / اللائحة', t: 'text', req: true, wide: true },
        { k: 'category', l: 'التصنيف', t: 'select', o: ['حوكمة', 'مالية', 'موارد بشرية', 'مخاطر', 'امتثال', 'تقنية وأمن معلومات', 'أخرى'] },
        { k: 'version', l: 'الإصدار', t: 'text', ph: 'مثال: 2.1' },
        { k: 'owner', l: 'الإدارة المالكة', t: 'text' },
        { k: 'approvedBy', l: 'جهة الاعتماد', t: 'select', o: ['الجمعية العامة', 'مجلس الإدارة', 'لجنة', 'الإدارة التنفيذية'] },
        { k: 'approvalDate', l: 'تاريخ الاعتماد', t: 'date' },
        { k: 'nextReview', l: 'موعد المراجعة القادمة', t: 'date' },
        { k: 'status', l: 'الحالة', t: 'select', o: ['سارية', 'قيد المراجعة', 'مسودة', 'ملغاة'] },
        { k: 'docPath', l: 'الملف المعتمد', t: 'path', wide: true },
      ],
    },

    tasks: {
      group: 'work', icon: 'list', label: 'المهام', single: 'مهمة',
      title: 'title', cols: ['title', 'assignee', 'priority', 'dueDate', 'status'],
      status: 'status', done: ['مكتمل', 'ملغي'],
      due: { field: 'dueDate', days: 7, text: 'مهمة مستحقة' },
      fields: [
        { k: 'title', l: 'المهمة', t: 'text', req: true, wide: true },
        { k: 'assignee', l: 'المكلّف', t: 'text' },
        { k: 'priority', l: 'الأولوية', t: 'select', o: ['متوسطة', 'عالية', 'منخفضة'] },
        { k: 'dueDate', l: 'تاريخ الاستحقاق', t: 'date' },
        { k: 'status', l: 'الحالة', t: 'select', o: ['جديدة', 'قيد التنفيذ', 'مكتمل', 'ملغي'] },
        { k: 'details', l: 'التفاصيل', t: 'textarea', wide: true },
      ],
    },

    documents: {
      group: 'work', icon: 'folder', label: 'مكتبة المستندات', single: 'مستند',
      title: 'title', cols: ['title', 'category', 'date', 'docPath'],
      fields: [
        { k: 'title', l: 'اسم المستند', t: 'text', req: true, wide: true },
        { k: 'category', l: 'التصنيف', t: 'select', o: ['محاضر', 'قرارات', 'تقارير', 'إفصاحات', 'عقود', 'سياسات', 'مراسلات رسمية', 'أخرى'] },
        { k: 'date', l: 'التاريخ', t: 'date' },
        { k: 'docPath', l: 'المسار في المجلد المشترك أو الرابط', t: 'path', wide: true, req: true },
        { k: 'tags', l: 'كلمات مفتاحية', t: 'text', wide: true },
      ],
    },
  };

  /* القيم التي تعني أن السجل انتهى ولا يُحتسب متأخراً */
  for (const c of Object.values(GOV.collections)) c.done = c.done || DONE;

  /* قوالب استرشادية للالتزامات المتكررة — يجب التحقق منها مع المستشار النظامي */
  GOV.obligationTemplates = function (year) {
    const y = year;
    return [
      { title: 'الإفصاح عن القوائم المالية السنوية المدققة', authority: 'هيئة السوق المالية', reference: 'قواعد طرح الأوراق المالية والالتزامات المستمرة', dueDate: `${y}-03-31`, recurrence: 'سنوي' },
      { title: 'الإفصاح عن القوائم المالية الأولية — الربع الأول', authority: 'هيئة السوق المالية', reference: 'قواعد طرح الأوراق المالية والالتزامات المستمرة', dueDate: `${y}-04-30`, recurrence: 'سنوي' },
      { title: 'الإفصاح عن القوائم المالية الأولية — الربع الثاني', authority: 'هيئة السوق المالية', reference: 'قواعد طرح الأوراق المالية والالتزامات المستمرة', dueDate: `${y}-07-30`, recurrence: 'سنوي' },
      { title: 'الإفصاح عن القوائم المالية الأولية — الربع الثالث', authority: 'هيئة السوق المالية', reference: 'قواعد طرح الأوراق المالية والالتزامات المستمرة', dueDate: `${y}-10-30`, recurrence: 'سنوي' },
      { title: 'نشر تقرير مجلس الإدارة السنوي', authority: 'هيئة السوق المالية', reference: 'لائحة حوكمة الشركات', dueDate: `${y}-03-31`, recurrence: 'سنوي' },
      { title: 'إقرار الزكاة السنوي', authority: 'هيئة الزكاة والضريبة والجمارك', reference: 'اللائحة التنفيذية لجباية الزكاة', dueDate: `${y}-04-30`, recurrence: 'سنوي' },
      { title: 'انعقاد الجمعية العامة العادية السنوية', authority: 'وزارة التجارة', reference: 'نظام الشركات', dueDate: `${y}-06-30`, recurrence: 'سنوي' },
      { title: 'اجتماع مجلس الإدارة الربعي', authority: 'داخلي', reference: 'لائحة حوكمة الشركات / النظام الأساس', dueDate: `${y}-03-31`, recurrence: 'ربع سنوي' },
      { title: 'اجتماع لجنة المراجعة الربعي', authority: 'داخلي', reference: 'لائحة عمل لجنة المراجعة', dueDate: `${y}-03-31`, recurrence: 'ربع سنوي' },
      { title: 'جمع الإقرارات السنوية لتعارض المصالح من الأعضاء', authority: 'داخلي', reference: 'سياسة تعارض المصالح', dueDate: `${y}-01-31`, recurrence: 'سنوي' },
      { title: 'التقييم السنوي لأداء المجلس ولجانه', authority: 'داخلي', reference: 'لائحة حوكمة الشركات', dueDate: `${y}-12-31`, recurrence: 'سنوي' },
    ].map((o) => ({ ...o, status: 'مفتوح', owner: 'إدارة الحوكمة', notes: 'قالب استرشادي — تحقّق من الموعد والمتطلب النظامي الحالي.' }));
  };

  /* مصادر البحث في الأنظمة */
  GOV.lawSources = [
    { name: 'هيئة السوق المالية', url: (q) => `https://cma.org.sa/search/Pages/default.aspx?k=${q}` },
    { name: 'هيئة التأمين', url: (q) => `https://ia.gov.sa/ar-sa/SearchCenter/Pages/Results.aspx?k=${q}` },
    { name: 'وزارة التجارة', url: (q) => `https://mci.gov.sa/ar/pages/search.aspx?k=${q}` },
    { name: 'هيئة الخبراء (الأنظمة)', url: (q) => `https://www.google.com/search?q=site%3Alaws.boe.gov.sa+${q}` },
    { name: 'هيئة الزكاة والضريبة', url: (q) => `https://www.google.com/search?q=site%3Azatca.gov.sa+${q}` },
    { name: 'البنك المركزي السعودي', url: (q) => `https://www.google.com/search?q=site%3Asama.gov.sa+${q}` },
    { name: 'تداول السعودية', url: (q) => `https://www.google.com/search?q=site%3Asaudiexchange.sa+${q}` },
  ];
})();
