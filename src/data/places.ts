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
      en: 'Regus runs business centers in Alexandria, including Al Mansheia downtown and the Exhibitions Ground — offices, coworking, meeting rooms and virtual offices.',
      ar: 'ريجس بتشغّل بيزنس سنترز في إسكندرية، منها المنشية في وسط البلد وأرض المعارض — مكاتب وكووركينج وأوض اجتماعات ومكاتب افتراضية.',
    },
    about: {
      en: 'Regus is one of the world\'s largest flexible-workspace brands. In Alexandria, its official pages list centers at Al Mansheia in downtown and at the Exhibitions Ground on the Cairo–Alexandria Desert Road, offering private offices, coworking memberships, meeting rooms and virtual offices. It is a safe choice for companies that want a recognizable international operator, standard contracts and access to centers in other cities.',
      ar: 'ريجس من أكبر براندات أماكن الشغل المرنة في العالم. في إسكندرية، صفحاتهم الرسمية بتذكر سنترات في المنشية في وسط البلد وفي أرض المعارض على الطريق الصحراوي، فيها مكاتب خاصة واشتراكات كووركينج وأوض اجتماعات ومكاتب افتراضية. اختيار مضمون للشركات اللي عايزة مشغّل عالمي معروف وعقود موحّدة ودخول سنترات في مدن تانية.',
    },
    locations: [
      {
        label: { en: 'Al Mansheia (Downtown)', ar: 'المنشية (وسط البلد)' },
        area: 'raml-station',
        address: { en: 'Mansour Office Building, 12 Salah Salem Street, 2nd & 3rd floors, Downtown, Alexandria', ar: 'مبنى منصور الإداري، ١٢ شارع صلاح سالم، الدور التاني والتالت، وسط البلد، الإسكندرية' },
        mapsQuery: 'Regus Al Mansheia 12 Salah Salem Street Alexandria',
      },
      {
        label: { en: 'Exhibitions Ground', ar: 'أرض المعارض' },
        area: null,
        address: { en: 'Alexandria International Exhibition Centre, Cairo–Alexandria Desert Road, Alexandria', ar: 'مركز الإسكندرية الدولي للمعارض، الطريق الصحراوي، الإسكندرية' },
        mapsQuery: 'Regus Exhibitions Ground Cairo Alexandria Desert Road',
      },
    ],
    offers: ['hot_desk', 'private_office', 'meeting_rooms', 'virtual_office'],
    website: { url: 'https://www.regus.com/en/eg/al-iskandariyah/alexandria', label: 'regus.com' },
    verify: {
      en: ['Regus says it has spaces in Smouha too, but we could not confirm a Smouha address', 'A Kamarayet Roushdy center is listed as "opening soon" — status unconfirmed'],
      ar: ['ريجس بتقول إن عندها أماكن في سموحة، بس مقدرناش نأكد عنوان في سموحة', 'سنتر في كمارية رشدي متسجل "قريباً" — حالته مش مؤكدة'],
    },
    lastChecked: '2026-12-06',
    sources: [
      { title: 'Welcome to Regus Alexandria (official)', url: 'https://www.regus.com/en/eg/al-iskandariyah/alexandria' },
      { title: 'Regus — coworking in Alexandria (official)', url: 'https://www.regus.com/en/eg/al-iskandariyah/alexandria/coworking' },
    ],
  },
  {
    id: 'spaces-alexandria',
    type: 'coworking',
    name: { en: 'Spaces Alexandria', ar: 'سبيسز إسكندرية (Spaces)' },
    summary: {
      en: 'Spaces offers coworking, dedicated desks, private offices, meeting rooms and virtual offices in Alexandria, with a downtown center at Al Mansheia.',
      ar: 'سبيسز بتقدّم كووركينج وديسكات ثابتة ومكاتب خاصة وأوض اجتماعات ومكاتب افتراضية في إسكندرية، ومعاها سنتر في المنشية في وسط البلد.',
    },
    about: {
      en: 'Spaces is the creative, community-focused coworking brand of the same international group as Regus. In Alexandria it offers hourly and day desks, dedicated desks, private offices, meeting rooms and virtual office plans. Its official pages describe locations in the Smouha and El Raml Station areas, and list a center at Al Mansheia. Office and dedicated-desk plans include a business address.',
      ar: 'سبيسز هو براند الكووركينج الإبداعي اللي مركّز على المجتمع، وتابع لنفس المجموعة العالمية بتاعة ريجس. في إسكندرية بيقدّم ديسكات بالساعة واليوم، وديسكات ثابتة، ومكاتب خاصة، وأوض اجتماعات، وباقات مكتب افتراضي. صفحاتهم الرسمية بتوصف أماكن في سموحة ومحطة الرمل، وبتذكر سنتر في المنشية. باقات المكاتب والديسكات الثابتة فيها عنوان للشغل.',
    },
    locations: [
      {
        label: { en: 'Al Mansheia (Downtown)', ar: 'المنشية (وسط البلد)' },
        area: 'raml-station',
        address: { en: 'Al Mansheia, Downtown Alexandria', ar: 'المنشية، وسط البلد، الإسكندرية' },
        mapsQuery: 'Spaces Al Mansheia Alexandria',
      },
    ],
    offers: ['hot_desk', 'day_pass', 'private_office', 'meeting_rooms', 'virtual_office', 'members_24_7'],
    website: { url: 'https://www.spacesworks.com/en/eg/alexandria', label: 'spacesworks.com' },
    verify: {
      en: ['Street addresses of the Smouha and El Raml Station locations', 'Which centers are shared with Regus'],
      ar: ['عناوين أماكن سموحة ومحطة الرمل بالظبط', 'أنهي سنترات مشتركة مع ريجس'],
    },
    lastChecked: '2026-12-06',
    sources: [
      { title: 'Spaces in Alexandria (official)', url: 'https://www.spacesworks.com/en/eg/alexandria' },
      { title: 'Spaces — Al Mansheia (official)', url: 'https://www.spacesworks.com/en/eg/8675' },
      { title: 'Spaces — coworking in Alexandria (official)', url: 'https://www.spacesworks.com/en/eg/al-iskandariyah/alexandria/coworking' },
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
];

export const placesInArea = (slug: string) => PLACES.filter((p) => p.locations.some((l) => l.area === slug));
