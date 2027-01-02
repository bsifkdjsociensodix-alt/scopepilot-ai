/**
 * International registry: countries, languages and localized copy.
 *
 * One entry per supported country locale. The `code` is the URL segment
 * (`/us/`, `/uk/`, `/de/`...). Adding a country means adding one entry here;
 * the locale page, hreflang cluster, sitemap and selector pick it up
 * automatically. No page is generated from IP or geolocation.
 *
 * Localized copy is written per language with `{country}`, `{currency}` and
 * `{tax}` placeholders filled from the country entry, so income tax wording,
 * currency and conventions stay correct without duplicating whole pages.
 */

export type Dir = "ltr" | "rtl";

export type Language = {
  code: string;
  name: string;
  nativeName: string;
  dir: Dir;
};

export const LANGUAGES: Language[] = [
  { code: "en", name: "English", nativeName: "English", dir: "ltr" },
  { code: "es", name: "Spanish", nativeName: "Español", dir: "ltr" },
  { code: "de", name: "German", nativeName: "Deutsch", dir: "ltr" },
  { code: "fr", name: "French", nativeName: "Français", dir: "ltr" },
  { code: "pt", name: "Portuguese", nativeName: "Português / Brasileiro", dir: "ltr" },
  { code: "ar", name: "Arabic", nativeName: "العربية", dir: "rtl" },
  { code: "hi", name: "Hindi", nativeName: "हिन्दी", dir: "ltr" },
  { code: "ur", name: "Urdu", nativeName: "اردو", dir: "rtl" },
  { code: "ja", name: "Japanese", nativeName: "日本語", dir: "ltr" },
  { code: "ko", name: "Korean", nativeName: "한국어", dir: "ltr" },
  { code: "id", name: "Indonesian", nativeName: "Bahasa Indonesia", dir: "ltr" },
  { code: "it", name: "Italian", nativeName: "Italiano", dir: "ltr" },
  { code: "nl", name: "Dutch", nativeName: "Nederlands", dir: "ltr" },
];

export function getLanguage(code: string): Language | undefined {
  return LANGUAGES.find((l) => l.code === code);
}

export type CountryLocale = {
  /** URL segment, e.g. "us", "uk", "de". `uk` is the path; the locale is en-GB. */
  code: string;
  iso: string;
  name: string;
  localName: string;
  language: string;
  locale: string;
  ogLocale: string;
  dir: Dir;
  currencyCode: string;
  currencyLabel: string;
  taxLabel: string;
  conventions: string;
  localNote: string;
  /** Existing deep country guide at /countries/{slug}, when one exists. */
  guideSlug?: string;
  templateSlugs: string[];
};

const T = ["website-design-proposal", "video-editing-proposal", "seo-services-proposal"] as const;

