// Places published on the site. RULE: only places the site owner has approved go here.
// Every detail must come from a listed source; anything unconfirmed goes in `verify`.

export type Offer =
  | 'hot_desk' | 'day_pass' | 'private_office' | 'meeting_rooms' | 'training_room'
  | 'virtual_office' | 'event_space' | 'members_24_7' | 'open_late' | 'open_24h' | 'dedicated_desk';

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
  open_24h: { en: 'Some branches open 24 hours', ar: 'فروع فاتحة ٢٤ ساعة' },
  dedicated_desk: { en: 'Dedicated desks', ar: 'ديسكات ثابتة' },
};

export interface PlaceLocation {
  label: { en: string; ar: string };
  area: string | null; // slug from data/areas.ts, or null if outside our neighborhood list
  address: { en: string; ar: string };
  mapsQuery: string;
  hours?: { en: string; ar: string };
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
  /** true when this place is run by the same team as this website — always disclosed on the page */
  affiliated?: boolean;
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
    id: 'the-circle-alexandria',
    type: 'coworking',
    affiliated: true,
    name: { en: 'The Circle', ar: 'ذا سيركل (The Circle)' },
    summary: {
      en: 'The Circle is a coworking space with branches in Roushdy and Kafr Abdo, Alexandria — coworking, dedicated desks, private offices, meeting rooms and 24/7 member access.',
      ar: 'ذا سيركل مكان كووركينج ليه فروع في رشدي وكفر عبده في إسكندرية — كووركينج وديسكات ثابتة ومكاتب خاصة وأوض اجتماعات ودخول ٢٤ ساعة للأعضاء.',
    },
    about: {
      en: 'The Circle runs two coworking spaces in central Alexandria: its headquarters on Syria Street in Roushdy, and a branch in an early-1900s villa in leafy Kafr Abdo. Both offer coworking, dedicated desks, private offices and meeting rooms, plus virtual office services, and monthly members get 24/7 access. Its website lists private offices from EGP 15,000 a month and dedicated desks from EGP 2,000 a month, and says a third branch is planned for early 2027. Its site also shows customer ratings of 4.9 for Roushdy (80 reviews) and 5.0 for Kafr Abdo (56 reviews).',
      ar: 'ذا سيركل بيشغّل مكانين كووركينج في نص إسكندرية: المقر الرئيسي في شارع سوريا في رشدي، وفرع في فيلا من أوائل القرن العشرين في كفر عبده الخضرا. الاتنين فيهم كووركينج وديسكات ثابتة ومكاتب خاصة وأوض اجتماعات، وخدمات مكتب افتراضي، والمشتركين الشهري ليهم دخول ٢٤ ساعة. الموقع بتاعهم بيذكر مكاتب خاصة من ١٥ ألف جنيه في الشهر وديسكات ثابتة من ٢٠٠٠ جنيه في الشهر، وبيقول إن فيه فرع تالت مخطط أوائل ٢٠٢٧. وموقعهم كمان بيعرض تقييمات العملاء ٤٫٩ لفرع رشدي (٨٠ تقييم) و٥٫٠ لفرع كفر عبده (٥٦ تقييم).',
    },
    locations: [
      {
        label: { en: 'Roushdy (headquarters)', ar: 'رشدي (المقر الرئيسي)' },
        area: 'roushdy',
        address: { en: '15 Syria Street, 1st floor, Roushdy, Alexandria', ar: '١٥ شارع سوريا، الدور الأول، رشدي، الإسكندرية' },
        mapsQuery: 'The Circle coworking 15 Syria Street Roushdy Alexandria',
      },
      {
        label: { en: 'Kafr Abdo', ar: 'كفر عبده' },
        area: 'kafr-abdo',
        address: { en: 'Villa 15, Ali Zou El Fekar Street, Kafr Abdo, Alexandria', ar: 'فيلا ١٥، شارع علي ذو الفقار، كفر عبده، الإسكندرية' },
        mapsQuery: 'The Circle coworking Villa 15 Ali Zou El Fekar Street Kafr Abdo Alexandria',
        note: { en: 'In a villa built in the early 1900s, according to The Circle.', ar: 'في فيلا متبنية أوائل القرن العشرين، حسب ذا سيركل.' },
      },
    ],
    offers: ['hot_desk', 'dedicated_desk', 'private_office', 'meeting_rooms', 'virtual_office', 'members_24_7'],
    website: { url: 'https://circleworkspace.com/', label: 'circleworkspace.com' },
    verify: {
      en: ['Current prices — figures are from The Circle\'s own website', 'Opening date of the planned third branch'],
      ar: ['الأسعار الحالية — الأرقام من موقع ذا سيركل نفسه', 'ميعاد افتتاح الفرع التالت المخطط'],
    },
    lastChecked: '2026-12-08',
    sources: [
      { title: 'The Circle — official website', url: 'https://circleworkspace.com/' },
      { title: 'The Circle — locations in Roushdy & Kafr Abdo (official)', url: 'https://circleworkspace.com/locations.html' },
      { title: 'The Circle — Kafr Abdo branch (official)', url: 'https://circleworkspace.com/kafr-abdo-branch.html' },
      { title: 'The Circle — private offices in Alexandria (official)', url: 'https://circleworkspace.com/private-offices-alexandria-egypt.html' },
      { title: 'The Circle — about (official)', url: 'https://circleworkspace.com/about.html' },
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
  {
    id: 'starbucks-alexandria',
    type: 'cafe',
    name: { en: 'Starbucks (Alexandria branches)', ar: 'ستاربكس (فروع إسكندرية)' },
    summary: {
      en: 'Starbucks branches in Alexandria people work from — Green Plaza, San Stephano, Gleem Bay, City Centre and more, some listed as open 24 hours.',
      ar: 'فروع ستاربكس في إسكندرية اللي الناس بتشتغل منها — جرين بلازا وسان ستيفانو وخليج جليم وسيتي سنتر وغيرهم، وفيه فروع مكتوب إنها فاتحة ٢٤ ساعة.',
    },
    about: {
      en: 'Starbucks is operated in Egypt by Alshaya, whose official store locator lists the Alexandria branches below with their hours. For remote workers the big draw is predictability: long opening hours — two branches are listed as open 24 hours — air conditioning, and the same layout everywhere. Branches inside malls (Green Plaza, San Stephano, City Centre) are calmer in the morning and busy in the evening. Recommended to us as a place people work from; Wi-Fi, sockets and laptop policy not yet confirmed.',
      ar: 'ستاربكس في مصر بتشغّله شركة الشايع، وصفحة الفروع الرسمية بتاعتهم بتذكر فروع إسكندرية اللي تحت بمواعيدها. للي بيشتغلوا ريموت أهم ميزة إنه متوقع: مواعيد طويلة — فرعين مكتوب إنهم فاتحين ٢٤ ساعة — وتكييف، ونفس الترتيب في كل حتة. الفروع اللي جوّه المولات (جرين بلازا، سان ستيفانو، سيتي سنتر) أهدى الصبح وزحمة بالليل. اترشّحت لنا كأماكن الناس بتشتغل منها؛ لسه مأكدناش الواي فاي والفيش وسياسة اللابتوب.',
    },
    locations: [
      {
        label: { en: 'Green Plaza Mall (Smouha)', ar: 'جرين بلازا مول (سموحة)' },
        area: 'smouha',
        address: { en: 'Green Plaza Mall, Smouha, Alexandria', ar: 'جرين بلازا مول، سموحة، الإسكندرية' },
        mapsQuery: 'Starbucks Green Plaza Mall Alexandria',
        hours: { en: 'Listed daily 07:30–01:00', ar: 'مكتوب يومياً ٧:٣٠ الصبح–١ بالليل' },
      },
      {
        label: { en: 'San Stephano Mall', ar: 'سان ستيفانو مول' },
        area: 'san-stefano',
        address: { en: 'San Stephano Mall, San Stefano, Alexandria', ar: 'سان ستيفانو مول، سان ستيفانو، الإسكندرية' },
        mapsQuery: 'Starbucks San Stephano Mall Alexandria',
        hours: { en: 'Listed as open 24 hours', ar: 'مكتوب فاتح ٢٤ ساعة' },
      },
      {
        label: { en: 'Gleem Bay', ar: 'خليج جليم' },
        area: 'gleem',
        address: { en: 'Gleem Bay, Alexandria', ar: 'خليج جليم، الإسكندرية' },
        mapsQuery: 'Starbucks Gleem Bay Alexandria',
        hours: { en: 'Listed daily 08:00–22:00', ar: 'مكتوب يومياً ٨ الصبح–١٠ بالليل' },
      },
      {
        label: { en: 'Immortals, Seaside Parking Complex', ar: 'Immortals، مجمع جراج على البحر' },
        area: null,
        address: { en: 'Immortals, Seaside Parking Complex, Alexandria', ar: 'Immortals، مجمع الجراج اللي على البحر، الإسكندرية' },
        mapsQuery: 'Starbucks Immortals Seaside Parking Complex Alexandria',
        hours: { en: 'Listed as open 24 hours', ar: 'مكتوب فاتح ٢٤ ساعة' },
      },
      {
        label: { en: 'Lotus Stars', ar: 'Lotus Stars' },
        area: null,
        address: { en: 'Lotus Stars, Alexandria', ar: 'Lotus Stars، الإسكندرية' },
        mapsQuery: 'Starbucks Lotus Stars Alexandria',
        note: { en: 'Hours differ between listings — check the locator.', ar: 'المواعيد مختلفة بين المصادر — شوف صفحة الفرع.' },
      },
      {
        label: { en: 'City Centre Alexandria', ar: 'سيتي سنتر إسكندرية' },
        area: null,
        address: { en: 'City Centre Alexandria, Cairo–Alexandria Desert Road, Alexandria', ar: 'سيتي سنتر إسكندرية، الطريق الصحراوي، الإسكندرية' },
        mapsQuery: 'Starbucks City Centre Alexandria',
        hours: { en: 'Listed daily 08:00–00:00', ar: 'مكتوب يومياً ٨ الصبح–١٢ بالليل' },
      },
    ],
    offers: ['open_late', 'open_24h'],
    website: { url: 'https://locations.alshaya.com/starbucks/eg/alexandria/green-plaza-mall', label: 'Official store locator' },
    verify: {
      en: ['Hours — taken from the official locator, which can lag behind changes', 'Wi-Fi quality and power sockets at each branch', 'Exact location of the Immortals and Lotus Stars branches'],
      ar: ['المواعيد — من صفحة الفروع الرسمية، وممكن تتأخر في التحديث', 'جودة الواي فاي والفيش في كل فرع', 'مكان فرعي Immortals وLotus Stars بالظبط'],
    },
    lastChecked: '2026-12-06',
    sources: [
      { title: 'Starbucks Green Plaza Mall — official locator', url: 'https://locations.alshaya.com/starbucks/eg/alexandria/green-plaza-mall' },
      { title: 'Starbucks San Stephano Mall — official locator', url: 'https://locations.alshaya.com/starbucks/eg/alexandria/san-stephano-mall' },
      { title: 'Starbucks Gleem Bay — official locator', url: 'https://locations.alshaya.com/starbucks/eg/alexandria/gleem-bay' },
      { title: 'Starbucks Immortals, Seaside Parking Complex — official locator', url: 'https://locations.alshaya.com/starbucks/eg/alexandria/immortals-seaside-parking-complex' },
      { title: 'Starbucks Lotus Stars — official locator', url: 'https://locations.alshaya.com/starbucks/eg/alexandria/lotus-stars' },
      { title: 'Starbucks City Centre Alexandria — official locator', url: 'https://locations.alshaya.com/starbucks/eg/alexandria/city-centre-alexandria' },
    ],
  },
  {
    id: 'ecuador-coffee-alexandria',
    type: 'cafe',
    name: { en: 'Ecuador Coffee (Alexandria branches)', ar: 'إكوادور كوفي (فروع إسكندرية)' },
    summary: {
      en: 'Ecuador Coffee is a homegrown coffee chain with branches across Alexandria — San Stefano Mall, Gleem, downtown and Louran — popular for working sessions.',
      ar: 'إكوادور كوفي سلسلة قهوة محلية ليها فروع في كل إسكندرية — سان ستيفانو مول وجليم ووسط البلد ولوران — ومشهورة لقعدات الشغل.',
    },
    about: {
      en: 'Ecuador Coffee is a local coffee chain with several branches across the city, from downtown to the eastern districts. Having a branch close to most neighborhoods makes it a practical default for a few hours of work near home. Addresses below come from business directories and Egypt\'s tourist-restaurant register. Recommended to us as a place people work from; Wi-Fi, sockets and laptop policy not yet confirmed.',
      ar: 'إكوادور كوفي سلسلة قهوة محلية ليها كذا فرع في البلد، من وسط البلد للمناطق الشرقية. إن فيه فرع قريب من أغلب المناطق بيخليها اختيار عملي لكام ساعة شغل جنب البيت. العناوين اللي تحت من أدلة الأعمال وسجل المطاعم السياحية. اترشّحت لنا كمكان الناس بتشتغل منه؛ لسه مأكدناش الواي فاي والفيش وسياسة اللابتوب.',
    },
    locations: [
      {
        label: { en: 'San Stefano Mall', ar: 'سان ستيفانو مول' },
        area: 'san-stefano',
        address: { en: 'San Stefano Mall, 2nd floor, shop 201A, Alexandria', ar: 'سان ستيفانو مول، الدور التاني، محل 201A، الإسكندرية' },
        mapsQuery: 'Ecuador Coffee San Stefano Mall Alexandria',
      },
      {
        label: { en: 'Gleem', ar: 'جليم' },
        area: 'gleem',
        address: { en: '112 Abdel Salam Aref Street, Gleem, Alexandria', ar: '١١٢ شارع عبد السلام عارف، جليم، الإسكندرية' },
        mapsQuery: 'Ecuador Coffee 112 Abdel Salam Aref Street Alexandria',
      },
      {
        label: { en: 'Downtown (El Horreya Road)', ar: 'وسط البلد (طريق الحرية)' },
        area: 'raml-station',
        address: { en: '88 El Horreya Road, Bab Sharqi, Alexandria', ar: '٨٨ طريق الحرية، باب شرقي، الإسكندرية' },
        mapsQuery: 'Ecuador Coffee El Horreya Road Alexandria',
        note: { en: 'Listed as the Fouad Street branch.', ar: 'متسجل كفرع شارع فؤاد.' },
      },
      {
        label: { en: 'Louran', ar: 'لوران' },
        area: 'louran-miami',
        address: { en: '52 El Eqbal Street, Louran, Alexandria', ar: '٥٢ شارع الإقبال، لوران، الإسكندرية' },
        mapsQuery: 'Ecuador Coffee 52 El Eqbal Street Louran Alexandria',
      },
    ],
    offers: [],
    verify: {
      en: ['Opening hours for each branch', 'That every branch listed is still open — directory listings can be out of date', 'Wi-Fi and power sockets'],
      ar: ['مواعيد كل فرع', 'إن كل الفروع لسه شغالة — أدلة الأعمال ممكن تكون قديمة', 'الواي فاي والفيش'],
    },
    lastChecked: '2026-12-06',
    sources: [
      { title: 'Ecuador Coffee San Stefano Mall — listing', url: 'https://welpstar.com/biz/ecuador-coffee-san-stefano-mall-%D8%A5%D9%83%D9%88%D8%A7%D8%AF%D9%88%D8%B1-%D9%83%D9%88%D9%81%D9%8A-%D8%B3%D8%A7%D9%86-%D8%B3%D8%AA%D9%8A%D9%81%D8%A7%D9%86%D9%88' },
      { title: 'Ecuador Coffee Gleem — listing', url: 'https://businessdirectorylists.com/company/875' },
      { title: 'Ecuador Coffee Fouad St — listing', url: 'https://welpstar.com/biz/ecuador-coffee-fouad-st-%D8%A5%D9%83%D9%88%D8%A7%D8%AF%D9%88%D8%B1-%D9%83%D9%88%D9%81%D9%8A' },
      { title: 'Ecuador Coffee Louran — tourist restaurants register', url: 'https://catr.gov.eg/restaurant/%D8%A5%D9%83%D9%88%D8%A7%D8%AF%D9%88%D8%B1-ecuador-coffee-2/' },
    ],
  },
  {
    id: 'caribou-coffee-city-centre',
    type: 'cafe',
    name: { en: 'Caribou Coffee — City Centre Alexandria', ar: 'كاريبو كوفي — سيتي سنتر إسكندرية' },
    summary: {
      en: 'Caribou Coffee inside City Centre Alexandria on the desert road — a comfortable mall café for work sessions combined with errands.',
      ar: 'كاريبو كوفي جوّه سيتي سنتر إسكندرية على الطريق الصحراوي — كافيه مول مريح لقعدات الشغل مع المشاوير.',
    },
    about: {
      en: 'Caribou Coffee is an international coffee chain with branches in Egypt. The branch we could confirm in Alexandria is inside City Centre Alexandria, at kilometer 6 of the Cairo–Alexandria Desert Road. It suits people who drive and want to combine a work session with shopping. Recommended to us as a place people work from; Wi-Fi, sockets and laptop policy not yet confirmed.',
      ar: 'كاريبو كوفي سلسلة قهوة عالمية ليها فروع في مصر. الفرع اللي قدرنا نأكده في إسكندرية جوّه سيتي سنتر إسكندرية، عند الكيلو ٦ على الطريق الصحراوي. مناسب للي بيسوقوا وعايزين يجمعوا قعدة شغل مع التسوق. اترشّح لنا كمكان الناس بتشتغل منه؛ لسه مأكدناش الواي فاي والفيش وسياسة اللابتوب.',
    },
    locations: [
      {
        label: { en: 'City Centre Alexandria', ar: 'سيتي سنتر إسكندرية' },
        area: null,
        address: { en: 'Inside City Centre Alexandria, km 6 Cairo–Alexandria Desert Road', ar: 'جوّه سيتي سنتر إسكندرية، الكيلو ٦ الطريق الصحراوي' },
        mapsQuery: 'Caribou Coffee City Centre Alexandria',
      },
    ],
    offers: [],
    verify: {
      en: ['Opening hours', 'Other Caribou branches in Alexandria — we could only confirm this one', 'Wi-Fi and power sockets'],
      ar: ['المواعيد', 'فروع كاريبو التانية في إسكندرية — قدرنا نأكد الفرع ده بس', 'الواي فاي والفيش'],
    },
    lastChecked: '2026-12-06',
    sources: [
      { title: 'Caribou Coffee — Yellow Pages Egypt', url: 'https://yellowpages.com.eg/en/profile/caribou-coffee/713000' },
    ],
  },
  {
    id: 'bnb-spot-smouha',
    type: 'cafe',
    name: { en: 'B&B Spot — Smouha', ar: 'بي آند بي سبوت (B&B Spot) — سموحة' },
    summary: {
      en: 'B&B Spot is a café in Smouha known for brunch and a bright, photogenic interior — a relaxed option for morning work sessions.',
      ar: 'بي آند بي سبوت كافيه في سموحة معروف بالبرانش وديكور منوّر وحلو في الصور — اختيار رايق لقعدات شغل الصبح.',
    },
    about: {
      en: 'B&B Spot is an independent café in Smouha. A local travel guide recommends it for brunch and morning meetups and points to its Instagram, @bnb_spot. Being in Smouha puts it close to many of the city\'s coworking spaces and offices. Recommended to us as a place people work from; Wi-Fi, sockets and laptop policy not yet confirmed.',
      ar: 'بي آند بي سبوت كافيه مستقل في سموحة. دليل سياحي محلي بيرشّحه للبرانش ومقابلات الصبح، وبيشاور على الإنستجرام بتاعه @bnb_spot. وجوده في سموحة بيخليه قريب من أماكن كووركينج ومكاتب كتير. اترشّح لنا كمكان الناس بتشتغل منه؛ لسه مأكدناش الواي فاي والفيش وسياسة اللابتوب.',
    },
    locations: [
      {
        label: { en: 'Smouha', ar: 'سموحة' },
        area: 'smouha',
        address: { en: 'Smouha, Alexandria', ar: 'سموحة، الإسكندرية' },
        mapsQuery: 'B&B Spot Smouha Alexandria',
        note: { en: 'Exact street address not confirmed yet.', ar: 'عنوان الشارع بالظبط لسه مش مؤكد.' },
      },
    ],
    offers: [],
    website: { url: 'https://www.facebook.com/p/BB-61575829927675/', label: 'Facebook' },
    verify: {
      en: ['Street address and opening hours', 'Wi-Fi and power sockets'],
      ar: ['عنوان الشارع والمواعيد', 'الواي فاي والفيش'],
    },
    lastChecked: '2026-12-06',
    sources: [
      { title: 'Smouha, Alexandria — travel guide mentioning B&B Spot', url: 'https://airial.travel/attractions/egypt/smouha-alexandria-q0TYaTFV' },
      { title: 'B&B — Facebook page', url: 'https://www.facebook.com/p/BB-61575829927675/' },
    ],
  },
  {
    id: 'tbs-the-bakery-shop-alexandria',
    type: 'cafe',
    name: { en: 'TBS — The Bakery Shop (Alexandria branches)', ar: 'تي بي إس (TBS) — فروع إسكندرية' },
    summary: {
      en: 'TBS (The Bakery Shop) is an Egyptian bakery-café chain with Alexandria branches in Sidi Gaber and downtown Attarin — good coffee and food for a work break.',
      ar: 'تي بي إس (The Bakery Shop) سلسلة مخبز وكافيه مصرية ليها فروع في إسكندرية في سيدي جابر والعطارين في وسط البلد — قهوة وأكل حلوين لبريك الشغل.',
    },
    about: {
      en: 'TBS is a homegrown Egyptian bakery and café brand, started in Cairo in 2008 and now with dozens of stores. In Alexandria, listings place branches in Sidi Gaber — handy if you are arriving by train — and on Fouad Street in downtown Attarin. Fresh bread and pastries make it a good stop for a longer work session. Recommended to us as a place people work from; Wi-Fi, sockets and laptop policy not yet confirmed.',
      ar: 'تي بي إس براند مخبز وكافيه مصري، بدأ في القاهرة سنة ٢٠٠٨ ودلوقتي عنده عشرات الفروع. في إسكندرية، الإعلانات بتذكر فروع في سيدي جابر — مفيد لو جاي بالقطر — وفي شارع فؤاد في العطارين في وسط البلد. العيش والمخبوزات الطازة بيخلوه محطة حلوة لقعدة شغل أطول. اترشّح لنا كمكان الناس بتشتغل منه؛ لسه مأكدناش الواي فاي والفيش وسياسة اللابتوب.',
    },
    locations: [
      {
        label: { en: 'Sidi Gaber', ar: 'سيدي جابر' },
        area: 'sidi-gaber',
        address: { en: '28 Mohammed Darwish El-Deeb Street, Sidi Gaber, Alexandria', ar: '٢٨ شارع محمد درويش الديب، سيدي جابر، الإسكندرية' },
        mapsQuery: 'TBS The Bakery Shop Sidi Gaber Alexandria',
      },
      {
        label: { en: 'Attarin (Downtown)', ar: 'العطارين (وسط البلد)' },
        area: 'raml-station',
        address: { en: '52 Fouad Street (L Passage), Attarin, Alexandria', ar: '٥٢ شارع فؤاد (L Passage)، العطارين، الإسكندرية' },
        mapsQuery: 'TBS The Bakery Shop Fouad Street Alexandria',
      },
    ],
    offers: [],
    website: { url: 'https://tbsfresh.com', label: 'tbsfresh.com' },
    verify: {
      en: ['Opening hours for each branch', 'Seating space for laptops — some bakery branches are small', 'Wi-Fi and power sockets'],
      ar: ['مواعيد كل فرع', 'مكان القعاد للابتوب — بعض فروع المخبز صغيرة', 'الواي فاي والفيش'],
    },
    lastChecked: '2026-12-06',
    sources: [
      { title: 'TBS — official website', url: 'https://tbsfresh.com' },
      { title: 'TBS The Bakery Shop, Sidi Gaber — Wanderlog', url: 'https://wanderlog.com/place/details/1451242/tbs-the-bakery-shop' },
      { title: 'Foursquare list including TBS Fouad Street', url: 'https://lv.foursquare.com/shubailyn/list/egypt' },
      { title: 'The Bakery Shop (TBS) — Endeavor Egypt', url: 'https://egypt.endeavor.org/?p=399280' },
    ],
  },
];

export const placesInArea = (slug: string) => PLACES.filter((p) => p.locations.some((l) => l.area === slug));
