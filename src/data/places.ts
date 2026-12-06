// Places published on the site. RULE: only places the site owner has approved go here.
// Every detail must come from a listed source; anything unconfirmed goes in `verify`.

export type Offer =
  | 'hot_desk' | 'day_pass' | 'private_office' | 'meeting_rooms' | 'training_room'
  | 'virtual_office' | 'event_space' | 'members_24_7' | 'open_late';

export const OFFER_LABELS: Record<Offer, { en: string; ar: string }> = {
  hot_desk: { en: 'Coworking desks', ar: 'ديسكات كووركينج' },
  day_pass: { en: 'Day passes', ar: 'داي باس' },
  private_office: { en: 'Private offices', ar: 'مكاتب خاصة' },
  meeting_rooms: { en: 'Meeting rooms', ar: 'أوض اجتماعات' },
  training_room: { en: 'Training rooms', ar: 'قاعات تدريب' },
  virtual_office: { en: 'Virtual office', ar: 'مكتب افتراضي' },
  event_space: { en: 'Event space', ar: 'مكان إيفنتات' },
  members_24_7: { en: '24/7 access for monthly members', ar: 'دخول ٢٤ ساعة للمشتركين الشهري' },
  open_late: { en: 'Open late', ar: 'بيفتح لوقت متأخر' },
};

export interface PlaceLocation {
  label: { en: string; ar: string };
  area: string | null; // slug from data/areas.ts, or null if outside our neighborhood list
  address: { en: string; ar: string };
  mapsQuery: string;
  note?: { en: string; ar: string };
}

export interface Place {
  id: string;
  type: 'coworking' | 'cafe' | 'study';
  name: { en: string; ar: string };
  summary: { en: string; ar: string }; // <= 160 chars
  about: { en: string; ar: string };
  locations: PlaceLocation[];
  offers: Offer[];
  website?: { url: string; label: string };
  verify: { en: string[]; ar: string[] };
  lastChecked: string; // ISO date
  sources: { title: string; url: string }[];
}