export const COUNTRY_LOCALES: CountryLocale[] = [
  {
    code: "us", iso: "US", name: "United States", localName: "United States", language: "en",
    locale: "en-US", ogLocale: "en_US", dir: "ltr", currencyCode: "USD", currencyLabel: "US dollar (USD)",
    taxLabel: "sales tax",
    conventions: "US spelling (organize, check). Dates MM/DD/YYYY in text; write the month name in deadlines.",
    localNote:
      "US buyers often compare written proposals side by side and forward them to a second approver. Put a one-paragraph summary, the total and the timeline on the first screen, quote in USD, and say who pays transfer or card fees.",
    guideSlug: "united-states", templateSlugs: [...T],
  },
  {
    code: "uk", iso: "GB", name: "United Kingdom", localName: "United Kingdom", language: "en",
    locale: "en-GB", ogLocale: "en_GB", dir: "ltr", currencyCode: "GBP", currencyLabel: "Pound sterling (GBP)",
    taxLabel: "VAT",
    conventions: "UK spelling (organisation, programme for a schedule). Dates day-first (DD/MM/YYYY).",
    localNote:
      "UK clients usually expect VAT shown as its own line, a named approver and a clear statement of file ownership and handover. Quote in GBP and write dates day-first.",
    guideSlug: "united-kingdom", templateSlugs: [...T],
  },
  {
    code: "ca", iso: "CA", name: "Canada", localName: "Canada", language: "en",
    locale: "en-CA", ogLocale: "en_CA", dir: "ltr", currencyCode: "CAD", currencyLabel: "Canadian dollar (CAD)",
    taxLabel: "GST/HST",
    conventions: "Canadian spelling (organize, centre). Name the time zone when deadlines cross coasts; French wording in Québec.",
    localNote:
      "Canadian proposals commonly quote in CAD with GST/HST treatment stated. When teams span Eastern to Pacific time, name the time zone next to every deadline.",
    guideSlug: "canada", templateSlugs: [...T],
  },
  {
    code: "au", iso: "AU", name: "Australia", localName: "Australia", language: "en",
    locale: "en-AU", ogLocale: "en_AU", dir: "ltr", currencyCode: "AUD", currencyLabel: "Australian dollar (AUD)",
    taxLabel: "GST",
    conventions: "Australian spelling (organise). Dates day-first (DD/MM/YYYY).",
    localNote:
      "Australian clients expect AUD pricing with GST treatment stated and a feedback window in business days. If the approver is overseas, confirm the time zone before promising dates.",
    guideSlug: "australia", templateSlugs: [...T],
  },
  {
    code: "de", iso: "DE", name: "Germany", localName: "Deutschland", language: "de",
    locale: "de-DE", ogLocale: "de_DE", dir: "ltr", currencyCode: "EUR", currencyLabel: "Euro (EUR)",
    taxLabel: "Umsatzsteuer (USt.)",
    conventions: "Datumsformat TT.MM.JJJJ. Beträge mit Komma als Dezimaltrenner, z. B. 1.250,00 €.",
    localNote:
      "Deutsche Kunden erwarten oft ein klar gegliedertes Angebot mit Positionen und Mengen, einem Nettopreis zuzüglich Umsatzsteuer und einem Zahlungsziel in Tagen. Schreiben Sie die Anzahl der Korrekturrunden dazu.",
    templateSlugs: ["website-design-proposal", "branding-proposal", "seo-services-proposal"],
  },
  {
    code: "fr", iso: "FR", name: "France", localName: "France", language: "fr",
    locale: "fr-FR", ogLocale: "fr_FR", dir: "ltr", currencyCode: "EUR", currencyLabel: "Euro (EUR)",
    taxLabel: "TVA",
    conventions: "Dates au format JJ/MM/AAAA. Montants avec une virgule décimale, par exemple 1 250,00 €.",
    localNote:
      "Les clients français attendent souvent un devis détaillé par poste, avec la TVA affichée séparément, des délais en jours ouvrés et le nom de la personne qui valide le travail.",
    templateSlugs: ["website-design-proposal", "graphic-design-proposal", "seo-services-proposal"],
  },
  {
    code: "it", iso: "IT", name: "Italy", localName: "Italia", language: "it",
    locale: "it-IT", ogLocale: "it_IT", dir: "ltr", currencyCode: "EUR", currencyLabel: "Euro (EUR)",
    taxLabel: "IVA",
    conventions: "Date nel formato GG/MM/AAAA. Importi con la virgola decimale, ad esempio 1.250,00 €.",
    localNote:
      "I clienti italiani apprezzano un'offerta suddivisa per voci, con l'IVA indicata separatamente, termini di pagamento chiari e il numero di revisioni incluse per ogni risultato.",
    templateSlugs: ["website-design-proposal", "branding-proposal", "video-editing-proposal"],
  },
  {
    code: "es", iso: "ES", name: "Spain", localName: "España", language: "es",
    locale: "es-ES", ogLocale: "es_ES", dir: "ltr", currencyCode: "EUR", currencyLabel: "Euro (EUR)",
    taxLabel: "IVA",
    conventions: "Fechas con formato DD/MM/AAAA. Importes con coma decimal, por ejemplo 1.250,00 €.",
    localNote:
      "Los clientes españoles suelen pedir una propuesta por partidas, con el IVA separado, plazos en días laborables y cuántas rondas de revisión incluye cada entregable.",
    templateSlugs: ["website-design-proposal", "social-media-management-proposal", "seo-services-proposal"],
  },
  {
    code: "nl", iso: "NL", name: "Netherlands", localName: "Nederland", language: "nl",
    locale: "nl-NL", ogLocale: "nl_NL", dir: "ltr", currencyCode: "EUR", currencyLabel: "Euro (EUR)",
    taxLabel: "btw",
    conventions: "Datumsnotatie DD-MM-JJJJ. Bedragen met een komma als decimaalteken, bijvoorbeeld € 1.250,00.",
    localNote:
      "Nederlandse klanten verwachten vaak een gespecificeerde offerte met btw apart vermeld, betalingstermijnen in dagen en een benoemde goedkeurder. Reken in euro's en tel de revisierondes mee.",
    templateSlugs: ["website-design-proposal", "wordpress-development-proposal", "seo-services-proposal"],
  },
  {
    code: "se", iso: "SE", name: "Sweden", localName: "Sverige", language: "en",
    locale: "en-SE", ogLocale: "en_SE", dir: "ltr", currencyCode: "SEK", currencyLabel: "Swedish krona (SEK)",
    taxLabel: "VAT (moms)",
    conventions: "Dates ÅÅÅÅ-MM-DD. English is widely used in Swedish business; keep Swedish names and invoice terms in Swedish.",
    localNote:
      "Swedish clients commonly expect SEK pricing with VAT (moms) shown separately and deadlines counted in working days. Name the approver and the feedback window before the timeline starts.",
    templateSlugs: [...T],
  },
  {
    code: "no", iso: "NO", name: "Norway", localName: "Norge", language: "en",
    locale: "en-NO", ogLocale: "en_NO", dir: "ltr", currencyCode: "NOK", currencyLabel: "Norwegian krone (NOK)",
    taxLabel: "VAT (moms)",
    conventions: "Dates DD.MM.YYYY. Account for public holidays (helligdager, ferie) in review windows.",
    localNote:
      "Norwegian clients expect NOK pricing with VAT (moms) as its own line. Larger buyers often need the approver named and the holiday calendar checked before dates are promised.",
    templateSlugs: ["website-design-proposal", "video-editing-proposal", "branding-proposal"],
  },
  {
    code: "ch", iso: "CH", name: "Switzerland", localName: "Schweiz", language: "de",
    locale: "de-CH", ogLocale: "de_CH", dir: "ltr", currencyCode: "CHF", currencyLabel: "Schweizer Franken (CHF)",
    taxLabel: "Mehrwertsteuer (MwSt.)",
    conventions: "Datumsformat TT.MM.JJJJ. Bestätigen Sie die Sprache der Unterlagen — Deutsch, Französisch oder Italienisch.",
    localNote:
      "Schweizer Kunden erwarten Preise in CHF, die Mehrwertsteuer separat ausgewiesen und klare Zahlungsbedingungen. Bestätigen Sie Sprache und Feiertage, bevor Sie Termine zusagen.",
    templateSlugs: ["website-design-proposal", "branding-proposal", "seo-services-proposal"],
  },
  {
    code: "dk", iso: "DK", name: "Denmark", localName: "Danmark", language: "en",
    locale: "en-DK", ogLocale: "en_DK", dir: "ltr", currencyCode: "DKK", currencyLabel: "Danish krone (DKK)",
    taxLabel: "VAT (moms)",
    conventions: "Dates DD-MM-YYYY. State deadlines in working days and note public holidays (helligdage).",
    localNote:
      "Danish clients expect DKK pricing with VAT (moms) shown separately. Count deadlines in working days and allow for public holidays in the review window.",
    templateSlugs: [...T],
  },
  {
    code: "fi", iso: "FI", name: "Finland", localName: "Suomi", language: "en",
    locale: "en-FI", ogLocale: "en_FI", dir: "ltr", currencyCode: "EUR", currencyLabel: "Euro (EUR)",
    taxLabel: "VAT (ALV)",
    conventions: "Dates D.M.YYYY. English is common in Finnish business; keep Finnish names and terms in Finnish.",
    localNote:
      "Finnish clients expect EUR pricing with VAT (ALV) as its own line and day-first dates. Name the approver and give the feedback window in business days.",
    templateSlugs: ["website-design-proposal", "graphic-design-proposal", "seo-services-proposal"],
  },
  {
    code: "jp", iso: "JP", name: "Japan", localName: "日本", language: "ja",
    locale: "ja-JP", ogLocale: "ja_JP", dir: "ltr", currencyCode: "JPY", currencyLabel: "日本円 (JPY)",
    taxLabel: "消費税",
    conventions: "日付は YYYY年M月D日 形式が一般的です。金額は消費税の扱いを分けて示します。",
    localNote:
      "日本のクライアントには、金額を日本円で明記し、消費税の扱い（税込・税別）を分けて示すと伝わりやすくなります。納期は営業日で数え、修正回数の上限を最初に書いておきましょう。",
    templateSlugs: ["website-design-proposal", "graphic-design-proposal", "logo-design-proposal"],
  },
  {
    code: "kr", iso: "KR", name: "South Korea", localName: "대한민국", language: "ko",
    locale: "ko-KR", ogLocale: "ko_KR", dir: "ltr", currencyCode: "KRW", currencyLabel: "원화 (KRW)",
    taxLabel: "부가가치세",
    conventions: "날짜는 YYYY년 M월 D일로 적습니다. 금액은 부가가치세 처리 방식을 별도로 표시합니다.",
    localNote:
      "한국 고객에게는 금액을 원화로 표시하고 부가가치세 처리 방식을 별도로 적는 것이 좋습니다. 일정은 영업일로 세고 수정 횟수 상한을 처음에 명시하세요.",
    templateSlugs: ["website-design-proposal", "video-editing-proposal", "social-media-management-proposal"],
  },
  {
    code: "sg", iso: "SG", name: "Singapore", localName: "Singapore", language: "en",
    locale: "en-SG", ogLocale: "en_SG", dir: "ltr", currencyCode: "SGD", currencyLabel: "Singapore dollar (SGD)",
    taxLabel: "GST",
    conventions: "Dates DD/MM/YYYY. Singapore English spelling (organise, centre).",
    localNote:
      "Singapore clients expect SGD pricing with GST treatment stated and precise scope language. Name the approver and any invoice or purchase-order reference finance needs.",
    guideSlug: "singapore", templateSlugs: [...T],
  },
  {
    code: "my", iso: "MY", name: "Malaysia", localName: "Malaysia", language: "en",
    locale: "en-MY", ogLocale: "en_MY", dir: "ltr", currencyCode: "MYR", currencyLabel: "Malaysian ringgit (MYR)",
    taxLabel: "SST",
    conventions: "Dates DD/MM/YYYY. Confirm working days and public holidays before promising a date.",
    localNote:
      "Malaysian clients expect MYR pricing with SST treatment stated. Confirm the working week and public holidays early, because review windows move around them.",
    templateSlugs: ["website-design-proposal", "social-media-management-proposal", "seo-services-proposal"],
  },
  {
    code: "id", iso: "ID", name: "Indonesia", localName: "Indonesia", language: "id",
    locale: "id-ID", ogLocale: "id_ID", dir: "ltr", currencyCode: "IDR", currencyLabel: "Rupiah (IDR)",
    taxLabel: "PPN",
    conventions: "Tanggal ditulis hari/bulan/tahun, misalnya 12/12/2026. Pisahkan perlakuan pajak dari subtotal.",
    localNote:
      "Klien Indonesia umumnya mengharapkan harga dalam rupiah dengan perlakuan PPN dijelaskan secara terpisah. Tulis jumlah item, batas revisi, dan tenggat dalam hari kerja.",
    templateSlugs: ["website-design-proposal", "social-media-management-proposal", "video-editing-proposal"],
  },
  {
    code: "in", iso: "IN", name: "India", localName: "भारत", language: "hi",
    locale: "hi-IN", ogLocale: "hi_IN", dir: "ltr", currencyCode: "INR", currencyLabel: "भारतीय रुपया (INR)",
    taxLabel: "GST",
    conventions: "तारीखें दिन-पहले क्रम में लिखें (DD/MM/YYYY)। अंग्रेज़ी भी व्यावसायिक संवाद में आम है।",
    localNote:
      "भारत के ग्राहक आमतौर पर INR में कीमत, GST का अलग विवरण और स्पष्ट भुगतान तिथियाँ चाहते हैं। दायरे की गिनती और सुधार दौर की सीमा पहले से लिखने से काम फैलने से बचता है।",
    templateSlugs: ["website-design-proposal", "seo-services-proposal", "social-media-management-proposal"],
  },
  {
    code: "pk", iso: "PK", name: "Pakistan", localName: "پاکستان", language: "ur",
    locale: "ur-PK", ogLocale: "ur_PK", dir: "rtl", currencyCode: "PKR", currencyLabel: "پاکستانی روپیہ (PKR)",
    taxLabel: "سیلز ٹیکس",
    conventions: "تاریخیں دن-پہلے ترتیب میں لکھیں۔ انگریزی بھی کاروباری خط و کتابت میں عام ہے۔",
    localNote:
      "پاکستانی کلائنٹس عام طور پر PKR میں قیمت، سیلز ٹیکس کی واضح وضاحت اور ادائیگی کی تاریخیں چاہتے ہیں۔ ہر کام کی تعداد اور ترامیم کی حد لکھیں تاکہ کام مقررہ دائرے سے آگے نہ بڑھے۔",
    templateSlugs: ["website-design-proposal", "seo-services-proposal", "graphic-design-proposal"],
  },
  {
    code: "bd", iso: "BD", name: "Bangladesh", localName: "Bangladesh", language: "en",
    locale: "en-BD", ogLocale: "en_BD", dir: "ltr", currencyCode: "BDT", currencyLabel: "Bangladeshi taka (BDT)",
    taxLabel: "VAT",
    conventions: "Dates DD/MM/YYYY. Bengali is the everyday language; English is common in business documents.",
    localNote:
      "Bangladeshi clients expect BDT pricing with VAT treatment stated and milestone payments tied to deliveries. Name the approver before the timeline starts.",
    templateSlugs: ["website-design-proposal", "social-media-management-proposal", "video-editing-proposal"],
  },
  {
    code: "ae", iso: "AE", name: "United Arab Emirates", localName: "الإمارات", language: "ar",
    locale: "ar-AE", ogLocale: "ar_AE", dir: "rtl", currencyCode: "AED", currencyLabel: "درهم إماراتي (AED)",
    taxLabel: "ضريبة القيمة المضافة",
    conventions: "أسبوع العمل والعطلات يختلفان عن بلدان كثيرة؛ أكدوا أيام العمل مع العميل قبل تحديد المواعيد.",
    localNote:
      "يتوقع عملاء الإمارات عادةً الأسعار بالدرهم مع توضيح معالجة ضريبة القيمة المضافة والرقم الضريبي (TRN) عند الحاجة. أكدوا أيام العمل وعدد جولات المراجعة قبل تحديد موعد التسليم.",
    guideSlug: "united-arab-emirates", templateSlugs: ["website-design-proposal", "branding-proposal", "video-editing-proposal"],
  },
  {
    code: "sa", iso: "SA", name: "Saudi Arabia", localName: "السعودية", language: "ar",
    locale: "ar-SA", ogLocale: "ar_SA", dir: "rtl", currencyCode: "SAR", currencyLabel: "ريال سعودي (SAR)",
    taxLabel: "ضريبة القيمة المضافة",
    conventions: "أكدوا أيام العمل والعطلات الرسمية مع العميل قبل تحديد المواعيد النهائية.",
    localNote:
      "يتوقع عملاء السعودية عادةً الأسعار بالريال مع توضيح معالجة ضريبة القيمة المضافة والرقم الضريبي عند الحاجة. حددوا أيام العمل ومواعيد المراجعة ونطاق التعديلات داخل العرض.",
    templateSlugs: ["website-design-proposal", "video-editing-proposal", "social-media-management-proposal"],
  },
  {
    code: "qa", iso: "QA", name: "Qatar", localName: "قطر", language: "ar",
    locale: "ar-QA", ogLocale: "ar_QA", dir: "rtl", currencyCode: "QAR", currencyLabel: "ريال قطري (QAR)",
    taxLabel: "الضريبة",
    conventions: "أكدوا أيام العمل واسم المعتمِد قبل بدء العمل، واذكروا العملة صراحة في جدول الأسعار.",
    localNote:
      "يتوقع عملاء قطر عادةً الأسعار بالريال القطري وبيانًا واضحًا لحالة الضريبة وشروط الدفع. حددوا عدد جولات المراجعة ومواعيد الاعتماد في العرض نفسه.",
    templateSlugs: ["website-design-proposal", "branding-proposal", "seo-services-proposal"],
  },
  {
    code: "za", iso: "ZA", name: "South Africa", localName: "South Africa", language: "en",
    locale: "en-ZA", ogLocale: "en_ZA", dir: "ltr", currencyCode: "ZAR", currencyLabel: "South African rand (ZAR)",
    taxLabel: "VAT",
    conventions: "Dates YYYY/MM/DD or DD/MM/YYYY — write the month name in deadlines to avoid doubt.",
    localNote:
      "South African clients expect ZAR pricing with VAT shown separately and the deposit tied to kickoff. Say who pays transfer fees when you invoice from another country.",
    templateSlugs: [...T],
  },
  {
    code: "br", iso: "BR", name: "Brazil", localName: "Brasil", language: "pt",
    locale: "pt-BR", ogLocale: "pt_BR", dir: "ltr", currencyCode: "BRL", currencyLabel: "Real brasileiro (BRL)",
    taxLabel: "impostos",
    conventions: "Datas no formato DD/MM/AAAA. Valores com vírgula decimal, por exemplo R$ 1.250,00.",
    localNote:
      "Clientes brasileiros geralmente esperam valores em reais, com os impostos indicados separadamente e prazos em dias úteis. Conte os entregáveis e limite as rodadas de revisão desde a primeira proposta.",
    templateSlugs: ["website-design-proposal", "social-media-management-proposal", "branding-proposal"],
  },
  {
    code: "mx", iso: "MX", name: "Mexico", localName: "México", language: "es",
    locale: "es-MX", ogLocale: "es_MX", dir: "ltr", currencyCode: "MXN", currencyLabel: "Peso mexicano (MXN)",
    taxLabel: "IVA",
    conventions: "Fechas con formato DD/MM/AAAA. Importes con coma decimal, por ejemplo $1,250.00 MXN.",
    localNote:
      "Los clientes mexicanos suelen pedir la propuesta en pesos, con el IVA separado y plazos en días hábiles. Indique el anticipo, qué libera cada hito de pago y cuántas revisiones incluye.",
    templateSlugs: ["website-design-proposal", "video-editing-proposal", "social-media-management-proposal"],
  },
  {
    code: "nz", iso: "NZ", name: "New Zealand", localName: "New Zealand", language: "en",
    locale: "en-NZ", ogLocale: "en_NZ", dir: "ltr", currencyCode: "NZD", currencyLabel: "New Zealand dollar (NZD)",
    taxLabel: "GST",
    conventions: "Dates day-first (DD/MM/YYYY). Allow for public holidays in review windows.",
    localNote:
      "New Zealand clients expect NZD pricing with GST treatment stated and a feedback window in business days that respects public holidays.",
    guideSlug: "new-zealand", templateSlugs: ["website-design-proposal", "graphic-design-proposal", "seo-services-proposal"],
  },
  {
    code: "ie", iso: "IE", name: "Ireland", localName: "Éire", language: "en",
    locale: "en-IE", ogLocale: "en_IE", dir: "ltr", currencyCode: "EUR", currencyLabel: "Euro (EUR)",
    taxLabel: "VAT",
    conventions: "Dates day-first (DD/MM/YYYY). Irish English spelling (organise, programme for a schedule).",
    localNote:
      "Irish clients expect EUR pricing with VAT shown separately, day-first dates and the approver named in writing. A counted scope keeps small add-ons from becoming free work.",
    guideSlug: "ireland", templateSlugs: [...T],
  },
];

