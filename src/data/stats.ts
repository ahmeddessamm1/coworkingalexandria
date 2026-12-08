// "Alexandria in numbers": one citable figure per entry, with its date and source.
// Only add figures from a named source; put caveats in `note`. Keep `asOf` as the date the figure refers to.
export interface Stat {
  id: string;
  group: 'work' | 'money' | 'city' | 'study';
  value: string;
  asOf: string;
  en: { label: string; note?: string };
  ar: { label: string; note?: string; value?: string };
  source: { title: string; publisher: string; url: string };
}

export const STAT_GROUPS = {
  work: { en: 'Workspaces and freelancing', ar: 'أماكن الشغل والفريلانس' },
  money: { en: 'Money, tax and pay', ar: 'الفلوس والضرايب والأجور' },
  city: { en: 'Getting around and living', ar: 'المواصلات والمعيشة' },
  study: { en: 'Students', ar: 'الطلبة' },
} as const;

export const STATS: Stat[] = [
  { id: 'coworking-spaces-count', group: 'work', value: '116', asOf: 'April 2026',
    en: { label: 'Coworking spaces listed in Alexandria, against 272 in Cairo and 164 in Giza', note: 'A count from a business-listing dataset, not an official census.' },
    ar: { label: 'عدد أماكن الكووركينج المسجلة في إسكندرية، قصاد 272 في القاهرة و164 في الجيزة', note: 'رقم من قاعدة بيانات لقوائم الأعمال، مش تعداد رسمي.' },
    source: { title: 'List of coworking spaces in Egypt', publisher: 'Rentech Digital', url: 'https://rentechdigital.com/smartscraper/business-report-details/list-of-coworking-spaces-in-egypt' } },
  { id: 'iwg-egypt-centres', group: 'work', value: '31', asOf: 'November 2025',
    en: { label: 'IWG (Regus, Spaces) flexible workspace centres in Egypt, with 30 more planned for 2026' },
    ar: { label: 'عدد مراكز IWG (ريجس وسبيسز) للمساحات المرنة في مصر، ومعاهم 30 مركز جديد مخطط في 2026' },
    source: { title: 'IWG accelerates Egypt expansion plans: 30 new flexible workspace centres in 2026', publisher: 'Daily News Egypt', url: 'https://www.dailynewsegypt.com/2025/11/09/iwg-accelerates-egypt-expansion-plans-30-new-flexible-workspace-centres-in-2026/' } },
  { id: 'iwg-2030-target', group: 'work', value: '150', asOf: 'June 2026',
    en: { label: 'Flexible workspaces IWG targets in Egypt by 2030' },
    ar: { label: 'عدد المساحات المرنة اللي IWG مستهدفاها في مصر بحلول 2030' },
    source: { title: 'IWG bets big on Egypt, targets 150 flexible workspaces by 2030', publisher: 'Allwork.Space', url: 'https://allwork.space/2026/06/iwg-bets-big-on-egypt-targets-150-flexible-workspaces-by-2030/' } },
  { id: 'digital-freelancers', group: 'work', value: '≈850,000', asOf: '2026',
    en: { label: 'Digital freelancers in Egypt, according to ITIDA' },
    ar: { label: 'عدد الفريلانسرز الرقميين في مصر حسب إيتيدا', value: 'حوالي 850,000' },
    source: { title: 'Egypt puts freelancers at core of offshoring push', publisher: 'Zawya (ITIDA)', url: 'https://www.zawya.com/en/press-release/events-conferences/egypt-puts-freelancers-at-core-of-offshoring-push-330353' } },
  { id: 'digital-exports', group: 'work', value: '$5.2 billion', asOf: '2025',
    en: { label: 'Egypt’s digital exports in 2025, with a $6 billion target for 2026' },
    ar: { label: 'صادرات مصر الرقمية في 2025، والمستهدف 6 مليار دولار في 2026', value: '5.2 مليار دولار' },
    source: { title: 'Egypt puts freelancers at core of offshoring push', publisher: 'Zawya (ITIDA)', url: 'https://www.zawya.com/en/press-release/events-conferences/egypt-puts-freelancers-at-core-of-offshoring-push-330353' } },
  { id: 'min-wage-2027', group: 'money', value: 'EGP 8,500', asOf: '1 January 2027',
    en: { label: 'Private-sector minimum wage per month, up from EGP 7,000' },
    ar: { label: 'الحد الأدنى لأجور القطاع الخاص في الشهر، بدل 7,000 جنيه', value: '8,500 جنيه' },
    source: { title: 'Egypt sets private-sector minimum wage at EGP 8,500 starting 2027', publisher: 'Egyptian Streets', url: 'https://egyptianstreets.com/2026/11/16/egypt-sets-private-sector-minimum-wage-at-egp-8500-starting-2027/' } },
  { id: 'simplified-tax-rates', group: 'money', value: '0.4%–1.5%', asOf: 'Since 1 March 2025',
    en: { label: 'Income tax on turnover under the simplified regime for businesses and freelancers with turnover up to EGP 20 million (Law 6/2025)' },
    ar: { label: 'ضريبة الدخل على رقم الأعمال في النظام المبسط للمشروعات والفريلانسرز اللي رقم أعمالهم لحد 20 مليون جنيه (قانون 6 لسنة 2025)' },
    source: { title: 'Egypt introduces tax incentives and benefits for small enterprises', publisher: 'EY', url: 'https://www.ey.com/en_gl/technical/tax-alerts/egypt-introduces-tax-incentives-and-benefits-for-small-enterprises' } },
  { id: 'instapay-fee', group: 'money', value: '0.1%', asOf: 'Since 1 April 2025',
    en: { label: 'InstaPay fee per transfer, minimum EGP 0.50 and maximum EGP 20' },
    ar: { label: 'رسوم إنستاباي على التحويل، أقل حاجة 50 قرش وأقصى حاجة 20 جنيه' },
    source: { title: 'InstaPay now charging transfer fees', publisher: 'Egyptian Streets', url: 'https://egyptianstreets.com/2025/04/03/instapay-now-charging-transfer-fees' } },
  { id: 'instapay-volume', group: 'money', value: '2.4 billion', asOf: 'January–September 2026',
    en: { label: 'Transactions on the Instant Payment Network and InstaPay, worth about EGP 7 trillion' },
    ar: { label: 'عدد المعاملات على شبكة المدفوعات اللحظية وإنستاباي، بقيمة حوالي 7 تريليون جنيه', value: '2.4 مليار' },
    source: { title: 'Egypt instant payment transactions exceed EGP 7 tln through September 2026: CBE', publisher: 'Ahram Online', url: 'https://english.ahram.org.eg/News/581997.aspx' } },
  { id: 'urban-inflation', group: 'money', value: '12.7%', asOf: 'October 2026',
    en: { label: 'Annual urban consumer price inflation (core inflation 13.1%)' },
    ar: { label: 'التضخم السنوي في المدن (والتضخم الأساسي 13.1%)' },
    source: { title: 'Egypt inflation rate (CAPMAS data)', publisher: 'Trading Economics', url: 'https://tradingeconomics.com/egypt/inflation-cpi/news/598833' } },
  { id: 'home-internet-base', group: 'city', value: '100 GB for EGP 150', asOf: 'From November 2026',
    en: { label: 'Basic fixed home-internet package after the base quota was doubled' },
    ar: { label: 'باقة النت الأرضي الأساسية بعد ما الحد الأدنى اتضاعف', value: '100 جيجا بـ150 جنيه' },
    source: { title: 'Prices for fixed-line internet packages in Egypt following the doubling of the base package', publisher: 'Egypt Independent', url: 'https://www.egyptindependent.com/prices-for-fixed-line-internet-packages-in-egypt-following-the-doubling-of-the-base-package/' } },
  { id: 'median-rent', group: 'city', value: 'EGP 7,000', asOf: 'Q3 2026',
    en: { label: 'Median residential rent per month in Alexandria (EGP 67 per square metre)' },
    ar: { label: 'متوسط (وسيط) إيجار السكن الشهري في إسكندرية (67 جنيه للمتر المربع)', value: '7,000 جنيه' },
    source: { title: 'Residential rent index, Q3 2026', publisher: 'Marsad Omran (Built Environment Observatory)', url: 'https://marsadomran.info/en/2026/11/4473/' } },
  { id: 'raml-tram', group: 'city', value: '13.2 km', asOf: 'Closed since 1 April 2026',
    en: { label: 'Length of the rebuilt Raml tram, with 24 stations and trams every 3 minutes planned', note: 'Reopening estimates range from 2027 to July 2028.' },
    ar: { label: 'طول ترام الرمل بعد التطوير، بـ24 محطة وترام كل 3 دقايق حسب الخطة', note: 'تقديرات الرجوع من 2027 ليوليو 2028.', value: '13.2 كيلو' },
    source: { title: 'et guide: Know about Alexandria Raml Tram Development Project', publisher: 'Egypt Today', url: 'https://www.egypttoday.com/Article/1/147431/et-guide-Know-about-Alexandria-Raml-Tram-Development-Project' } },
  { id: 'abu-qir-metro', group: 'city', value: 'April 2027', asOf: 'Announced October 2026',
    en: { label: 'Expected start of service on the Abu Qir metro, 21.7 km from Misr Station to Abu Qir with 20 stations', note: 'Earlier targets slipped.' },
    ar: { label: 'الميعاد المتوقع لتشغيل مترو أبو قير، 21.7 كيلو من محطة مصر لأبو قير بـ20 محطة', note: 'المواعيد اللي قبل كده اتأجلت.', value: 'أبريل 2027' },
    source: { title: 'Alexandria Metro to enter service in April 2027: Transport minister', publisher: 'Ahram Online', url: 'https://english.ahram.org.eg/News/580570.aspx' } },
  { id: 'thanaweya-2026', group: 'study', value: '921,709', asOf: '2026 exams',
    en: { label: 'Students who sat the 2026 Thanaweya Amma exams, with a 75.1% pass rate' },
    ar: { label: 'عدد الطلبة اللي امتحنوا ثانوية عامة 2026، ونسبة النجاح 75.1%' },
    source: { title: 'Egypt releases Thanaweya Amma results with 75.1% pass rate', publisher: 'Egypt Today', url: 'https://www.egypttoday.com/Article/1/148590/Egypt-releases-Thanaweya-Amma-results-with-75-1-pass-rate' } },
  { id: 'baccalaureate-uptake', group: 'study', value: '99%', asOf: '2026–27 school year',
    en: { label: 'Students who opted into the new Egyptian Baccalaureate instead of Thanaweya Amma (about 832,000)' },
    ar: { label: 'نسبة الطلبة اللي اختاروا البكالوريا المصرية بدل الثانوية العامة (حوالي 832 ألف)' },
    source: { title: '99% of students opted into Egypt’s new Baccalaureate system', publisher: 'Enterprise', url: 'https://enterpriseam.com/egypt/blackboards/99-of-students-opted-into-egypts-new-baccalaureate-system/' } },
];
