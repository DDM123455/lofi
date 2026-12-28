// Turkish, Arabic and Persian copy for the retention helpers. Same keys as copy.ts.
// \u2066…\u2069 (LTR isolate) keeps shortcuts like "⌘D" in order inside right-to-left text.

import type { RetentionCopy } from './copy'

export const tr: RetentionCopy = {
  nudge_focus: 'Güzel bir seanstı. Bu oda hep bir dokunuş uzağında olsun mu?',
  nudge_early: 'Bu odayı sevdin mi? Bir dokunuş uzağında dursun.',
  nudge_home: 'Bu sakin yer hep yakınında olsun mu?',
  install_btn: 'Uygulamayı yükle',
  install_desc: 'Kendi penceresinde açılır, ücretsizdir ve çevrimdışı kullanıma uygundur.',
  ios_step1: 'Safari’de Paylaş düğmesine dokun',
  ios_step2: '“Ana Ekrana Ekle”yi seç',
  menu_hint: 'Tarayıcı menüsünü ⋮ aç ve “Ana ekrana ekle”yi seç.',
  bookmark_hint: 'Bu sayfayı yer imlerine eklemek için {key} tuşlarına bas.',
  not_now: 'Şimdi değil',
  close: 'Kapat',

  cal_title_focus: 'Günlük odak hatırlatıcısı',
  cal_title_home: 'Akşam hatırlatıcısı',
  cal_time: 'Saat',
  cal_google: 'Google Takvim',
  cal_ics: 'Apple / Outlook (.ics)',
  cal_added: 'Eklendi. O zaman görüşürüz.',
  cal_open: 'Günlük hatırlatıcı',
  cal_home_link: 'Yarın akşam hatırlat',

  ev_title_focus: 'Odak seansı · LofiSpace',
  ev_title_home: 'Eve Dönüş · gevşe',
  ev_desc_focus: 'Lofi müzikli ve Pomodoro sayaçlı sakin odan hazır:',
  ev_desc_home: 'Günü geride bırakma zamanı. Sakin bir oda seni bekliyor:',

  wb_hello: 'Tekrar hoş geldin',
  wb_yesterday: 'Dünkü odak: {m} dk',
  wb_last: 'Son odak: {m} dk',
  wb_streak: 'Seri: {n}',
  wb_todos: 'Kayıtlı görev: {n}',
  wb_focus_plain: 'Masan tam bıraktığın gibi.',
  wb_home_stars: 'Gökyüzündeki yıldızların: {n}',
  wb_home_plain: 'Seni yeniden görmek güzel.',
}

export const ar: RetentionCopy = {
  nudge_focus: 'جلسة رائعة. هل تودّ إبقاء هذه الغرفة على بُعد لمسة؟',
  nudge_early: 'أعجبتك هذه الغرفة؟ أبقِها على بُعد لمسة.',
  nudge_home: 'هل تودّ إبقاء هذا المكان الهادئ قريبًا منك؟',
  install_btn: 'تثبيت التطبيق',
  install_desc: 'يفتح في نافذته الخاصة، مجاني ومناسب للاستخدام دون اتصال.',
  ios_step1: 'اضغط زر المشاركة في Safari',
  ios_step2: 'اختر «إضافة إلى الشاشة الرئيسية»',
  menu_hint: 'افتح قائمة المتصفح ⋮ واختر «إضافة إلى الشاشة الرئيسية».',
  bookmark_hint: 'اضغط \u2066{key}\u2069 لإضافة هذه الصفحة إلى الإشارات المرجعية.',
  not_now: 'ليس الآن',
  close: 'إغلاق',

  cal_title_focus: 'تذكير يومي بالتركيز',
  cal_title_home: 'تذكير مسائي',
  cal_time: 'الوقت',
  cal_google: 'تقويم Google',
  cal_ics: 'Apple / Outlook (.ics)',
  cal_added: 'تمت الإضافة. نراك حينها.',
  cal_open: 'تذكير يومي',
  cal_home_link: 'ذكّرني مساء الغد',

  ev_title_focus: 'جلسة تركيز · LofiSpace',
  ev_title_home: 'العودة إلى البيت · استرخاء',
  ev_desc_focus: 'غرفتك الهادئة مع موسيقى لوفاي ومؤقت بومودورو جاهزة:',
  ev_desc_home: 'حان الوقت لتضع عناء اليوم جانبًا. غرفة هادئة بانتظارك:',

  wb_hello: 'مرحبًا بعودتك',
  wb_yesterday: 'تركيز الأمس: {m} د',
  wb_last: 'آخر تركيز: {m} د',
  wb_streak: 'الأيام المتتالية: {n}',
  wb_todos: 'المهام المحفوظة: {n}',
  wb_focus_plain: 'مكتبك كما تركته تمامًا.',
  wb_home_stars: 'النجوم في سمائك: {n}',
  wb_home_plain: 'سعداء برؤيتك من جديد.',
}

// iOS has no Persian interface, so the Safari steps keep the English labels people will see.
export const fa: RetentionCopy = {
  nudge_focus: 'جلسهٔ خوبی بود. می‌خواهید این اتاق فقط یک لمس با شما فاصله داشته باشد؟',
  nudge_early: 'از این اتاق خوشتان آمده؟ دم دست نگهش دارید.',
  nudge_home: 'می‌خواهید این جای آرام همیشه نزدیکتان باشد؟',
  install_btn: 'نصب برنامه',
  install_desc: 'در پنجرهٔ خودش باز می‌شود، رایگان است و برای استفادهٔ آفلاین هم مناسب است.',
  ios_step1: 'در Safari دکمهٔ اشتراک‌گذاری (Share) را بزنید',
  ios_step2: 'گزینهٔ «Add to Home Screen» را انتخاب کنید',
  menu_hint: 'منوی مرورگر ⋮ را باز کنید و «افزودن به صفحهٔ اصلی» را بزنید.',
  bookmark_hint: 'برای نشانک‌گذاری این صفحه \u2066{key}\u2069 را بزنید.',
  not_now: 'فعلاً نه',
  close: 'بستن',

  cal_title_focus: 'یادآور روزانهٔ تمرکز',
  cal_title_home: 'یادآور عصرگاهی',
  cal_time: 'ساعت',
  cal_google: 'تقویم Google',
  cal_ics: 'Apple / Outlook (.ics)',
  cal_added: 'اضافه شد. تا آن موقع.',
  cal_open: 'یادآور روزانه',
  cal_home_link: 'یادآوری برای فردا عصر',

  ev_title_focus: 'جلسهٔ تمرکز · LofiSpace',
  ev_title_home: 'بازگشت به خانه · آرامش',
  ev_desc_focus: 'اتاق آرام شما با موسیقی لوفای و تایمر پومودورو آماده است:',
  ev_desc_home: 'وقتش است روزتان را زمین بگذارید. اتاقی آرام منتظر شماست:',

  wb_hello: 'خوش برگشتید',
  wb_yesterday: 'تمرکز دیروز: {m} دقیقه',
  wb_last: 'آخرین تمرکز: {m} دقیقه',
  wb_streak: 'روزهای پیاپی: {n}',
  wb_todos: 'کارهای ذخیره‌شده: {n}',
  wb_focus_plain: 'میزتان همان‌طور است که ترکش کردید.',
  wb_home_stars: 'ستاره‌های آسمانتان: {n}',
  wb_home_plain: 'خوشحالیم که دوباره می‌بینیمتان.',
}