/** Countries from the international brief that must always be present. */
export const REQUIRED_COUNTRY_CODES = [
  "us", "uk", "ca", "au", "de", "fr", "it", "es", "nl", "se", "no", "ch", "dk", "fi",
  "jp", "kr", "sg", "my", "id", "in", "pk", "bd", "ae", "sa", "qa", "za", "br", "mx", "nz",
] as const;

export function getCountryLocale(code: string): CountryLocale | undefined {
  return COUNTRY_LOCALES.find((c) => c.code === code);
}

export function localePath(c: CountryLocale): string {
  return `/${c.code}`;
}

/**
 * Full hreflang cluster for the localized landing pages and the global root:
 * every country locale, self-referenced, plus x-default to the global page.
 */
export function hreflangCluster(): Record<string, string> {
  const map: Record<string, string> = {};
  for (const c of COUNTRY_LOCALES) map[c.locale] = localePath(c);
  map["x-default"] = "/";
  return map;
}

export function fill(template: string, vars: Record<string, string>): string {
  return Object.entries(vars).reduce((acc, [k, v]) => acc.split(`{${k}}`).join(v), template);
}

export type LocaleCopy = {
  home: string;
  switcherLabel: string;
  title: string;
  description: string;
  h1: string;
  lead: string;
  taxSentence: string;
  factsCurrency: string;
  factsTax: string;
  factsLanguage: string;
  factsConventions: string;
  checklistTitle: string;
  checklist: { title: string; body: string }[];
  templatesTitle: string;
  templatesLead: string;
  toolsTitle: string;
  toolsLead: string;
  guideTitle: string;
  guideLead: string;
  faqTitle: string;
  faqs: { q: string; a: string }[];
  ctaBuilder: string;
  ctaTools: string;
  ctaTemplates: string;
  worldwideNote: string;
};

const EN: LocaleCopy = {
  home: "Home",
  switcherLabel: "Country & language",
  title: "Proposal software for freelancers in {country}",
  description:
    "Write client proposals in {country}: prices in {currency}, {tax} shown separately, a counted scope, milestones and a revision limit. Free templates, tools and FAQ.",
  h1: "Proposals for {country} clients, priced in {currency}",
  lead: "ScopePilot AI turns a short client brief into a priced proposal with counted deliverables, milestones, a revision limit and a written change-request path. For {country} work, quote in {currency}, show {tax} as its own line, and put the deposit and feedback window in writing before kickoff.",
  taxSentence:
    "On the invoice, show the subtotal, then {tax} as a separate line, then the total. If no {tax} is charged, write that instead of leaving the line blank. Confirm your registration and rate with an accountant — this is general information, not tax advice.",
  factsCurrency: "Currency",
  factsTax: "Tax on invoices",
  factsLanguage: "Language",
  factsConventions: "Local conventions",
  checklistTitle: "What a proposal for {country} clients should state",
  checklist: [
    {
      title: "Price in {currency} with {tax} shown separately",
      body: "Subtotal, the {tax} line or a short no-{tax} note, and the total. Name the currency in the price table, not only in conversation.",
    },
    {
      title: "Counted deliverables",
      body: "Pages, cuts, designs, posts or rounds — each with a quantity, so the next request has somewhere to go.",
    },
    {
      title: "Deposit and milestone payments",
      body: "Amount, due date and the delivery that releases each payment. An invoice date is not a payment date.",
    },
    {
      title: "Revision limit and the price of an extra round",
      body: "Define one round as one consolidated set of notes, and price the next round before it is asked for.",
    },
    {
      title: "Feedback window and change-request path",
      body: "Name who approves, give business days for feedback, and say new requests are quoted in writing before work starts.",
    },
  ],
  templatesTitle: "Start from a template",
  templatesLead: "Each template ships with counted deliverables, exclusions and a revision policy you can edit.",
  toolsTitle: "Free tools that keep the scope honest",
  toolsLead: "Check a draft, price the work, or count what scope creep would cost — all free, all in the browser.",
  guideTitle: "Deep local guide for {country}",
  guideLead: "Tax notes, payment terms, document checklists and example structures written for this market.",
  faqTitle: "Questions from freelancers in {country}",
  faqs: [
    {
      q: "Should I quote {country} clients in {currency}?",
      a: "In most cases, yes. Quote in {currency}, write the currency in the price table and say who pays transfer or conversion fees when you are paid from another country.",
    },
    {
      q: "How do I show {tax} on a proposal?",
      a: "Show the subtotal, the {tax} line (or a short note that no {tax} is charged) and the total. Do not hide tax inside one number, and do not guess a rate — confirm yours with an accountant.",
    },
    {
      q: "What stops a proposal becoming open-ended work?",
      a: "A counted deliverables list, a revision limit with a priced extra round, and a change-request rule: new requests are quoted in writing before the work starts.",
    },
  ],
  ctaBuilder: "Build a proposal",
  ctaTools: "Open the free tools",
  ctaTemplates: "Browse templates",
  worldwideNote:
    "The workspace, templates and tools are the same everywhere. Localization changes currency, tax wording and conventions — not the product. Switch country and language any time; nothing redirects you automatically.",
};

const ES: LocaleCopy = {
  home: "Inicio",
  switcherLabel: "País e idioma",
  title: "Software de propuestas para freelancers en {localCountry}",
  description:
    "Escribe propuestas para clientes en {localCountry}: precios en {currency}, {tax} por separado, un alcance contado, hitos y un límite de revisiones. Plantillas, herramientas y preguntas frecuentes gratis.",
  h1: "Propuestas para clientes en {localCountry}, con precios en {currency}",
  lead: "ScopePilot AI convierte un resumen breve del cliente en una propuesta con precio: entregables contados, hitos, un límite de revisiones y un proceso de cambios por escrito. Para trabajar en {localCountry}, cotice en {currency}, muestre el {tax} en una línea propia y pacte el anticipo y el plazo de comentarios antes de empezar.",
  taxSentence:
    "En la factura, muestre el subtotal, luego el {tax} en una línea separada y después el total. Si no se cobra {tax}, escríbalo en lugar de dejar la línea en blanco. Confirme su registro y su tasa con un contable: esto es información general, no asesoría fiscal.",
  factsCurrency: "Moneda",
  factsTax: "Impuesto en facturas",
  factsLanguage: "Idioma",
  factsConventions: "Convenciones locales",
  checklistTitle: "Lo que una propuesta para clientes en {localCountry} debe indicar",
  checklist: [
    {
      title: "Precio en {currency} con el {tax} por separado",
      body: "Subtotal, la línea de {tax} o una nota breve de que no se cobra, y el total. Indique la moneda en la tabla de precios.",
    },
    {
      title: "Entregables contados",
      body: "Páginas, cortes, diseños, publicaciones o rondas, cada uno con su cantidad, para que la siguiente solicitud tenga un sitio adonde ir.",
    },
    {
      title: "Anticipo y pagos por hitos",
      body: "Importe, fecha de vencimiento y la entrega que libera cada pago. La fecha de la factura no es la fecha de pago.",
    },
    {
      title: "Límite de revisiones y precio de una ronda extra",
      body: "Defina una ronda como un conjunto único de comentarios y ponga precio a la siguiente ronda antes de que se pida.",
    },
    {
      title: "Plazo de comentarios y proceso de cambios",
      body: "Nombre quién aprueba, dé días laborables para comentar y diga que las solicitudes nuevas se cotizan por escrito antes de empezar.",
    },
  ],
  templatesTitle: "Empiece con una plantilla",
  templatesLead: "Cada plantilla incluye entregables contados, exclusiones y una política de revisiones que puede editar.",
  toolsTitle: "Herramientas gratuitas para mantener el alcance honesto",
  toolsLead: "Revise un borrador, calcule el precio o mida el costo de la desviación del alcance: gratis y en el navegador.",
  guideTitle: "Guía local detallada para {localCountry}",
  guideLead: "Notas fiscales, condiciones de pago, listas de verificación y estructuras de ejemplo para este mercado.",
  faqTitle: "Preguntas de freelancers en {localCountry}",
  faqs: [
    {
      q: "¿Debo cotizar en {currency} a clientes en {localCountry}?",
      a: "En la mayoría de los casos, sí. Cotice en {currency}, escriba la moneda en la tabla de precios y diga quién paga las comisiones de transferencia o conversión si le pagan desde otro país.",
    },
    {
      q: "¿Cómo muestro el {tax} en una propuesta?",
      a: "Muestre el subtotal, la línea del {tax} (o una nota breve de que no se cobra) y el total. No oculte el impuesto en una sola cifra ni adivine una tasa: confírmela con un contable.",
    },
    {
      q: "¿Qué evita que una propuesta se vuelva trabajo abierto?",
      a: "Una lista de entregables contados, un límite de revisiones con una ronda extra con precio y una regla de cambios: las solicitudes nuevas se cotizan por escrito antes de empezar el trabajo.",
    },
  ],
  ctaBuilder: "Crear una propuesta",
  ctaTools: "Abrir las herramientas gratuitas",
  ctaTemplates: "Ver plantillas",
  worldwideNote:
    "El espacio de trabajo, las plantillas y las herramientas son iguales en todo el mundo. La localización cambia la moneda, el lenguaje fiscal y las convenciones, no el producto. Cambie de país e idioma cuando quiera; nada le redirige automáticamente.",
};

