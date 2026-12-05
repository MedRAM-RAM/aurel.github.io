// Every word on the page, in both languages. A copy change is an edit to this file only.
// The file name in the route section is an example of what the organizer does, not a real download.
window.AUREL_CONTENT = {
  en: {
    title: 'Aurel Server: a home media server on your Android phone',
    description: 'Pick a movie or series and your phone downloads it, files it, adds subtitles and shows it in Jellyfin. No root, no containers, no cloud account.',
    nav: { download: 'Download', how: 'How it works', services: 'Services', lang: 'العربية' },
    hero: {
      eyebrow: 'Home media server · Android ARM64',
      h1a: 'Your phone is',
      h1b: 'the',
      serif: 'server',
      sub: 'Pick a movie or series and your phone downloads it, files it, adds subtitles and shows it in Jellyfin. No root, no containers, no cloud account.',
      cta: 'Download the APK',
      cta2: 'See how it works',
      note: 'Version 2.0 · about 150 MB, the Jellyfin runtime is inside',
    },
    status: {
      title: 'Server',
      state: 'Running',
      jellyfin: 'Jellyfin',
      transmission: 'Transmission',
      address: 'Address on this Wi-Fi',
      active: 'Downloading',
    },
    route: {
      eyebrow: 'From title to library',
      title: 'One title, four stops',
      readout: 'Downloaded',
      steps: [
        { k: '01', title: 'Choose', body: 'Search or browse in Discover and pick a movie, an episode, or a whole season. Your stream addons supply the sources.' },
        { k: '02', title: 'Download', body: 'Transmission takes the magnet on port 9091 and downloads only the files you asked for.' },
        { k: '03', title: 'File', body: 'The file is moved into Movies/ or TV/ with the right name, the task and its files are deleted the way you set, and subtitles are saved beside it.' },
        { k: '04', title: 'Watch', body: 'Jellyfin rescans on port 8096. Play it in the app, or on any screen on the same Wi-Fi.' },
      ],
      nodes: ['Discover', 'Transmission', 'Library', 'Jellyfin'],
      fileIn: 'the.quiet.harbour.2023.1080p.web.mkv',
      fileOut: 'Movies/The Quiet Harbour (2023)/',
    },
    services: {
      eyebrow: 'What runs on the phone',
      title: 'Two services, one account',
      items: [
        { port: '8096', name: 'Jellyfin', body: 'Your library, playback and transcoding. Unpacked from the app on first launch.' },
        { port: '9091', name: 'Transmission', body: 'The torrent client, with its own screen in the app.' },
        { port: 'Addons', name: 'Your sources', body: 'Cinemeta lists titles by default; add other catalog addons if you like. Stream and subtitle addons start empty: you choose them.' },
      ],
    },
    setup: {
      eyebrow: 'First launch',
      title: 'One setup, on Wi-Fi',
      steps: [
        'Allow storage. Battery and notification access keep it running.',
        'Pick one username and password for Jellyfin and Transmission.',
        'Jellyfin installs from the app; Transmission downloads.',
        'Both start, folders are linked, and you land on your server address.',
      ],
      tip: 'Keep the phone charging while it installs.',
    },
    folders: { eyebrow: 'Where files go', title: 'Folders you can read' },
    close: {
      word: 'AUREL SERVER',
      line: 'Free and open source under GPLv3. Debug-signed builds for sideloading.',
      cta: 'Get the latest build',
      source: 'Source on GitHub',
    },
  },
  ar: {
    title: 'Aurel Server: خادم وسائط منزلي على هاتف أندرويد',
    description: 'اختر فيلماً أو مسلسلاً فينزّله هاتفك ويرتّبه ويضيف الترجمة ويعرضه في Jellyfin. بلا روت ولا حاويات ولا حساب سحابي.',
    nav: { download: 'تنزيل', how: 'كيف يعمل', services: 'الخدمات', lang: 'English' },
    hero: {
      eyebrow: 'خادم وسائط منزلي · أندرويد ARM64',
      h1a: 'هاتفك هو',
      h1b: '',
      serif: 'الخادم',
      sub: 'اختر فيلماً أو مسلسلاً فينزّله هاتفك ويرتّبه ويضيف الترجمة ويعرضه في Jellyfin. بلا روت ولا حاويات ولا حساب سحابي.',
      cta: 'نزّل ملف APK',
      cta2: 'شاهد كيف يعمل',
      note: 'الإصدار 2.0 · نحو 150 ميغابايت، بيئة Jellyfin مضمّنة فيه',
    },
    status: {
      title: 'الخادم',
      state: 'يعمل',
      jellyfin: 'Jellyfin',
      transmission: 'Transmission',
      address: 'العنوان على هذه الشبكة',
      active: 'جاري التنزيل',
    },
    route: {
      eyebrow: 'من العمل إلى المكتبة',
      title: 'عمل واحد، أربع محطات',
      readout: 'تم تنزيل',
      steps: [
        { k: '01', title: 'اختر', body: 'ابحث أو تصفّح في «اكتشف» واختر فيلمًا أو حلقة أو موسمًا كاملًا. إضافات المصادر التي تختارها تقدّم الروابط.' },
        { k: '02', title: 'نزّل', body: 'يستلم Transmission الرابط على المنفذ 9091 وينزّل الملفات التي طلبتها فقط.' },
        { k: '03', title: 'رتّب', body: 'يُنقل الملف إلى Movies/ أو TV/ بالاسم الصحيح، وتُحذف المهمة وملفاتها بالطريقة التي حددتها، وتُحفظ الترجمة بجانبه.' },
        { k: '04', title: 'شاهد', body: 'يعيد Jellyfin الفحص على المنفذ 8096. شغّله في التطبيق أو على أي شاشة في نفس شبكة Wi-Fi.' },
      ],
      nodes: ['اكتشف', 'Transmission', 'المكتبة', 'Jellyfin'],
      fileIn: 'the.quiet.harbour.2023.1080p.web.mkv',
      fileOut: 'Movies/The Quiet Harbour (2023)/',
    },
    services: {
      eyebrow: 'ما يعمل على الهاتف',
      title: 'خدمتان وحساب واحد',
      items: [
        { port: '8096', name: 'Jellyfin', body: 'مكتبتك والتشغيل وتحويل الصيغ. يُفك من التطبيق عند التشغيل الأول.' },
        { port: '9091', name: 'Transmission', body: 'برنامج التورنت، وله شاشته الخاصة في التطبيق.' },
        { port: 'Addons', name: 'مصادرك', body: 'تعرض Cinemeta الأعمال افتراضيًا، ويمكنك إضافة إضافات فهرس أخرى. إضافات المصادر والترجمة تبدأ فارغة: أنت تختارها.' },
      ],
    },
    setup: {
      eyebrow: 'التشغيل الأول',
      title: 'إعداد واحد، على Wi-Fi',
      steps: [
        'اسمح بالتخزين. إذن البطارية والإشعارات يبقيه يعمل.',
        'اختر اسم مستخدم وكلمة مرور واحدة لـ Jellyfin وTransmission.',
        'يُثبَّت Jellyfin من التطبيق ويُنزَّل Transmission.',
        'تبدأ الخدمتان وتُربط المجلدات وتصل إلى عنوان خادمك.',
      ],
      tip: 'أبقِ الهاتف على الشاحن أثناء التثبيت.',
    },
    folders: { eyebrow: 'أين تذهب الملفات', title: 'مجلدات واضحة' },
    close: {
      word: 'AUREL SERVER',
      line: 'مجاني ومفتوح المصدر برخصة GPLv3. إصدارات موقّعة للتثبيت اليدوي.',
      cta: 'احصل على أحدث إصدار',
      source: 'الشيفرة على GitHub',
    },
  },
};

window.AUREL_LINKS = {
  releases: 'https://github.com/MedRAM-RAM/Aurel-Server/releases',
  source: 'https://github.com/MedRAM-RAM/Aurel-Server',
};