export const PLACES: Place[] = [
  {
    id: 'workstation-smouha',
    type: 'coworking',
    name: { en: 'Workstation', ar: 'وركستيشن (Workstation)' },
    summary: {
      en: 'Workstation is a coworking space in Smouha, Alexandria, offering hot desks, private offices, meeting rooms and training rooms.',
      ar: 'وركستيشن مكان كووركينج في سموحة بإسكندرية، فيه ديسكات متغيرة ومكاتب خاصة وأوض اجتماعات وقاعات تدريب.',
    },
    about: {
      en: 'Workstation is an independent coworking space on El Fardous Street in Smouha, Alexandria\'s main district for modern workspaces. Its own website describes hot desks, private offices, meeting rooms and training rooms — a good mix for freelancers who need a desk most days and teams that need a room for a workshop.',
      ar: 'وركستيشن مكان كووركينج مستقل في شارع الفردوس في سموحة، أهم منطقة في إسكندرية لأماكن الشغل الحديثة. موقعهم بيوصف ديسكات متغيرة ومكاتب خاصة وأوض اجتماعات وقاعات تدريب — خلطة حلوة للفريلانسرز اللي محتاجين ديسك أغلب الأيام والفرق اللي محتاجة أوضة لورشة.',
    },
    locations: [
      {
        label: { en: 'Smouha', ar: 'سموحة' },
        area: 'smouha',
        address: { en: '29 El Fardous Street, Smouha, Alexandria', ar: '٢٩ شارع الفردوس، سموحة، الإسكندرية' },
        mapsQuery: 'Workstation coworking 29 El Fardous Street Smouha Alexandria',
      },
    ],
    offers: ['hot_desk', 'private_office', 'meeting_rooms', 'training_room'],
    website: { url: 'http://workstation-eg.co/', label: 'workstation-eg.co' },
    verify: {
      en: ['Current prices and opening hours', 'The official website appears not to have been updated recently — confirm the space is operating as described'],
      ar: ['الأسعار والمواعيد الحالية', 'الموقع الرسمي شكله متحدّثش من فترة — اتأكد إن المكان شغال بنفس الشكل'],
    },
    lastChecked: '2026-12-06',
    sources: [
      { title: 'Workstation — official website', url: 'http://workstation-eg.co/' },
      { title: 'Workstation — Hotdesk listing', url: 'https://www.hotdesk.com/workspaces/egypt/alexandria/work-station/shared-area-20?lang=en' },
      { title: 'Workstation — Coworker listing', url: 'https://www.coworker.com/egypt/alexandria/workstation/review' },
    ],
  },
  {
    id: 'espaces-alexandria',
    type: 'coworking',
    name: { en: 'Espaces Alexandria', ar: 'إسبيسز إسكندرية (Espaces)' },
    summary: {
      en: 'Espaces Alexandria is a business center on Port Said Street with private offices, meeting and training rooms, day passes and virtual offices.',
      ar: 'إسبيسز إسكندرية بيزنس سنتر على شارع بورسعيد فيه مكاتب خاصة وأوض اجتماعات وقاعة تدريب وداي باس ومكاتب افتراضية.',
    },
    about: {
      en: 'Espaces runs a business center on Port Said Street, between Sporting and Sidi Gaber. Its own page lists furnished private offices, meeting rooms, a training room and a virtual office service, and listings mention day passes and meeting-room bookings, with 24/7 access for monthly members. It suits small teams that want a private office with reception and shared facilities — and visitors arriving from Cairo, with Sidi Gaber station nearby.',
      ar: 'إسبيسز بتشغّل بيزنس سنتر على شارع بورسعيد، بين سبورتنج وسيدي جابر. صفحتهم بتذكر مكاتب خاصة متفرشة وأوض اجتماعات وقاعة تدريب وخدمة مكتب افتراضي، والإعلانات بتذكر داي باس وحجز أوض اجتماعات، ودخول ٢٤ ساعة للمشتركين الشهري. مناسب للفرق الصغيرة اللي عايزة مكتب خاص بريسبشن وخدمات مشتركة — وللزوار الجايين من القاهرة، لأن محطة سيدي جابر قريبة.',
    },
    locations: [
      {
        label: { en: 'Port Said Street', ar: 'شارع بورسعيد' },
        area: 'sporting-ibrahimiya',
        address: { en: 'Port Said Street (listed as Safwa El Mostakbal Tower, Sporting, and as 215 Port Said St, Sidi Gaber), Alexandria', ar: 'شارع بورسعيد (متسجل كبرج صفوة المستقبل، سبورتنج، وكـ٢١٥ شارع بورسعيد، سيدي جابر)، الإسكندرية' },
        mapsQuery: 'Espaces 215 Port Said Street Alexandria',
        note: { en: 'Sources give the building and street number differently — likely the same site; confirm before visiting.', ar: 'المصادر بتكتب اسم المبنى ورقم الشارع بشكل مختلف — غالباً نفس المكان؛ اتأكد قبل ما تروح.' },
      },
    ],
    offers: ['private_office', 'meeting_rooms', 'training_room', 'virtual_office', 'day_pass', 'members_24_7'],
    website: { url: 'https://e-spaces.co/workspace-in-alexandria/', label: 'e-spaces.co' },
    verify: {
      en: ['Exact building name and street number', 'Current prices — listing prices may be out of date', 'Day-pass hours'],
      ar: ['اسم المبنى ورقم الشارع بالظبط', 'الأسعار الحالية — أسعار الإعلانات ممكن تكون قديمة', 'مواعيد الداي باس'],
    },
    lastChecked: '2026-12-06',
    sources: [
      { title: 'Espaces — Workspace in Alexandria (official)', url: 'https://e-spaces.co/workspace-in-alexandria/' },
      { title: 'Espaces — 215 Port Said St listing (Office Hub)', url: 'https://www.office-hub.com/eg/properties/215-port-said-st-sidi-gaber-alexandria-governorate-egypt-a0vQg00000TOGzGIAX' },
      { title: 'Espaces — 215 Port Said Street listing (CoworkingCafe)', url: 'https://www.coworkingcafe.com/coworking-property/eg/alexandria-governorate/alexandria/215-port-said-street/' },
    ],
  },
  {
    id: 'regus-alexandria',
    type: 'coworking',
    name: { en: 'Regus Alexandria', ar: 'ريجس إسكندرية (Regus)' },
    summary: {
      en: 'Regus has five business centers in Alexandria — Downtown, Kafr Abdou, San Stefano, Roushdy and the Exhibitions Ground — with offices, coworking and meeting rooms.',
      ar: 'ريجس عندها ٥ بيزنس سنترز في إسكندرية — وسط البلد وكفر عبده وسان ستيفانو ورشدي وأرض المعارض — فيها مكاتب وكووركينج وأوض اجتماعات.',
    },
    about: {
      en: 'Regus is one of the world\'s largest flexible-workspace brands, and it has the widest network of any operator in Alexandria. Its official location pages list five centers across the city, from a renovated villa in Kafr Abdou to a tower on Abdel Salam Aref Street in San Stefano. Centers offer private offices, coworking memberships, day offices, meeting rooms and virtual office or business address services. It suits companies that want a recognizable international operator, standard contracts and the option to use centers in other cities.',
      ar: 'ريجس من أكبر براندات أماكن الشغل المرنة في العالم، وعندها أكبر شبكة لأي مشغّل في إسكندرية. صفحات الفروع الرسمية بتاعتها بتذكر ٥ سنترات في البلد، من فيلا متجددة في كفر عبده لبرج في شارع عبد السلام عارف في سان ستيفانو. السنترات فيها مكاتب خاصة واشتراكات كووركينج ومكاتب باليوم وأوض اجتماعات وخدمات مكتب افتراضي أو عنوان للشغل. مناسبة للشركات اللي عايزة مشغّل عالمي معروف وعقود موحّدة وإمكانية استخدام سنترات في مدن تانية.',
    },
    locations: [
      {
        label: { en: 'Kafr Abdou', ar: 'كفر عبده' },
        area: 'kafr-abdo',
        address: { en: '22 Abdulaziz Agima Street, Kafr Abdou, Alexandria', ar: '٢٢ شارع Abdulaziz Agima، كفر عبده، الإسكندرية' },
        mapsQuery: 'Regus Kafr Abdou 22 Abdulaziz Agima Street Alexandria',
        note: { en: 'In a renovated villa near Kafr Abdou Park and Alexandria Sporting Club, according to Regus.', ar: 'في فيلا متجددة جنب حديقة كفر عبده ونادي سبورتنج، حسب ريجس.' },
      },
      {
        label: { en: 'San Stefano', ar: 'سان ستيفانو' },
        area: 'san-stefano',
        address: { en: '161 Abdel Salam Aref Street, San Stefano, Alexandria', ar: '١٦١ شارع عبد السلام عارف، سان ستيفانو، الإسكندرية' },
        mapsQuery: 'Regus 161 Abdel Salam Aref Street San Stefano Alexandria',
        note: { en: 'Regus says the Janaklis tram stop is about 250 m away.', ar: 'ريجس بتقول إن محطة ترام جناكليس على بعد حوالي ٢٥٠ متر.' },
      },
      {
        label: { en: 'Al Mansheia (Downtown)', ar: 'المنشية (وسط البلد)' },
        area: 'raml-station',
        address: { en: 'Mansour Office Building, 12 Salah Salem Street, 2nd & 3rd floors, Downtown, Alexandria', ar: 'مبنى منصور الإداري، ١٢ شارع صلاح سالم، الدور التاني والتالت، وسط البلد، الإسكندرية' },
        mapsQuery: 'Regus Al Mansheia 12 Salah Salem Street Alexandria',
      },
      {
        label: { en: 'Kamarayet Roushdy', ar: 'Kamarayet Roushdy (رشدي)' },
        area: 'roushdy',
        address: { en: 'Kamarayet Roushdy Building, 1st floor, Kamarayet Roushdy Towers, Alexandria', ar: 'مبنى Kamarayet Roushdy، الدور الأول، أبراج Kamarayet Roushdy، رشدي، الإسكندرية' },
        mapsQuery: 'Regus Kamarayet Roushdy Building Alexandria',
        note: { en: 'One Regus page listed this center as "opening soon" — confirm it is open before visiting.', ar: 'صفحة من صفحات ريجس كانت كاتبة السنتر ده "قريباً" — اتأكد إنه فاتح قبل ما تروح.' },
      },
      {
        label: { en: 'Exhibitions Ground (El Tarek)', ar: 'أرض المعارض (الطارق)' },
        area: null,
        address: { en: 'Alexandria International Exhibition Centre, Cairo–Alexandria Desert Road, Alexandria', ar: 'مركز الإسكندرية الدولي للمعارض، الطريق الصحراوي، الإسكندرية' },
        mapsQuery: 'Regus Exhibitions Ground Cairo Alexandria Desert Road Alexandria',
      },
    ],
    offers: ['hot_desk', 'private_office', 'meeting_rooms', 'virtual_office'],
    website: { url: 'https://www.regus.com/en/eg/al-iskandariyah/alexandria', label: 'regus.com' },
    verify: {
      en: ['Current prices — Regus pages and listing sites show different figures', 'Whether the Kamarayet Roushdy center is open'],
      ar: ['الأسعار الحالية — صفحات ريجس ومواقع الإعلانات بتظهر أرقام مختلفة', 'هل سنتر Kamarayet Roushdy فاتح'],
    },
    lastChecked: '2026-12-06',
    sources: [
      { title: 'Welcome to Regus Alexandria (official)', url: 'https://www.regus.com/en/eg/al-iskandariyah/alexandria' },
      { title: 'Office space in Alexandria — center list (official)', url: 'https://www.regus.com/en/eg/al-iskandariyah/alexandria/office-space' },
      { title: 'Regus Kafr Abdou (official)', url: 'https://www.regus.com/en-us/egypt/alexandria/kafr-abdou-7898' },
      { title: 'Regus 161 Abdel Salam Aref Street (official)', url: 'https://www.regus.com/en-gb/egypt/alexandria/161-abdel-salam-aref-street-7774' },
      { title: 'Regus Kamarayet Roushdy Building — virtual office page (official)', url: 'https://www.saudiarabia.regus.com/virtual-office/egypt/alexandria-governorate/alexandria/alexandria-kamarayet-roushdy' },
    ],
  },
  {
    id: 'icons-coworking',
    type: 'coworking',
    name: { en: 'Icons Co-working Space', ar: 'آيكونز كووركينج (Icons)' },
    summary: {
      en: 'Icons Co-working Space is on El-Tayyar Mahmoud Shaker Street on the Smouha–Sidi Gaber side, with shared lounge and kitchen and late opening.',
      ar: 'آيكونز كووركينج في شارع الطيار محمود شاكر ناحية سموحة وسيدي جابر، فيه لاونج ومطبخ مشترك وبيفتح لوقت متأخر.',
    },
    about: {
      en: 'Icons is an independent coworking space on El-Tayyar Mahmoud Shaker Street, on the border between Smouha and Sidi Gaber. Listings describe shared areas — lounge, kitchen and breakout spaces — open to all members, and its page describes late opening hours, which suits students and freelancers working into the evening.',
      ar: 'آيكونز مكان كووركينج مستقل في شارع الطيار محمود شاكر، على الحدود بين سموحة وسيدي جابر. الإعلانات بتوصف أماكن مشتركة — لاونج ومطبخ وأماكن استراحة — متاحة لكل الأعضاء، وصفحتهم بتوصف مواعيد لحد وقت متأخر، وده مناسب للطلبة والفريلانسرز اللي بيشتغلوا بالليل.',
    },
    locations: [
      {
        label: { en: 'Smouha / Sidi Gaber', ar: 'سموحة / سيدي جابر' },
        area: 'sidi-gaber',
        address: { en: '11 El-Tayyar Mahmoud Shaker Street, Azbat Saad, Sidi Gaber District, Alexandria', ar: '١١ شارع الطيار محمود شاكر، عزبة سعد، حي سيدي جابر، الإسكندرية' },
        mapsQuery: 'Icons Co-working Space El-Tayyar Mahmoud Shaker Street Alexandria',
      },
    ],
    offers: ['hot_desk', 'open_late'],
    website: { url: 'https://www.facebook.com/icons.space7/', label: 'Facebook' },
    verify: {
      en: ['Exact opening hours', 'Prices and whether private rooms are available'],
      ar: ['المواعيد بالظبط', 'الأسعار وهل فيه أوض خاصة'],
    },
    lastChecked: '2026-12-06',
    sources: [
      { title: 'Icons Co-working Space — Facebook page', url: 'https://www.facebook.com/icons.space7/' },
      { title: 'Icons — 11 Al Tayyar Mahmoud Shaker Street listing (CoworkingCafe)', url: 'https://www.coworkingcafe.com/coworking-property/eg/alexandria-governorate/alexandria/11-al-tayyar-mahmoud-shaker-street' },
    ],
  },
  {
    id: 'flux-coworking',
    type: 'coworking',
    name: { en: 'Flux Coworking Space', ar: 'فلوكس كووركينج (Flux)' },
    summary: {
      en: 'Flux Coworking Space in the eastern districts of Alexandria offers day passes, meeting rooms and private day offices.',
      ar: 'فلوكس كووركينج في المناطق الشرقية لإسكندرية، فيه داي باس وأوض اجتماعات ومكاتب خاصة باليوم.',
    },
    about: {
      en: 'Flux is an independent coworking space in the eastern part of the city — one of the few dedicated coworking options east of Stanley. Listings describe day passes, meeting rooms and private offices bookable by the day, which makes it practical for remote workers living in Gleem, Louran and nearby districts who don\'t want to cross the city to Smouha.',
      ar: 'فلوكس مكان كووركينج مستقل في شرق البلد — من الأماكن القليلة المخصصة للكووركينج شرق ستانلي. الإعلانات بتوصف داي باس وأوض اجتماعات ومكاتب خاصة بتتحجز باليوم، وده عملي للي بيشتغلوا ريموت وساكنين في جليم ولوران والمناطق اللي جنبها ومش عايزين يعدّوا البلد لسموحة.',
    },
    locations: [
      {
        label: { en: 'Gleem', ar: 'جليم' },
        area: 'gleem',
        address: { en: '8 Al Azaa Street, Gleem, Alexandria', ar: '٨ شارع Al Azaa، جليم، الإسكندرية' },
        mapsQuery: 'Flux Coworking Space Gleem Alexandria',
      },
      {
        label: { en: 'El Horreya Road', ar: 'طريق الحرية' },
        area: 'louran-miami',
        address: { en: '696 El Horreya Road, Alexandria', ar: '٦٩٦ طريق الحرية، الإسكندرية' },
        mapsQuery: 'Flux Coworking Space 696 El Horreya Road Alexandria',
        note: { en: 'Directories list this address too — it may be a second branch or a previous address.', ar: 'الأدلة بتذكر العنوان ده كمان — ممكن يكون فرع تاني أو عنوان قديم.' },
      },
    ],
    offers: ['day_pass', 'meeting_rooms', 'private_office'],
    verify: {
      en: ['Which address is current, or whether both branches operate', 'Opening hours and prices'],
      ar: ['أنهي عنوان هو الحالي، ولا الفرعين شغالين', 'المواعيد والأسعار'],
    },
    lastChecked: '2026-12-06',
    sources: [
      { title: 'Flux Coworking Space — Coworker listing', url: 'https://www.coworker.com/egypt/alexandria/flux-coworking-space/review' },
      { title: 'Flux Coworking Space — 696 El-Horya Street listing (CoworkingCafe)', url: 'https://www.coworkingcafe.com/coworking-property/eg/alexandria-governorate/alexandria/696-el-horya-street/' },
      { title: 'Top co-working spaces in Alexandria', url: 'https://www.arageek.com/en/top-co-working-spaces-in-egypt-alexandria' },
    ],
  },
  {
    id: 'kato-specialty-coffee-roushdy',
    type: 'cafe',
    name: { en: 'Kato Specialty Coffee', ar: 'كاتو سبيشالتي كوفي (Kato)' },
    summary: {
      en: 'Kato Specialty Coffee is a newer specialty coffee shop in Roushdy, on Syria Street at the tram crossing, recommended to us for laptop work.',
      ar: 'كاتو سبيشالتي كوفي كافيه قهوة مختصة جديد نسبياً في رشدي، في شارع سوريا عند تقاطع الترام، واترشّح لنا للشغل على اللابتوب.',
    },
    about: {
      en: 'Kato is a specialty coffee shop in Roushdy, one of the newer additions to Alexandria\'s café scene. Its Instagram places it on Syria Street at the tram intersection, a short walk from Kafr Abdo and close to Smouha — central for most of the city. It was recommended to us as a spot where people work from their laptops. We have not yet confirmed Wi-Fi speed, power sockets or how the café feels about long laptop sessions at busy times, so follow our café etiquette tips and order regularly.',
      ar: 'كاتو كافيه قهوة مختصة في رشدي، من الإضافات الجديدة لكافيهات إسكندرية. الإنستجرام بتاعهم بيقول إنه في شارع سوريا عند تقاطع الترام، مشوار مشي قصير من كفر عبده وقريب من سموحة — في النص لأغلب البلد. اترشّح لنا كمكان الناس بتشتغل فيه على اللابتوب. لسه مأكدناش سرعة الواي فاي ولا الفيش ولا رأي الكافيه في القعدات الطويلة وقت الزحمة، فامشي على نصايح أصول الكافيهات واطلب كل شوية.',
    },
    locations: [
      {
        label: { en: 'Roushdy', ar: 'رشدي' },
        area: 'roushdy',
        address: { en: 'Syria Street at the tram intersection, Roushdy, Alexandria', ar: 'شارع سوريا عند تقاطع الترام، رشدي، الإسكندرية' },
        mapsQuery: 'Kato Specialty Coffee Syria Street Roushdy Alexandria',
        note: { en: 'An ordering page gives the address as Syria St, near El Deeb Mall.', ar: 'صفحة طلبات بتكتب العنوان شارع سوريا جنب مول الديب.' },
      },
    ],
    offers: [],
    website: { url: 'https://www.instagram.com/kato.egy/', label: 'Instagram @kato.egy' },
    verify: {
      en: ['Opening hours — an unofficial ordering page lists Sat–Thu 8:00–1:00 and Fri 10:00–1:00', 'Wi-Fi quality and power sockets', 'Whether laptops are welcome at peak times'],
      ar: ['المواعيد — صفحة طلبات غير رسمية بتقول السبت–الخميس ٨ الصبح–١ بالليل والجمعة ١٠ الصبح–١ بالليل', 'جودة الواي فاي والفيش', 'هل اللابتوب مرحّب بيه وقت الزحمة'],
    },
    lastChecked: '2026-12-06',
    sources: [
      { title: 'Kato Specialty Coffee — Instagram (@kato.egy)', url: 'https://www.instagram.com/kato.egy/' },
      { title: 'Not Your Usual Order: Alexandria\'s New Coffee Spots to Try', url: 'https://scoopempire.com/not-your-usual-order-alexandrias-new-coffee-spots-to-try/' },
      { title: 'KATO Specialty Coffee — ordering page', url: 'https://kato-coffee-omby.whacka.app/' },
    ],
  },
];

export const placesInArea = (slug: string) => PLACES.filter((p) => p.locations.some((l) => l.area === slug));