const DE: LocaleCopy = {
  home: "Start",
  switcherLabel: "Land & Sprache",
  title: "Angebotssoftware für Freelancer und Studios in {localCountry}",
  description:
    "Schreiben Sie Angebote für Kunden in {localCountry}: Preise in {currency}, {tax} separat ausgewiesen, ein gezählter Leistungsumfang, Meilensteine und ein Limit für Korrekturrunden. Kostenlose Vorlagen, Tools und FAQ.",
  h1: "Angebote für Kunden in {localCountry}, Preise in {currency}",
  lead: "ScopePilot AI macht aus einer kurzen Kundenanfrage ein Angebot mit Preis: gezählte Leistungen, Meilensteine, ein Limit für Korrekturrunden und ein schriftlicher Änderungsprozess. Für Arbeit in {localCountry} kalkulieren Sie in {currency}, weisen Sie die {tax} als eigene Zeile aus und halten Sie Anzahlung und Feedbackfrist vor dem Start schriftlich fest.",
  taxSentence:
    "Weisen Sie auf der Rechnung den Nettobetrag, dann die {tax} als eigene Zeile und danach die Summe aus. Wenn keine {tax} anfällt, schreiben Sie das statt die Zeile leer zu lassen. Klären Sie Registrierung und Satz mit Ihrem Steuerberater — dies sind allgemeine Hinweise, keine Steuerberatung.",
  factsCurrency: "Währung",
  factsTax: "Steuer auf Rechnungen",
  factsLanguage: "Sprache",
  factsConventions: "Regionale Konventionen",
  checklistTitle: "Was ein Angebot für Kunden in {localCountry} enthalten sollte",
  checklist: [
    {
      title: "Preis in {currency} mit {tax} separat",
      body: "Nettobetrag, die Zeile für {tax} oder ein kurzer Hinweis ohne Steuer, und die Summe. Nennen Sie die Währung in der Preistabelle.",
    },
    {
      title: "Gezählte Leistungen",
      body: "Seiten, Schnitte, Entwürfe, Beiträge oder Runden — jede mit einer Menge, damit die nächste Anfrage einen festen Platz hat.",
    },
    {
      title: "Anzahlung und Meilensteinzahlungen",
      body: "Betrag, Fälligkeitsdatum und die Lieferung, die jede Zahlung auslöst. Ein Rechnungsdatum ist kein Zahldatum.",
    },
    {
      title: "Limit für Korrekturrunden und Preis einer weiteren Runde",
      body: "Definieren Sie eine Runde als eine gebündelte Liste von Anmerkungen und beziffern Sie die nächste Runde, bevor sie verlangt wird.",
    },
    {
      title: "Feedbackfrist und Änderungsprozess",
      body: "Nennen Sie die freigebende Person, geben Sie Arbeitstage für Rückmeldungen und halten Sie fest, dass neue Wünsche vor Beginn schriftlich angeboten werden.",
    },
  ],
  templatesTitle: "Beginnen Sie mit einer Vorlage",
  templatesLead: "Jede Vorlage enthält gezählte Leistungen, Ausschlüsse und eine Korrekturregel, die Sie anpassen können.",
  toolsTitle: "Kostenlose Tools für einen ehrlichen Leistungsumfang",
  toolsLead: "Prüfen Sie einen Entwurf, kalkulieren Sie den Preis oder berechnen Sie die Kosten von Scope Creep — kostenlos im Browser.",
  guideTitle: "Ausführlicher Leitfaden für {localCountry}",
  guideLead: "Steuerhinweise, Zahlungsbedingungen, Checklisten und Beispielstrukturen für diesen Markt.",
  faqTitle: "Fragen von Freelancern in {localCountry}",
  faqs: [
    {
      q: "Sollte ich Kunden in {localCountry} in {currency} anbieten?",
      a: "In den meisten Fällen ja. Kalkulieren Sie in {currency}, schreiben Sie die Währung in die Preistabelle und sagen Sie, wer Überweisungs- oder Umrechnungsgebühren trägt, wenn Sie aus einem anderen Land bezahlt werden.",
    },
    {
      q: "Wie weise ich die {tax} im Angebot aus?",
      a: "Zeigen Sie Nettobetrag, die Zeile für {tax} (oder einen kurzen Hinweis, dass keine Steuer anfällt) und die Summe. Verstecken Sie die Steuer nicht in einer Zahl und raten Sie keinen Satz — klären Sie ihn mit Ihrem Steuerberater.",
    },
    {
      q: "Was verhindert, dass ein Angebot zu endloser Arbeit wird?",
      a: "Eine gezählte Leistungsliste, ein Limit für Korrekturrunden mit bepreister Zusatzrunde und eine Änderungsregel: Neue Wünsche werden schriftlich angeboten, bevor die Arbeit beginnt.",
    },
  ],
  ctaBuilder: "Angebot erstellen",
  ctaTools: "Kostenlose Tools öffnen",
  ctaTemplates: "Vorlagen ansehen",
  worldwideNote:
    "Arbeitsbereich, Vorlagen und Tools sind weltweit gleich. Die Lokalisierung ändert Währung, Steuerwortlaut und Konventionen — nicht das Produkt. Wechseln Sie Land und Sprache jederzeit; Sie werden nie automatisch weitergeleitet.",
};

const FR: LocaleCopy = {
  home: "Accueil",
  switcherLabel: "Pays et langue",
  title: "Logiciel de devis pour freelances et studios en {localCountry}",
  description:
    "Rédigez des devis pour des clients en {localCountry} : prix en {currency}, {tax} affiché séparément, périmètre compté, jalons et limite de révisions. Modèles, outils et FAQ gratuits.",
  h1: "Devis pour des clients en {localCountry}, prix en {currency}",
  lead: "ScopePilot AI transforme un court brief client en un devis chiffré : livrables comptés, jalons, limite de révisions et processus de changement écrit. Pour travailler en {localCountry}, chiffrez en {currency}, affichez la {tax} sur sa propre ligne et consignez l'acompte et le délai de retour avant le démarrage.",
  taxSentence:
    "Sur la facture, affichez le sous-total, puis la {tax} sur une ligne séparée, puis le total. Si aucune {tax} n'est facturée, écrivez-le au lieu de laisser la ligne vide. Confirmez votre immatriculation et votre taux auprès d'un comptable — informations générales, pas un conseil fiscal.",
  factsCurrency: "Devise",
  factsTax: "Taxe sur les factures",
  factsLanguage: "Langue",
  factsConventions: "Conventions locales",
  checklistTitle: "Ce qu'un devis pour des clients en {localCountry} doit indiquer",
  checklist: [
    {
      title: "Prix en {currency} avec la {tax} séparée",
      body: "Sous-total, ligne de {tax} ou courte mention d'absence de taxe, et total. Nommez la devise dans le tableau des prix.",
    },
    {
      title: "Livrables comptés",
      body: "Pages, montages, créations, publications ou séries — chacun avec une quantité, pour que la prochaine demande ait où aller.",
    },
    {
      title: "Acompte et paiements par étapes",
      body: "Montant, date d'échéance et livraison qui déclenche chaque paiement. Une date de facture n'est pas une date de paiement.",
    },
    {
      title: "Limite de révisions et prix d'une série supplémentaire",
      body: "Définissez une série comme un ensemble consolidé de remarques et chiffrez la suivante avant qu'elle ne soit demandée.",
    },
    {
      title: "Délai de retour et processus de changement",
      body: "Nommez la personne qui valide, donnez des jours ouvrés pour les retours et indiquez que toute nouvelle demande est chiffrée par écrit avant de commencer.",
    },
  ],
  templatesTitle: "Commencez avec un modèle",
  templatesLead: "Chaque modèle inclut des livrables comptés, des exclusions et une règle de révision modifiable.",
  toolsTitle: "Des outils gratuits pour garder un périmètre honnête",
  toolsLead: "Vérifiez un brouillon, chiffrez le travail ou mesurez le coût d'un débordement — gratuit, dans le navigateur.",
  guideTitle: "Guide local détaillé pour {localCountry}",
  guideLead: "Notes fiscales, conditions de paiement, listes de contrôle et structures d'exemple pour ce marché.",
  faqTitle: "Questions de freelances en {localCountry}",
  faqs: [
    {
      q: "Dois-je chiffrer en {currency} pour des clients en {localCountry} ?",
      a: "Dans la plupart des cas, oui. Chiffrez en {currency}, écrivez la devise dans le tableau des prix et dites qui paie les frais de transfert ou de conversion si vous êtes payé depuis un autre pays.",
    },
    {
      q: "Comment afficher la {tax} dans un devis ?",
      a: "Affichez le sous-total, la ligne de {tax} (ou une courte mention d'absence de taxe) et le total. Ne cachez pas la taxe dans un seul montant et ne devinez pas un taux — confirmez le vôtre avec un comptable.",
    },
    {
      q: "Qu'est-ce qui empêche un devis de devenir un travail sans fin ?",
      a: "Une liste de livrables comptés, une limite de révisions avec une série supplémentaire chiffrée et une règle de changement : toute nouvelle demande est chiffrée par écrit avant le début des travaux.",
    },
  ],
  ctaBuilder: "Créer un devis",
  ctaTools: "Ouvrir les outils gratuits",
  ctaTemplates: "Voir les modèles",
  worldwideNote:
    "L'espace de travail, les modèles et les outils sont identiques partout. La localisation change la devise, le vocabulaire fiscal et les conventions — pas le produit. Changez de pays et de langue à tout moment ; aucune redirection automatique.",
};

const PT: LocaleCopy = {
  home: "Início",
  switcherLabel: "País e idioma",
  title: "Software de propostas para freelancers e estúdios em {localCountry}",
  description:
    "Escreva propostas para clientes em {localCountry}: preços em {currency}, {tax} separados, escopo contado, marcos e limite de revisões. Modelos, ferramentas e FAQ gratuitos.",
  h1: "Propostas para clientes em {localCountry}, preços em {currency}",
  lead: "O ScopePilot AI transforma um resumo breve do cliente em uma proposta com preço: entregáveis contados, marcos, limite de revisões e um processo de alterações por escrito. Para trabalhos em {localCountry}, cotize em {currency}, mostre os {tax} em linha própria e registre o sinal e o prazo de retorno antes do início.",
  taxSentence:
    "Na nota, mostre o subtotal, depois os {tax} em linha separada e depois o total. Se não houver cobrança de {tax}, escreva isso em vez de deixar a linha em branco. Confirme seu cadastro e sua alíquota com um contador — informação geral, não consultoria fiscal.",
  factsCurrency: "Moeda",
  factsTax: "Imposto nas faturas",
  factsLanguage: "Idioma",
  factsConventions: "Convenções locais",
  checklistTitle: "O que uma proposta para clientes em {localCountry} deve declarar",
  checklist: [
    {
      title: "Preço em {currency} com {tax} separados",
      body: "Subtotal, a linha de {tax} ou uma nota curta de que não são cobrados, e o total. Nomeie a moeda na tabela de preços.",
    },
    {
      title: "Entregáveis contados",
      body: "Páginas, cortes, artes, posts ou rodadas — cada um com quantidade, para que o próximo pedido tenha para onde ir.",
    },
    {
      title: "Sinal e pagamentos por marcos",
      body: "Valor, vencimento e a entrega que libera cada pagamento. Data de emissão não é data de pagamento.",
    },
    {
      title: "Limite de revisões e preço de uma rodada extra",
      body: "Defina uma rodada como um conjunto único de observações e precifique a próxima antes que seja pedida.",
    },
    {
      title: "Prazo de retorno e processo de alterações",
      body: "Nomeie quem aprova, dê dias úteis para retorno e diga que novos pedidos são cotados por escrito antes do trabalho começar.",
    },
  ],
  templatesTitle: "Comece com um modelo",
  templatesLead: "Cada modelo traz entregáveis contados, exclusões e uma regra de revisão que você pode editar.",
  toolsTitle: "Ferramentas gratuitas para manter o escopo honesto",
  toolsLead: "Revise um rascunho, precifique o trabalho ou calcule o custo do aumento de escopo — grátis, no navegador.",
  guideTitle: "Guia local detalhado para {localCountry}",
  guideLead: "Notas fiscais, condições de pagamento, listas de verificação e estruturas de exemplo para este mercado.",
  faqTitle: "Perguntas de freelancers em {localCountry}",
  faqs: [
    {
      q: "Devo cotar em {currency} para clientes em {localCountry}?",
      a: "Na maioria dos casos, sim. Cotize em {currency}, escreva a moeda na tabela de preços e diga quem paga taxas de transferência ou conversão quando você recebe de outro país.",
    },
    {
      q: "Como mostro os {tax} em uma proposta?",
      a: "Mostre o subtotal, a linha dos {tax} (ou uma nota curta de que não são cobrados) e o total. Não esconda o imposto em um único valor nem chute uma alíquota — confirme a sua com um contador.",
    },
    {
      q: "O que impede uma proposta de virar trabalho sem fim?",
      a: "Uma lista de entregáveis contados, um limite de revisões com rodada extra precificada e uma regra de alterações: novos pedidos são cotados por escrito antes do trabalho começar.",
    },
  ],
  ctaBuilder: "Criar uma proposta",
  ctaTools: "Abrir as ferramentas gratuitas",
  ctaTemplates: "Ver modelos",
  worldwideNote:
    "O espaço de trabalho, os modelos e as ferramentas são os mesmos em todo lugar. A localização muda moeda, linguagem fiscal e convenções — não o produto. Troque de país e idioma quando quiser; nada redireciona você automaticamente.",
};

const AR: LocaleCopy = {
  home: "الرئيسية",
  switcherLabel: "الدولة واللغة",
  title: "برنامج عروض الأسعار للمستقلين في {localCountry}",
  description:
    "اكتبوا عروض أسعار لعملاء في {localCountry}: الأسعار بـ{currency}، و{tax} موضحًا بشكل منفصل، ونطاقًا محسوبًا، ومراحل واضحة، وحدًا لجولات المراجعة. قوالب وأدوات وأسئلة شائعة مجانية.",
  h1: "عروض أسعار لعملاء في {localCountry}، بأسعار بـ{currency}",
  lead: "يحوّل ScopePilot AI موجز العميل القصير إلى عرض سعر محدد السعر: مخرجات محسوبة، ومراحل دفع، وحد لجولات المراجعة، ومسار مكتوب لطلب التغييرات. للعمل في {localCountry}، سعّروا بـ{currency}، واظهروا {tax} في سطر مستقل، وثبّتوا الدفعة الأولى ومهلة التغذية الراجعة كتابةً قبل البدء.",
  taxSentence:
    "في الفاتورة، اعرضوا المبلغ الفرعي، ثم {tax} في سطر مستقل، ثم الإجمالي. وإذا لم يُفرض {tax}، فاكتبوا ذلك بدل ترك السطر فارغًا. أكدوا تسجيلكم ومعدلكم مع محاسب — هذه معلومات عامة وليست استشارة ضريبية.",
  factsCurrency: "العملة",
  factsTax: "الضريبة على الفواتير",
  factsLanguage: "اللغة",
  factsConventions: "الأعراف المحلية",
  checklistTitle: "ما الذي يجب أن يوضّحه عرض الأسعار لعملاء {localCountry}",
  checklist: [
    {
      title: "السعر بـ{currency} مع إظهار {tax} بشكل منفصل",
      body: "المبلغ الفرعي، وسطر {tax} أو ملاحظة قصيرة بعدم فرضه، والإجمالي. اذكروا العملة في جدول الأسعار، لا في الحديث فقط.",
    },
    {
      title: "مخرجات محسوبة",
      body: "صفحات أو مقاطع أو تصاميم أو منشورات أو جولات — كلٌّ بعدد محدد، ليجد الطلب التالي مكانًا يذهب إليه.",
    },
    {
      title: "الدفعة الأولى ومدفوعات المراحل",
      body: "المبلغ وتاريخ الاستحقاق والتسليم الذي يحرّر كل دفعة. تاريخ الفاتورة ليس تاريخ الدفع.",
    },
    {
      title: "حد جولات المراجعة وسعر الجولة الإضافية",
      body: "عرّفوا الجولة بأنها مجموعة واحدة مجمّعة من الملاحظات، وسعّروا الجولة التالية قبل أن تُطلب.",
    },
    {
      title: "مهلة التغذية الراجعة ومسار طلب التغييرات",
      body: "سمّوا المعتمِد، وامنحوا أيام عمل للملاحظات، واكتبوا أن الطلبات الجديدة تُسعّر كتابةً قبل بدء العمل.",
    },
  ],
  templatesTitle: "ابدأوا من قالب",
  templatesLead: "كل قالب يتضمن مخرجات محسوبة واستثناءات وسياسة مراجعة قابلة للتعديل.",
  toolsTitle: "أدوات مجانية تحافظ على صدق النطاق",
  toolsLead: "راجعوا مسودة، أو سعّروا العمل، أو احسبوا تكلفة توسّع النطاق — مجانًا وداخل المتصفح.",
  guideTitle: "دليل محلي مفصّل لـ{localCountry}",
  guideLead: "ملاحظات ضريبية وشروط دفع وقوائم تحقق وبنى أمثلة مخصصة لهذا السوق.",
  faqTitle: "أسئلة من مستقلين في {localCountry}",
  faqs: [
    {
      q: "هل أُسعّر بالـ{currency} لعملاء في {localCountry}؟",
      a: "في معظم الحالات، نعم. سعّروا بـ{currency}، واكتبوا العملة في جدول الأسعار، وحددوا من يتحمل رسوم التحويل أو الصرف عند الدفع من بلد آخر.",
    },
    {
      q: "كيف أُظهر {tax} في عرض السعر؟",
      a: "اعرضوا المبلغ الفرعي وسطر {tax} (أو ملاحظة قصيرة بأنه غير مفروض) والإجمالي. لا تخفوا الضريبة داخل رقم واحد ولا تخمّنوا معدلًا — أكدوه مع محاسب.",
    },
    {
      q: "ما الذي يمنع العرض من التحول إلى عمل مفتوح؟",
      a: "قائمة مخرجات محسوبة، وحد لجولات المراجعة مع سعر للجولة الإضافية، وقاعدة لطلب التغييرات: تُسعّر الطلبات الجديدة كتابةً قبل بدء العمل.",
    },
  ],
  ctaBuilder: "أنشئوا عرض سعر",
  ctaTools: "افتحوا الأدوات المجانية",
  ctaTemplates: "تصفحوا القوالب",
  worldwideNote:
    "مساحة العمل والقوالب والأدوات هي نفسها في كل مكان. التوطين يغيّر العملة وصياغة الضريبة والأعراف — لا المنتج. بدّلوا الدولة واللغة في أي وقت؛ لا إعادة توجيه تلقائية أبدًا.",
};

const HI: LocaleCopy = {
  home: "होम",
  switcherLabel: "देश और भाषा",
  title: "{localCountry} के फ्रीलांसरों और स्टूडियो के लिए प्रस्ताव सॉफ़्टवेयर",
  description:
    "{localCountry} के ग्राहकों के लिए प्रस्ताव लिखें: कीमतें {currency} में, {tax} अलग से दिखाया गया, गिने हुए कार्य, माइलस्टोन और सुधार दौर की सीमा। मुफ़्त टेम्पलेट, टूल और FAQ।",
  h1: "{localCountry} के ग्राहकों के लिए प्रस्ताव, कीमतें {currency} में",
  lead: "ScopePilot AI ग्राहक के छोटे विवरण को कीमत वाले प्रस्ताव में बदल देता है: गिने हुए डिलिवरेबल, माइलस्टोन, सुधार दौर की सीमा और बदलाव का लिखित तरीका। {localCountry} के काम के लिए {currency} में भाव दें, {tax} अलग पंक्ति में दिखाएँ, और शुरुआत से पहले अग्रिम राशि और प्रतिक्रिया अवधि लिखित में तय करें।",
  taxSentence:
    "चालान में उप-कुल, फिर {tax} अलग पंक्ति में, फिर कुल दिखाएँ। यदि {tax} नहीं लिया जाता है तो पंक्ति खाली न छोड़कर वही लिखें। अपना पंजीकरण और दर किसी लेखाकार से पुष्ट करें — यह सामान्य जानकारी है, कर सलाह नहीं।",
  factsCurrency: "मुद्रा",
  factsTax: "चालान पर कर",
  factsLanguage: "भाषा",
  factsConventions: "स्थानीय परंपराएँ",
  checklistTitle: "{localCountry} के ग्राहकों के लिए प्रस्ताव में क्या-क्या होना चाहिए",
  checklist: [
    {
      title: "{currency} में कीमत, {tax} अलग दिखाकर",
      body: "उप-कुल, {tax} की पंक्ति या {tax} न लेने का छोटा विवरण, और कुल। कीमत तालिका में मुद्रा का नाम लिखें।",
    },
    {
      title: "गिने हुए डिलिवरेबल",
      body: "पृष्ठ, कट, डिज़ाइन, पोस्ट या दौर — प्रत्येक संख्या के साथ, ताकि अगला अनुरोध कहीं जा सके।",
    },
    {
      title: "अग्रिम राशि और माइलस्टोन भुगतान",
      body: "राशि, नियत तिथि और वह डिलीवरी जो हर भुगतान छुड़ाए। चालान की तिथि भुगतान की तिथि नहीं है।",
    },
    {
      title: "सुधार दौर की सीमा और अतिरिक्त दौर की कीमत",
      body: "एक दौर को टिप्पणियों का एक समेकित सेट परिभाषित करें और माँगे जाने से पहले अगले दौर की कीमत लिखें।",
    },
    {
      title: "प्रतिक्रिया अवधि और बदलाव का तरीका",
      body: "अनुमोदक का नाम लिखें, प्रतिक्रिया के लिए कार्यदिवस दें, और कहें कि नए अनुरोध काम शुरू होने से पहले लिखित में भाव दिए जाएँगे।",
    },
  ],
  templatesTitle: "टेम्पलेट से शुरुआत करें",
  templatesLead: "हर टेम्पलेट गिने हुए डिलिवरेबल, अपवाद और संपादन योग्य सुधार नीति के साथ आता है।",
  toolsTitle: "दायरे को ईमानदार रखने वाले मुफ़्त टूल",
  toolsLead: "मसौदा जाँचें, काम की कीमत लगाएँ, या दायरे के फैलने की लागत गिनें — सब मुफ़्त, ब्राउज़र में।",
  guideTitle: "{localCountry} के लिए विस्तृत स्थानीय गाइड",
  guideLead: "इस बाज़ार के लिए कर विवरण, भुगतान शर्तें, दस्तावेज़ चेकलिस्ट और उदाहरण संरचनाएँ।",
  faqTitle: "{localCountry} के फ्रीलांसरों के सवाल",
  faqs: [
    {
      q: "क्या मैं {localCountry} के ग्राहकों को {currency} में भाव दूँ?",
      a: "अधिकांश मामलों में, हाँ। {currency} में भाव दें, कीमत तालिका में मुद्रा लिखें, और कहें कि दूसरे देश से भुगतान पर स्थानांतरण या रूपांतरण शुल्क कौन देगा।",
    },
    {
      q: "प्रस्ताव में मैं {tax} कैसे दिखाऊँ?",
      a: "उप-कुल, {tax} की पंक्ति (या {tax} न लेने का छोटा विवरण) और कुल दिखाएँ। कर को एक अंक में न छिपाएँ और दर का अनुमान न लगाएँ — अपनी दर लेखाकार से पुष्ट करें।",
    },
    {
      q: "प्रस्ताव को खुले-end काम बनने से क्या रोकता है?",
      a: "गिने हुए डिलिवरेबल की सूची, कीमत वाले अतिरिक्त दौर के साथ सुधार सीमा, और बदलाव का नियम: नए अनुरोध काम शुरू होने से पहले लिखित में भाव दिए जाते हैं।",
    },
  ],
  ctaBuilder: "प्रस्ताव बनाएँ",
  ctaTools: "मुफ़्त टूल खोलें",
  ctaTemplates: "टेम्पलेट देखें",
  worldwideNote:
    "वर्कस्पेस, टेम्पलेट और टूल हर जगह एक समान हैं। स्थानीयकरण मुद्रा, कर शब्दावली और परंपराएँ बदलता है — उत्पाद नहीं। कभी भी देश और भाषा बदलें; कोई स्वचालित रीडायरेक्ट नहीं होता।",
};

const UR: LocaleCopy = {
  home: "ہوم",
  switcherLabel: "ملک اور زبان",
  title: "{localCountry} کے فری لانسرز اور اسٹوڈیوز کے لیے تجویز سافٹ ویئر",
  description:
    "{localCountry} کے کلائنٹس کے لیے تجاویز لکھیں: قیمتیں {currency} میں، {tax} الگ دکھایا گیا، گنا ہوا کام، سنگِ میل اور ترامیم کی حد۔ مفت ٹیمپلیٹس، ٹولز اور عمومی سوالات۔",
  h1: "{localCountry} کے کلائنٹس کے لیے تجاویز، قیمتیں {currency} میں",
  lead: "ScopePilot AI کلائنٹ کی مختصر بریف کو قیمت سمیت تجویز میں بدل دیتا ہے: گنتی کیے گئے نتائج، سنگِ میل، ترامیم کی حد اور تبدیلی کا تحریری طریقہ۔ {localCountry} کے کام کے لیے {currency} میں نرخ دیں، {tax} کو الگ سطر میں دکھائیں، اور آغاز سے پہلے پیشگی رقم اور رائے کی مدت تحریر میں طے کریں۔",
  taxSentence:
    "انوائس میں ذیلی رقم، پھر {tax} الگ سطر میں، پھر کل رقم دکھائیں۔ اگر {tax} وصول نہیں کیا جاتا تو سطر خالی چھوڑنے کے بجائے یہ لکھیں۔ اپنی رجسٹریشن اور شرح کسی اکاؤنٹنٹ سے تصدیق کریں — یہ عمومی معلومات ہے، ٹیکس مشورہ نہیں۔",
  factsCurrency: "کرنسی",
  factsTax: "انوائس پر ٹیکس",
  factsLanguage: "زبان",
  factsConventions: "مقامی معمولات",
  checklistTitle: "{localCountry} کے کلائنٹس کے لیے تجویز میں کیا لکھنا چاہیے",
  checklist: [
    {
      title: "{currency} میں قیمت، {tax} الگ دکھا کر",
      body: "ذیلی رقم، {tax} کی سطر یا {tax} نہ لینے کا مختصر ذکر، اور کل رقم۔ قیمت کی جدول میں کرنسی کا نام لکھیں۔",
    },
    {
      title: "گنے ہوئے نتائج",
      body: "صفحات، کٹس، ڈیزائن، پوسٹس یا دور — ہر ایک تعداد کے ساتھ، تاکہ اگلی درخواست کو کہیں جانے کی جگہ ملے۔",
    },
    {
      title: "پیشگی رقم اور سنگِ میل ادائیگیاں",
      body: "رقم، واجب الادا تاریخ اور وہ ڈیلیوری جس پر ہر ادائیگی جاری ہو۔ انوائس کی تاریخ ادائیگی کی تاریخ نہیں ہے۔",
    },
    {
      title: "ترامیم کی حد اور اضافی دور کی قیمت",
      body: "ایک دور کو نوٹس کا ایک مربوط سیٹ تعریف کریں، اور مانگنے سے پہلے اگلے دور کی قیمت لکھیں۔",
    },
    {
      title: "رائے کی مدت اور تبدیلی کا طریقہ",
      body: "منظور کرنے والے کا نام لکھیں، رائے کے لیے کاروباری دن دیں، اور کہیں کہ نئی درخواستیں کام شروع ہونے سے پہلے تحریر میں نرخ دی جائیں گی۔",
    },
  ],
  templatesTitle: "ٹیمپلیٹ سے آغاز کریں",
  templatesLead: "ہر ٹیمپلیٹ گنے ہوئے نتائج، اخراجات اور قابلِ ترمیم ترامیم پالیسی کے ساتھ آتا ہے۔",
  toolsTitle: "دائرے کو دیانت دار رکھنے والے مفت ٹولز",
  toolsLead: "مسودہ جانچیں، کام کی قیمت لگائیں، یا دائرے کے پھیلنے کی لاگت گنیں — سب مفت، براؤزر میں۔",
  guideTitle: "{localCountry} کے لیے تفصیلی مقامی رہنما",
  guideLead: "اس مارکیٹ کے لیے ٹیکس نوٹس، ادائیگی کی شرائط، دستاویز چیک لسٹس اور مثالی ڈھانچے۔",
  faqTitle: "{localCountry} کے فری لانسرز کے سوالات",
  faqs: [
    {
      q: "کیا میں {localCountry} کے کلائنٹس کو {currency} میں نرخ دوں؟",
      a: "زیادہ تر صورتوں میں ہاں۔ {currency} میں نرخ دیں، قیمت کی جدول میں کرنسی لکھیں، اور کہیں کہ دوسرے ملک سے ادائیگی پر منتقلی یا تبدیلی فیس کون دے گا۔",
    },
    {
      q: "میں تجویز میں {tax} کیسے دکھاؤں؟",
      a: "ذیلی رقم، {tax} کی سطر (یا {tax} نہ لینے کا مختصر ذکر) اور کل رقم دکھائیں۔ ٹیکس کو ایک ہی عدد میں نہ چھپائیں اور شرح کا اندازہ نہ لگائیں — اپنی شرح اکاؤنٹنٹ سے تصدیق کریں۔",
    },
    {
      q: "تجویز کو کھلا کام بننے سے کیا روکتا ہے؟",
      a: "گنے ہوئے نتائج کی فہرست، قیمت والے اضافی دور کے ساتھ ترامیم کی حد، اور تبدیلی کا اصول: نئی درخواستیں کام شروع ہونے سے پہلے تحریر میں نرخ دی جائیں گی۔",
    },
  ],
  ctaBuilder: "تجویز بنائیں",
  ctaTools: "مفت ٹولز کھولیں",
  ctaTemplates: "ٹیمپلیٹس دیکھیں",
  worldwideNote:
    "ورک اسپیس، ٹیمپلیٹس اور ٹولز ہر جگہ ایک جیسے ہیں۔ مقامی سازی کرنسی، ٹیکس الفاظ اور معمولات بدلتی ہے — پروڈکٹ نہیں۔ کبھی بھی ملک اور زبان بدلیں؛ کوئی خودکار ری ڈائریکٹ نہیں ہوتا۔",
};

const JA: LocaleCopy = {
  home: "ホーム",
  switcherLabel: "国と/or 言語",
  title: "{localCountry}のフリーランサーとスタジオ向け提案書ソフトウェア",
  description:
    "{localCountry}のクライアント向け提案書を書く：価格は{currency}、{tax}は別行で、数えた成果物、マイルストーン、修正回数の上限。無料テンプレート、ツール、よくある質問（FAQ）。",
  h1: "{localCountry}のクライアント向け提案書、価格は{currency}",
  lead: "ScopePilot AI は短い依頼メモを、価格付きの提案書に変えます：数えた成果物リスト、マイルストーン、修正回数の上限、変更依頼の手順つき。{localCountry}での仕事では、{currency}で見積もり、{tax}を別行で示し、着手前に前払い金とフィードバック期間を書面で決めましょう。",
  taxSentence:
    "請求書では、小計、次に{tax}を別行、その後に合計を示します。{tax}がかからない場合は、行を空けずにその旨を書きます。登録と税率を会計士に確認してください。これは一般的な情報であり、税務助言ではありません。",
  factsCurrency: "通貨",
  factsLanguage: "言語",
  factsTax: "請求書の税金",
  factsConventions: "地域の表記慣習",
  checklistTitle: "{localCountry}のクライアント向け提案書に書くこと",
  checklist: [
    {
      title: "{currency}での価格、{tax}は別行で",
      body: "小計、{tax}の行（または課税されない旨の短い注記）、合計。通貨は会話だけでなく価格表に明記します。",
    },
    {
      title: "数えた成果物",
      body: "ページ、カット、デザイン、投稿、ラウンドなど——それぞれ数量を付け、次の依頼の行き場を決めます。",
    },
    {
      title: "前払い金とマイルストーン払い",
      body: "金額、期日、各支払いを解放する成果物。請求日は支払日ではありません。",
    },
    {
      title: "修正回数の上限と追加ラウンドの価格",
      body: "1ラウンドを「意見の一式」と定義し、求められる前に次のラウンドの価格を決めます。",
    },
    {
      title: "フィードバック期間と変更依頼の手順",
      body: "承認者を名指しし、営業日でフィードバック期間を与え、新しい依頼は作業開始前に書面で見積もると明記します。",
    },
  ],
  templatesTitle: "テンプレートから始める",
  templatesLead: "各テンプレートには、数えた成果物、除外事項、編集可能な修正ポリシーが含まれます。",
  toolsTitle: "スコープを正直に保つ無料ツール",
  toolsLead: "下書きをチェックする、価格を計算する、スコープクリープのコストを数える——すべて無料でブラウザ内です。",
  guideTitle: "{localCountry}向けの詳しいローカルガイド",
  guideLead: "この市場向けの税務メモ、支払い条件、書類チェックリスト、構成例。",
  faqTitle: "{localCountry}のフリーランサーからの質問",
  faqs: [
    {
      q: "{localCountry}のクライアントには{currency}で見積もるべきですか？",
      a: "多くの場合、はい。{currency}で見積もり、価格表に通貨を書き、海外から支払いを受ける場合は送金・換算手数料を誰が負担するか明記します。",
    },
    {
      q: "提案書で{tax}はどう示しますか？",
      a: "小計、{tax}の行（または課税されない旨の短い注記）、合計を示します。税金を一つの数字に隠さず、税率を推測せず、会計士に確認してください。",
    },
    {
      q: "提案書が際限のない作業になるのを防ぐものは何ですか？",
      a: "数えた成果物リスト、価格付きの追加ラウンドを伴う修正上限、そして変更ルールです：新しい依頼は作業開始前に書面で見積もります。",
    },
  ],
  ctaBuilder: "提案書を作成",
  ctaTools: "無料ツールを開く",
  ctaTemplates: "テンプレートを見る",
  worldwideNote:
    "ワークスペース、テンプレート、ツールはどこでも同じです。ローカライズが変えるのは通貨、税金の表記、慣習であり、製品ではありません。国と言語はいつでも切り替えられます。自動リダイレクトはしません。",
};

const KO: LocaleCopy = {
  home: "홈",
  switcherLabel: "국가 및 언어",
  title: "{localCountry} 프리랜서와 스튜디오를 위한 제안서 소프트웨어",
  description:
    "{localCountry} 고객을 위한 제안서를 작성하세요: 가격은 {currency}, {tax}는 별도 표시, 수량을 센 범위, 마일스톤, 수정 횟수 상한. 무료 템플릿, 도구 및 FAQ.",
  h1: "{localCountry} 고객을 위한 제안서, 가격은 {currency}",
  lead: "ScopePilot AI는 짧은 고객 요청을 가격까지 담은 제안서로 바꿉니다: 수량을 센 납품 목록, 마일스톤, 수정 횟수 상한, 서면 변경 요청 절차까지. {localCountry} 작업에서는 {currency}로 견적하고, {tax}를 별도 행으로 표시하며, 시작 전에 선금과 피드백 기간을 서면으로 확정하세요.",
  taxSentence:
    "인보이스에는 소계, 그다음 {tax}를 별도 행으로, 마지막에 합계를 표시하세요. {tax}가 부과되지 않으면 행을 비워 두지 말고 그 취지를 쓰세요. 등록과 세율은 회계사와 확인하세요 — 이는 일반 정보이며 세무 자문이 아닙니다.",
  factsCurrency: "통화",
  factsTax: "인보이스 세금",
  factsLanguage: "언어",
  factsConventions: "지역 표기 관행",
  checklistTitle: "{localCountry} 고객 제안서에 적어야 할 것",
  checklist: [
    {
      title: "{currency} 가격, {tax} 별도 표시",
      body: "소계, {tax} 행 또는 부과 없음 짧은 설명, 합계. 통화는 대화가 아니라 가격표에 명시하세요.",
    },
    {
      title: "수량을 센 납품 목록",
      body: "페이지, 컷, 디자인, 게시물 또는 라운드 — 각각 수량을 붙여 다음 요청이 갈 곳을 만듭니다.",
    },
    {
      title: "선금과 마일스톤 결제",
      body: "금액, 만기일, 각 결제를 여는 납품. 인보이스 날짜는 결제 날짜가 아닙니다.",
    },
    {
      title: "수정 상한과 추가 라운드 가격",
      body: "한 라운드를 의견 묶음 하나로 정의하고, 요청되기 전에 다음 라운드 가격을 정하세요.",
    },
    {
      title: "피드백 기간과 변경 요청 절차",
      body: "승인자를 명시하고 피드백에 영업일을 주며, 새 요청은 작업 전에 서면으로 견적한다고 쓰세요.",
    },
  ],
  templatesTitle: "템플릿으로 시작하세요",
  templatesLead: "각 템플릿에는 수량을 센 납품 목록, 제외 항목, 편집 가능한 수정 정책이 들어 있습니다.",
  toolsTitle: "범위를 솔직하게 지키는 무료 도구",
  toolsLead: "초안 점검, 가격 산정, 범위 변동 비용 계산까지 — 모두 무료이며 브라우저에서 실행됩니다.",
  guideTitle: "{localCountry} 심층 지역 가이드",
  guideLead: "이 시장을 위한 세금 메모, 결제 조건, 문서 체크리스트, 예시 구조.",
  faqTitle: "{localCountry} 프리랜서의 질문",
  faqs: [
    {
      q: "{localCountry} 고객에게는 {currency}로 견적해야 하나요?",
      a: "대부분의 경우 그렇습니다. {currency}로 견적하고 가격표에 통화를 적으며, 해외에서 결제받을 때 송금·환전 수수료는 누가 부담하는지 쓰세요.",
    },
    {
      q: "제안서에서 {tax}는 어떻게 표시하나요?",
      a: "소계, {tax} 행(또는 부과 없음 짧은 설명), 합계를 표시하세요. 세금을 하나의 숫자에 숨기지 말고 세율을 추측하지 마세요 — 회계사와 확인하세요.",
    },
    {
      q: "제안서가 끝없는 작업이 되는 것을 막는 것은 무엇인가요?",
      a: "수량을 센 납품 목록, 가격이 정해진 추가 라운드를 동반한 수정 상한, 그리고 변경 규칙입니다: 새 요청은 작업 시작 전에 서면으로 견적합니다.",
    },
  ],
  ctaBuilder: "제안서 만들기",
  ctaTools: "무료 도구 열기",
  ctaTemplates: "템플릿 보기",
  worldwideNote:
    "워크스페이스, 템플릿, 도구는 어디서나 동일합니다. 현지화는 통화, 세금 표현, 표기 관행만 바꾸며 제품 자체는 바꾸지 않습니다. 국가와 언어는 언제든 전환할 수 있고 자동 리디렉션은 없습니다.",
};

const ID: LocaleCopy = {
  home: "Beranda",
  switcherLabel: "Negara & bahasa",
  title: "Software proposal untuk freelancer di {localCountry}",
  description:
    "Tulis proposal untuk klien di {localCountry}: harga dalam {currency}, {tax} ditampilkan terpisah, cakupan yang terhitung, milestone, dan batas revisi. Template, alat, dan FAQ gratis.",
  h1: "Proposal untuk klien di {localCountry}, harga dalam {currency}",
  lead: "ScopePilot AI mengubah brief singkat klien menjadi proposal berharga: daftar hasil yang terhitung, milestone, batas revisi, dan jalur permintaan perubahan tertulis. Untuk pekerjaan di {localCountry}, berikan harga dalam {currency}, tampilkan {tax} sebagai baris tersendiri, dan tetapkan uang muka serta jendela umpan balik secara tertulis sebelum mulai.",
  taxSentence:
    "Pada faktur, tunjukkan subtotal, lalu {tax} sebagai baris terpisah, lalu total. Jika tidak ada {tax} yang dibebankan, tuliskan itu daripada mengosongkan baris. Konfirmasikan pendaftaran dan tarif Anda dengan akuntan — ini informasi umum, bukan nasihat pajak.",
  factsCurrency: "Mata uang",
  factsTax: "Pajak pada faktur",
  factsLanguage: "Bahasa",
  factsConventions: "Konvensi lokal",
  checklistTitle: "Hal yang harus dinyatakan proposal untuk klien di {localCountry}",
  checklist: [
    {
      title: "Harga dalam {currency} dengan {tax} terpisah",
      body: "Subtotal, baris {tax} atau catatan singkat tanpa pajak, dan total. Sebutkan mata uang di tabel harga, bukan hanya dalam percakapan.",
    },
    {
      title: "Hasil yang terhitung",
      body: "Halaman, potongan, desain, postingan, atau ronde — masing-masing dengan jumlah, agar permintaan berikutnya punya tempat tujuan.",
    },
    {
      title: "Uang muka dan pembayaran milestone",
      body: "Jumlah, tanggal jatuh tempo, dan hasil yang melepaskan setiap pembayaran. Tanggal faktur bukan tanggal pembayaran.",
    },
    {
      title: "Batas revisi dan harga ronde tambahan",
      body: "Definisikan satu ronde sebagai satu set catatan yang terkonsolidasi, dan tetapkan harga ronde berikutnya sebelum diminta.",
    },
    {
      title: "Jendela umpan balik dan jalur permintaan perubahan",
      body: "Sebutkan siapa yang menyetujui, berikan hari kerja untuk umpan balik, dan nyatakan permintaan baru dikutai tertulis sebelum pekerjaan dimulai.",
    },
  ],
  templatesTitle: "Mulai dari template",
  templatesLead: "Setiap template dilengkapi hasil yang terhitung, pengecualian, dan kebijakan revisi yang bisa diedit.",
  toolsTitle: "Alat gratis yang menjaga cakupan tetap jujur",
  toolsLead: "Periksa draf, hitung harga pekerjaan, atau hitung biaya scope creep — semua gratis, di browser.",
  guideTitle: "Panduan lokal mendalam untuk {localCountry}",
  guideLead: "Catatan pajak, syarat pembayaran, daftar periksa dokumen, dan struktur contoh untuk pasar ini.",
  faqTitle: "Pertanyaan dari freelancer di {localCountry}",
  faqs: [
    {
      q: "Haruskah saya memberi harga dalam {currency} untuk klien di {localCountry}?",
      a: "Dalam kebanyakan kasus, ya. Beri harga dalam {currency}, tuliskan mata uang di tabel harga, dan nyatakan siapa menanggung biaya transfer atau konversi saat Anda dibayar dari negara lain.",
    },
    {
      q: "Bagaimana cara menampilkan {tax} dalam proposal?",
      a: "Tunjukkan subtotal, baris {tax} (atau catatan singkat bahwa tidak ada pajak), dan total. Jangan sembunyikan pajak dalam satu angka dan jangan menebak tarif — konfirmasikan tarif Anda dengan akuntan.",
    },
    {
      q: "Apa yang mencegah proposal menjadi pekerjaan tanpa akhir?",
      a: "Daftar hasil yang terhitung, batas revisi dengan ronde tambahan berharga, dan aturan perubahan: permintaan baru dikutai tertulis sebelum pekerjaan dimulai.",
    },
  ],
  ctaBuilder: "Buat proposal",
  ctaTools: "Buka alat gratis",
  ctaTemplates: "Lihat template",
  worldwideNote:
    "Ruang kerja, template, dan alat sama di mana saja. Lokalisasi mengubah mata uang, istilah pajak, dan konvensi — bukan produknya. Ganti negara dan bahasa kapan saja; tidak ada pengalihan otomatis.",
};

const IT: LocaleCopy = {
  home: "Home",
  switcherLabel: "Paese e lingua",
  title: "Software di proposte per freelance e studi in {localCountry}",
  description:
    "Scrivi proposte per clienti in {localCountry}: prezzi in {currency}, {tax} indicato separatamente, un perimetro contato, milestone e un limite di revisioni. Modelli, strumenti e FAQ gratuiti.",
  h1: "Proposte per clienti in {localCountry}, prezzi in {currency}",
  lead: "ScopePilot AI trasforma un breve brief del cliente in una proposta con prezzo: deliverable contati, milestone, un limite di revisioni e un percorso di modifica scritto. Per il lavoro in {localCountry}, quota in {currency}, mostra l'{tax} come riga separata e fissa anticipo e finestra di feedback per iscritto prima di iniziare.",
  taxSentence:
    "In fattura mostra il subtotale, poi l'{tax} come riga separata, poi il totale. Se l'{tax} non è dovuta, scrivilo invece di lasciare la riga vuota. Conferma registrazione e aliquota con un commercialista: queste sono informazioni generali, non consulenza fiscale.",
  factsCurrency: "Valuta",
  factsTax: "Imposta in fattura",
  factsLanguage: "Lingua",
  factsConventions: "Convenzioni locali",
  checklistTitle: "Cosa una proposta per clienti in {localCountry} deve dichiarare",
  checklist: [
    {
      title: "Prezzo in {currency} con {tax} separato",
      body: "Subtotale, riga dell'{tax} o breve nota di esenzione, e totale. Indica la valuta nella tabella prezzi, non solo a voce.",
    },
    {
      title: "Deliverable contati",
      body: "Pagine, tagli, design, post o round — ciascuno con una quantità, così la prossima richiesta ha dove andare.",
    },
    {
      title: "Anticipo e pagamenti a milestone",
      body: "Importo, scadenza e consegna che sblocca ogni pagamento. La data di fattura non è la data di pagamento.",
    },
    {
      title: "Limite di revisioni e prezzo di un round extra",
      body: "Definisci un round come un unico insieme di note e prezzo il successivo prima che venga richiesto.",
    },
    {
      title: "Finestra di feedback e percorso di modifica",
      body: "Nomina chi approva, concedi giorni lavorativi per il feedback e dichiara che le nuove richieste sono preventivate per iscritto prima dei lavori.",
    },
  ],
  templatesTitle: "Inizia da un modello",
  templatesLead: "Ogni modello include deliverable contati, esclusioni e una policy di revisione modificabile.",
  toolsTitle: "Strumenti gratuiti per un perimetro onesto",
  toolsLead: "Controlla una bozza, calcola il prezzo o misura il costo dello scope creep — gratis, nel browser.",
  guideTitle: "Guida locale approfondita per {localCountry}",
  guideLead: "Note fiscali, condizioni di pagamento, checklist documentali e strutture di esempio per questo mercato.",
  faqTitle: "Domande di freelance in {localCountry}",
  faqs: [
    {
      q: "Devo quotare i clienti in {localCountry} in {currency}?",
      a: "Nella maggior parte dei casi, sì. Quota in {currency}, scrivi la valuta nella tabella prezzi e dichiara chi paga le commissioni di trasferimento o conversione quando sei pagato dall'estero.",
    },
    {
      q: "Come mostro l'{tax} in una proposta?",
      a: "Mostra subtotale, riga dell'{tax} (o breve nota di esenzione) e totale. Non nascondere l'imposta in un unico numero e non indovinare un'aliquota: confermala con un commercialista.",
    },
    {
      q: "Cosa impedisce a una proposta di diventare lavoro senza fine?",
      a: "Un elenco di deliverable contati, un limite di revisioni con round extra prezzato e una regola di modifica: le nuove richieste sono preventivate per iscritto prima dei lavori.",
    },
  ],
  ctaBuilder: "Crea una proposta",
  ctaTools: "Apri gli strumenti gratuiti",
  ctaTemplates: "Sfoglia i modelli",
  worldwideNote:
    "Spazio di lavoro, modelli e strumenti sono gli stessi ovunque. La localizzazione cambia valuta, linguaggio fiscale e convenzioni — non il prodotto. Cambia paese e lingua quando vuoi; nessun reindirizzamento automatico.",
};

const NL: LocaleCopy = {
  home: "Home",
  switcherLabel: "Land en taal",
  title: "Voorstelsoftware voor freelancers in {localCountry}",
  description:
    "Schrijf klantvoorstellen voor {localCountry}: prijzen in {currency}, {tax} apart vermeld, een getelde scope, mijlpalen en een limiet voor revisierondes. Gratis sjablonen, tools en FAQ.",
  h1: "Voorstellen voor klanten in {localCountry}, geprijsd in {currency}",
  lead: "ScopePilot AI verandert een korte klantbrief in een geprijsd voorstel met getelde deliverables, mijlpalen, een limiet voor revisierondes en een schriftelijke wijzigingsroute. Voor werk in {localCountry} prijs je in {currency}, vermeld je de {tax} als aparte regel en leg je aanbetaling en feedbackvenster vóór de start schriftelijk vast.",
  taxSentence:
    "Vermeld op de factuur het subtotaal, dan de {tax} als aparte regel, dan het totaal. Als er geen {tax} wordt gerekend, schrijf dat dan in plaats van de regel leeg te laten. Bevestig je registratie en tarief bij een boekhouder — algemene informatie, geen fiscaal advies.",
  factsCurrency: "Valuta",
  factsTax: "Belasting op facturen",
  factsLanguage: "Taal",
  factsConventions: "Lokale conventies",
  checklistTitle: "Wat een voorstel voor klanten in {localCountry} moet vermelden",
  checklist: [
    {
      title: "Prijs in {currency} met {tax} apart",
      body: "Subtotaal, de regel voor {tax} of een korte notitie zonder belasting, en totaal. Noem de valuta in de prijstabel, niet alleen mondeling.",
    },
    {
      title: "Getelde deliverables",
      body: "Pagina's, cuts, ontwerpen, posts of rondes — elk met een aantal, zodat de volgende aanvraag ergens heen kan.",
    },
    {
      title: "Aanbetaling en mijlpaalbetalingen",
      body: "Bedrag, vervaldatum en de levering die elke betaling vrijgeeft. Een factuurdatum is geen betaaldatum.",
    },
    {
      title: "Limiet voor revisies en prijs van een extra ronde",
      body: "Definieer één ronde als één geconsolideerde set opmerkingen en prijs de volgende ronde voordat die wordt gevraagd.",
    },
    {
      title: "Feedbackvenster en wijzigingsroute",
      body: "Noem wie goedkeurt, geef werkdagen voor feedback en vermeld dat nieuwe aanvragen schriftelijk worden geprijsd voordat het werk begint.",
    },
  ],
  templatesTitle: "Begin met een sjabloon",
  templatesLead: "Elk sjabloon bevat getelde deliverables, uitsluitingen en een bewerkbaar revisiebeleid.",
  toolsTitle: "Gratis tools die de scope eerlijk houden",
  toolsLead: "Controleer een concept, prijs het werk of tel de kosten van scope creep — gratis, in de browser.",
  guideTitle: "Uitgebreide lokale gids voor {localCountry}",
  guideLead: "Fiscale notities, betalingsvoorwaarden, documentchecklists en voorbeeldstructuren voor deze markt.",
  faqTitle: "Vragen van freelancers in {localCountry}",
  faqs: [
    {
      q: "Moet ik klanten in {localCountry} in {currency} prijzen?",
      a: "In de meeste gevallen ja. Prijs in {currency}, schrijf de valuta in de prijstabel en vermeld wie overboekings- of wisselkosten betaalt wanneer je vanuit een ander land wordt betaald.",
    },
    {
      q: "Hoe vermeld ik de {tax} in een voorstel?",
      a: "Vermeld het subtotaal, de regel voor {tax} (of een korte notitie dat er geen belasting wordt gerekend) en het totaal. Verberg belasting niet in één bedrag en gok geen tarief — bevestig het bij een boekhouder.",
    },
    {
      q: "Wat voorkomt dat een voorstel eindeloos werk wordt?",
      a: "Een lijst met getelde deliverables, een revisielimiet met een geprijsde extra ronde en een wijzigingsregel: nieuwe aanvragen worden schriftelijk geprijsd voordat het werk begint.",
    },
  ],
  ctaBuilder: "Maak een voorstel",
  ctaTools: "Open de gratis tools",
  ctaTemplates: "Bekijk sjablonen",
  worldwideNote:
    "De werkruimte, sjablonen en tools zijn overal hetzelfde. Lokalisatie verandert valuta, fiscale bewoordingen en conventies — niet het product. Wissel land en taal wanneer je wilt; er wordt nooit automatisch doorgestuurd.",
};

export const LOCALE_COPY: Record<string, LocaleCopy> = {
  en: EN, es: ES, de: DE, fr: FR, pt: PT, ar: AR, hi: HI, ur: UR,
  ja: JA, ko: KO, id: ID, it: IT, nl: NL,
};

/** Fixed the stray "と/or" artifact in the Japanese switcher label. */
LOCALE_COPY.ja = { ...JA, switcherLabel: "国と言語" };

export function copyFor(c: CountryLocale): LocaleCopy {
  return LOCALE_COPY[c.language] ?? EN;
}

export function localeVars(c: CountryLocale): Record<string, string> {
  return {
    country: c.name,
    localCountry: c.localName,
    currency: c.currencyLabel,
    currencyCode: c.currencyCode,
    tax: c.taxLabel,
  };
}

export function localizedTitle(c: CountryLocale): string {
  return fill(copyFor(c).title, localeVars(c));
}

export function localizedDescription(c: CountryLocale): string {
  return fill(copyFor(c).description, localeVars(c));
}

/**
 * UI strings for the switcher and locale chrome, by language code.
 * Falls back to English for locales whose language is English.
 */
export function uiStrings(language: string): { switcherLabel: string; home: string } {
  const copy = LOCALE_COPY[language] ?? EN;
  return { switcherLabel: copy.switcherLabel, home: copy.home };
}
