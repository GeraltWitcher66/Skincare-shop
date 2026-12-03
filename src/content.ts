// Every string, product and seed record the store shows lives in this file.
// Edit here to rebrand; components only read from it.

export const brand = {
  name: 'دیولب',
  tagline: 'اول پوست آرام، بعد درخشش.',
  email: 'hello@dewlab.example',
  currency: 'IRT',
  freeShippingFrom: 2000000,
  promo: { code: 'DEW10', percent: 10 },
}

/**
 * Photography. Every image the store shows goes through this one constant:
 * swap a path for your own file in public/images/ (or a CDN URL). Remove an
 * entry and that spot falls back to an SVG still life, so nothing breaks.
 * Product shots are transparent cut-outs; the hero keeps the model right of
 * centre so the copy on the left stays readable.
 */
const productSlugs = [
  'centella-ampoule-foam', 'calming-toner-pads', 'centella-facial-serum', 'barrier-recovery-gel',
  'rice-milk-cleansing-balm', 'dew-milk-toner', 'blemish-clearing-serum', 'vitamin-c-glow-drops',
  'peptide-eye-balm', 'cica-sleeping-mask', 'daily-sheer-spf', 'rose-water-mist',
]
export const PHOTOS: { hero?: string; about?: string; avatars: string[]; products: Record<string, string | undefined> } = {
  hero: '/images/hero.webp',
  about: '/images/about.webp',
  /** Review and community avatars. Use real customer photos only with consent. */
  avatars: [1, 2, 3, 4].map((n) => `/images/avatar-${n}.webp`),
  products: Object.fromEntries(productSlugs.map((s) => [s, `/images/${s}.webp`])),
}

export const nav = [
  { label: 'آزمایشگاه ما', to: '/about' },
  { label: 'تماس با ما', to: '/contact' },
  { label: 'محصولات', to: '/shop' },
  { label: 'تست پوست', to: '/quiz' },
]

export const hero = {
  title: ['شبنم هر روز،', 'درخشش ماندگار'],
  body: 'سرم‌ها و بالم‌های ساخت دسته‌های کوچک، بر پایهٔ سنتلا، سرامید و هیچ ماده‌ای که نیاز به فرهنگ لغت داشته باشد. اول پوست آرام، بعد درخشش.',
  community: { value: '۴۸۰ هزار +', label: 'روتینی که با تست پوست ساخته شده' },
  featured: 'barrier-recovery-gel',
  cards: ['centella-ampoule-foam', 'calming-toner-pads', 'centella-facial-serum'],
}

export type ArtKind = 'dropper' | 'tube' | 'jar' | 'pump' | 'pads' | 'mist' | 'stick'
export type Category = 'پاک‌کننده' | 'تونر' | 'درمان' | 'مرطوب‌کننده' | 'محافظ'
export type Concern = 'قرمزی' | 'خشکی' | 'جوش' | 'کدری' | 'چین‌وچروک'
export type SkinType = 'خشک' | 'چرب' | 'مختلط' | 'حساس' | 'نرمال'

export interface Art {
  kind: ArtKind
  /** Liquid or cream colour. */
  fill: string
  /** Cap, collar or pump colour. */
  cap: string
  /** Container colour (glass bottles ignore it). */
  body?: string
}

export interface Size {
  label: string
  oz: string
  price: number
}

export interface Product {
  slug: string
  name: string
  category: Category
  concerns: Concern[]
  skinTypes: SkinType[]
  sizes: Size[]
  rating: number
  reviews: number
  badge?: string
  short: string
  description: string
  ingredients: { name: string; role: string }[]
  howTo: string
  fullIngredients: string
  art: Art
  step: number
}

export const products: Product[] = [
  {
    slug: 'centella-ampoule-foam',
    name: 'فوم شویندهٔ آمپول سنتلا',
    category: 'پاک‌کننده',
    concerns: ['قرمزی', 'جوش'],
    skinTypes: ['حساس', 'چرب', 'مختلط', 'نرمال'],
    sizes: [
      { label: '۱۲۵ میلی‌لیتر', oz: '۴٫۲ اونس', price: 890000 },
      { label: '۲۵۰ میلی‌لیتر', oz: '۸٫۴ اونس', price: 1450000 },
    ],
    rating: 4.8,
    reviews: 2184,
    badge: 'پرفروش‌ترین',
    short: 'فوم نرم با pH پایین که ضدآفتاب را پاک می‌کند، بدون حس خشکی.',
    description:
      'از پایهٔ آمپول سنتلا زده شده و با pH ۵٫۵ کامل آبکشی می‌شود. سورفکتانت‌های آمینواسیدی ضدآفتاب و چربی اضافه را برمی‌دارند و مادکاسوزاید پوست واکنشی را آرام نگه می‌دارد.',
    ingredients: [
      { name: 'سنتلا آسیاتیکا', role: 'قرمزیِ قابل مشاهده را آرام می‌کند' },
      { name: 'شوینده‌های آمینواسیدی', role: 'چربی را پاک می‌کنند بدون این‌که پوست را لخت کنند' },
      { name: 'پانتنول', role: 'آب را در سد دفاعی پوست نگه می‌دارد' },
    ],
    howTo: 'به اندازهٔ یک نخود را با دست‌های خیس فوم کنید. سی ثانیه ماساژ دهید و با آب ولرم آبکشی کنید. صبح و شب.',
    fullIngredients:
      'Water, Centella Asiatica Extract, Glycerin, Sodium Cocoyl Glycinate, Coco-Betaine, Panthenol, Madecassoside, Asiaticoside, Allantoin, Citric Acid, 1,2-Hexanediol.',
    art: { kind: 'tube', fill: '#c9a46a', cap: '#f3efe9', body: '#d6b98a' },
    step: 1,
  },
  {
    slug: 'calming-toner-pads',
    name: 'پدهای آرام‌بخش تونر',
    category: 'تونر',
    concerns: ['قرمزی', 'کدری'],
    skinTypes: ['حساس', 'خشک', 'مختلط', 'نرمال'],
    sizes: [{ label: '۷۰ پد', oz: '۱۷۰ میلی‌لیتر', price: 490000 }],
    rating: 4.7,
    reviews: 1406,
    short: 'پدهای نرم و برجسته، آغشته به اسانس سنتلا و PHA.',
    description:
      'پد پنبه‌ای دوطرفه: روی برجسته با PHA ملایم پوسته‌های کدر را برمی‌دارد و روی صاف یک اسانس خنک روی پوست می‌گذارد. یک پد را سه دقیقه روی گونه‌های داغ بگذارید تا مثل ماسک کوچک عمل کند.',
    ingredients: [
      { name: 'گلوکونولاکتون (PHA)', role: 'پوست را صیقل می‌دهد بی‌آن‌که بسوزاند' },
      { name: 'آب برگ سنتلا', role: 'پوست برافروخته را آرام می‌کند' },
      { name: 'هیالورونیک اسید', role: 'با آب پوست را پر می‌کند' },
    ],
    howTo: 'بعد از شست‌وشو، روی برجسته را روی صورت بکشید و سپس روی صاف را روی نقاط قرمز فشار دهید. درب را محکم ببندید.',
    fullIngredients:
      'Centella Asiatica Leaf Water, Butylene Glycol, Gluconolactone, Glycerin, Sodium Hyaluronate, Betaine, Allantoin, Panthenol, Ethylhexylglycerin.',
    art: { kind: 'pads', fill: '#efe2c4', cap: '#f7f5f2', body: '#eadcbd' },
    step: 2,
  },
  {
    slug: 'centella-facial-serum',
    name: 'سرم صورت سنتلا آسیاتیکا',
    category: 'درمان',
    concerns: ['قرمزی', 'جوش', 'خشکی'],
    skinTypes: ['حساس', 'چرب', 'مختلط', 'خشک', 'نرمال'],
    sizes: [
      { label: '۵۵ میلی‌لیتر', oz: '۱٫۸۵ اونس', price: 1290000 },
      { label: '۱۰۰ میلی‌لیتر', oz: '۳٫۴ اونس', price: 2050000 },
    ],
    rating: 4.9,
    reviews: 3920,
    badge: 'برندهٔ جایزه',
    short: 'سرم طلایی امضای ما: ۷۲٪ سنتلا برای پوستی آرام و یکدست.',
    description:
      'سرمی که دیولب با آن شروع شد. هفتاد و دو درصد عصارهٔ سنتلا، در دسته‌های کوچک و با پرس سرد، با کمی اسکوالان تا مثل یک لایهٔ نازک جذب شود، نه مثل یک فیلم. بیشتر افراد در کمتر از یک هفته پوست آرام‌تری می‌بینند.',
    ingredients: [
      { name: 'عصارهٔ سنتلا ۷۲٪', role: 'آرام می‌کند و ترمیم را حمایت می‌کند' },
      { name: 'اسکوالان', role: 'روغنی سبک و شبیه به چربی طبیعی پوست' },
      { name: 'نیاسینامید ۲٪', role: 'رنگ پوست و منافذ را یکدست می‌کند' },
    ],
    howTo: 'بعد از تونر، سه یا چهار قطره را روی پوست فشار دهید؛ صبح و شب. بعد مرطوب‌کننده و در روز ضدآفتاب بزنید.',
    fullIngredients:
      'Centella Asiatica Extract (72%), Water, Niacinamide, Squalane, Glycerin, Madecassoside, Asiatic Acid, Madecassic Acid, Sodium Hyaluronate, Tocopherol.',
    art: { kind: 'dropper', fill: '#d8a13c', cap: '#c8923c' },
    step: 3,
  },
  {
    slug: 'barrier-recovery-gel',
    name: 'ژل‌کرم ترمیم‌کنندهٔ پوست',
    category: 'مرطوب‌کننده',
    concerns: ['خشکی', 'قرمزی'],
    skinTypes: ['حساس', 'خشک', 'مختلط', 'نرمال'],
    sizes: [{ label: '۷۵ میلی‌لیتر', oz: '۲٫۵ اونس', price: 980000 }],
    rating: 4.8,
    reviews: 2766,
    badge: 'جدید',
    short: 'ژل‌کرم سرامیدی سبک که مثل آب حس می‌شود و تمام روز می‌ماند.',
    description:
      'سه سرامید، کلسترول و اسیدهای چرب با همان نسبتی که پوست خودش می‌سازد، در یک ژل خنک. سریع جذب می‌شود، زیر آرایش خوب می‌نشیند و نواحی خشک و پوسته‌پوسته را تا شب راحت نگه می‌دارد.',
    ingredients: [
      { name: 'کمپلکس سرامید', role: 'سد رطوبتی پوست را بازسازی می‌کند' },
      { name: 'بتاگلوکان', role: 'آرام می‌کند و آبرسانی می‌کند' },
      { name: 'عصارهٔ کالوس سیکا', role: 'ترمیم شبانه را حمایت می‌کند' },
    ],
    howTo: 'به اندازهٔ یک بند انگشت، شب‌ها به‌عنوان آخرین مرحله یا صبح‌ها پیش از ضدآفتاب، روی صورت و گردن پخش کنید.',
    fullIngredients:
      'Water, Glycerin, Squalane, Ceramide NP, Ceramide AP, Ceramide EOP, Cholesterol, Beta-Glucan, Centella Asiatica Callus Culture Extract, Carbomer, Tromethamine.',
    art: { kind: 'jar', fill: '#f2ece2', cap: '#e9e4dd', body: '#f5f2ee' },
    step: 4,
  },
  {
    slug: 'rice-milk-cleansing-balm',
    name: 'بالم پاک‌کنندهٔ شیر برنج',
    category: 'پاک‌کننده',
    concerns: ['کدری', 'خشکی'],
    skinTypes: ['خشک', 'نرمال', 'مختلط'],
    sizes: [{ label: '۱۰۰ میلی‌لیتر', oz: '۳٫۴ اونس', price: 690000 }],
    rating: 4.6,
    reviews: 842,
    short: 'آرایش ماندگار را به شیر تبدیل می‌کند و پاک آبکشی می‌شود.',
    description:
      'بالمی شبیه شربت با روغن سبوس برنج و روغن کاملیا که با آب شیری می‌شود. ریمل و ضدآفتاب را در یک مرحله برمی‌دارد و پوست را نرم می‌گذارد، نه کشیده.',
    ingredients: [
      { name: 'روغن سبوس برنج', role: 'آرایش و ضدآفتاب را حل می‌کند' },
      { name: 'روغن دانهٔ کاملیا', role: 'پوست را نرم نگه می‌دارد' },
      { name: 'ویتامین E', role: 'مراقبت آنتی‌اکسیدانی' },
    ],
    howTo: 'یک اسکوپ را روی پوست خشک ماساژ دهید، کمی آب اضافه کنید تا شیر شود و آبکشی کنید. بعد با فوم شوینده ادامه دهید.',
    fullIngredients: 'Oryza Sativa Bran Oil, Camellia Japonica Seed Oil, PEG-20 Glyceryl Triisostearate, Polyethylene, Tocopherol, Oryza Sativa Extract.',
    art: { kind: 'jar', fill: '#f4ead6', cap: '#d7c3a1', body: '#f8f3ea' },
    step: 1,
  },
  {
    slug: 'dew-milk-toner',
    name: 'تونر شیری شبنم',
    category: 'تونر',
    concerns: ['خشکی', 'چین‌وچروک'],
    skinTypes: ['خشک', 'نرمال', 'حساس'],
    sizes: [{ label: '۱۵۰ میلی‌لیتر', oz: '۵ اونس', price: 590000 }],
    rating: 4.7,
    reviews: 1188,
    short: 'تونر-اسانسی شیری که مثل یک لوسیون سبک لایه می‌شود.',
    description:
      'پنج وزن مولکولی هیالورونیک اسید و لیپیدهای جو در یک تونر شیری. در روزهای خشک دو یا سه لایه بزنید تا آن درخشندگی شیشه‌ای صبحگاهی را بگیرید.',
    ingredients: [
      { name: 'پنج هیالورونیک اسید', role: 'در هر عمقی آبرسانی می‌کند' },
      { name: 'لیپیدهای جو', role: 'پوست کشیده را راحت می‌کند' },
      { name: 'پپتیدها', role: 'چین‌وچروک ریز را نرم می‌کنند' },
    ],
    howTo: 'به اندازهٔ یک سکه را با کف دست روی پوست بزنید. تا سه بار تکرار کنید.',
    fullIngredients: 'Water, Glycerin, Avena Sativa Kernel Extract, Sodium Hyaluronate, Hydrolyzed Hyaluronic Acid, Palmitoyl Tripeptide-1, Squalane, Allantoin.',
    art: { kind: 'pump', fill: '#f3eee6', cap: '#1d1a17', body: '#efe8de' },
    step: 2,
  },
  {
    slug: 'blemish-clearing-serum',
    name: 'سرم شفاف‌کنندهٔ بید',
    category: 'درمان',
    concerns: ['جوش'],
    skinTypes: ['چرب', 'مختلط'],
    sizes: [{ label: '۳۰ میلی‌لیتر', oz: '۱ اونس', price: 650000 }],
    rating: 4.5,
    reviews: 964,
    short: '۲٪ سالیسیلیک اسید با چای سبز برای باز نگه‌داشتن منافذ.',
    description:
      'سرمی سبک مثل آب با ۲٪ BHA از پوست بید و پلی‌فنول‌های چای سبز. در چند هفته گرفتگی منافذ را کم می‌کند، بدون آن پوسته‌های خشکی که اسیدهای تندتر می‌گذارند.',
    ingredients: [
      { name: 'سالیسیلیک اسید ۲٪', role: 'داخل منافذ را پاک می‌کند' },
      { name: 'چای سبز', role: 'جوش‌های فعال را آرام می‌کند' },
      { name: 'زینک PCA', role: 'چربی و براقی را متعادل می‌کند' },
    ],
    howTo: 'شب‌ها دو قطره روی پوست تمیز بزنید؛ ابتدا سه شب در هفته. صبح روز بعد حتماً ضدآفتاب بزنید.',
    fullIngredients: 'Water, Salicylic Acid, Camellia Sinensis Leaf Extract, Zinc PCA, Propanediol, Centella Asiatica Extract, Xanthan Gum.',
    art: { kind: 'dropper', fill: '#bfcfb2', cap: '#8fa58a' },
    step: 3,
  },
  {
    slug: 'vitamin-c-glow-drops',
    name: 'قطره‌های درخشش سنجد تلخ',
    category: 'درمان',
    concerns: ['کدری', 'چین‌وچروک'],
    skinTypes: ['نرمال', 'خشک', 'مختلط'],
    sizes: [{ label: '۳۰ میلی‌لیتر', oz: '۳۰ میلی‌لیتر', price: 850000 }],
    rating: 4.7,
    reviews: 1530,
    short: 'ویتامین C پایدار و سنجد تلخ برای درخششی از درون.',
    description:
      'اتیل آسکوربیک اسید تا آخرین قطره اثربخش می‌ماند. سنجد تلخ رنگ کهربایی طبیعی و امگاهایش را اضافه می‌کند تا پوست کدر و خسته، استراحت‌کرده به نظر برسد.',
    ingredients: [
      { name: 'اتیل آسکوربیک اسید ۱۰٪', role: 'رنگ ناهموار را روشن می‌کند' },
      { name: 'روغن سنجد تلخ', role: 'تغذیه می‌کند و درخشش می‌دهد' },
      { name: 'فرولیک اسید', role: 'مراقبت آنتی‌اکسیدانی را تقویت می‌کند' },
    ],
    howTo: 'صبح‌ها بعد از تونر: دو قطره را پیش از مرطوب‌کننده و ضدآفتاب روی پوست فشار دهید.',
    fullIngredients: 'Water, 3-O-Ethyl Ascorbic Acid, Hippophae Rhamnoides Fruit Oil, Ferulic Acid, Glycerin, Tocopherol, Polysorbate 20.',
    art: { kind: 'dropper', fill: '#e8892c', cap: '#b9772f' },
    step: 3,
  },
  {
    slug: 'peptide-eye-balm',
    name: 'بالم دور چشم پپتید',
    category: 'درمان',
    concerns: ['چین‌وچروک', 'خشکی'],
    skinTypes: ['خشک', 'نرمال', 'حساس', 'مختلط'],
    sizes: [{ label: '۱۵ میلی‌لیتر', oz: '۰٫۵ اونس', price: 760000 }],
    rating: 4.6,
    reviews: 611,
    short: 'بالم میله‌ای خنک برای پف و خطوط ریز دور چشم.',
    description:
      'بالمی که با یک حرکت زده می‌شود، با پپتیدهای مس و کافئین. سر فلزی هنگام تماس خنک است، پس صبح‌ها هم پف را کم می‌کند.',
    ingredients: [
      { name: 'پپتیدهای مس', role: 'ظاهر خطوط را صاف می‌کند' },
      { name: 'کافئین', role: 'پف صبحگاهی را کم می‌کند' },
      { name: 'کرهٔ شی', role: 'پوست نازک را نرم می‌کند' },
    ],
    howTo: 'زیر و دور چشم بکشید و بعد با انگشت حلقه‌ای آرام بزنید تا جذب شود.',
    fullIngredients: 'Butyrospermum Parkii Butter, Caprylic/Capric Triglyceride, Copper Tripeptide-1, Caffeine, Candelilla Wax, Tocopherol.',
    art: { kind: 'stick', fill: '#efe4d6', cap: '#cdbca9', body: '#f5efe8' },
    step: 4,
  },
  {
    slug: 'cica-sleeping-mask',
    name: 'ماسک شبانهٔ سیکا',
    category: 'مرطوب‌کننده',
    concerns: ['قرمزی', 'خشکی', 'چین‌وچروک'],
    skinTypes: ['خشک', 'حساس', 'نرمال'],
    sizes: [{ label: '۸۰ میلی‌لیتر', oz: '۲٫۷ اونس', price: 720000 }],
    rating: 4.8,
    reviews: 1077,
    short: 'ماسک شبانهٔ سبزِ مریم‌گلی برای پوستی که روز سختی داشته.',
    description:
      'ژل‌بالمی غنی از سنتلا، درمنه و شی که روتین شب را تا صبح مهر و موم می‌کند. صبح با پوستی بیدار می‌شوید که استراحت‌کرده به نظر می‌رسد و نرم است.',
    ingredients: [
      { name: 'سنتلا و درمنه', role: 'شب را آرام می‌گذرانند' },
      { name: 'کرهٔ شی', role: 'رطوبت را نگه می‌دارد' },
      { name: 'آلانتوئین', role: 'بافت ناهموار را نرم می‌کند' },
    ],
    howTo: 'دو یا سه شب در هفته، یک لایهٔ نازک روی آخرین مرحلهٔ روتین بکشید. صبح آبکشی کنید.',
    fullIngredients: 'Water, Centella Asiatica Extract, Artemisia Vulgaris Extract, Butyrospermum Parkii Butter, Glycerin, Allantoin, Carbomer.',
    art: { kind: 'jar', fill: '#c9d4bf', cap: '#8fa58a', body: '#eef1ea' },
    step: 4,
  },
  {
    slug: 'daily-sheer-spf',
    name: 'ضدآفتاب مایع روزانه SPF 50',
    category: 'محافظ',
    concerns: ['کدری', 'چین‌وچروک', 'قرمزی'],
    skinTypes: ['خشک', 'چرب', 'مختلط', 'حساس', 'نرمال'],
    sizes: [{ label: '۵۰ میلی‌لیتر', oz: '۱٫۷ اونس', price: 650000 }],
    rating: 4.9,
    reviews: 4410,
    badge: 'پرفروش‌ترین',
    short: 'ضدآفتاب شفاف با طیف گستردهٔ SPF 50 و بدون رد سفید.',
    description:
      'ضدآفتابی مایع که روی هر رنگ پوستی محو می‌شود. فیلترهای نسل جدید، سنتلا و نیاسینامید، با پایانی مات و مخملی که زیر آرایش هم خوب می‌نشیند.',
    ingredients: [
      { name: 'فیلترهای طیف گسترده', role: 'SPF 50، PA++++' },
      { name: 'نیاسینامید', role: 'رنگ پوست را یکدست می‌کند' },
      { name: 'عصارهٔ سنتلا', role: 'پوست را آرام نگه می‌دارد' },
    ],
    howTo: 'صبح‌ها به‌عنوان آخرین مرحله، به اندازهٔ دو بند انگشت روی صورت و گردن بزنید. در فضای باز هر دو ساعت تجدید کنید.',
    fullIngredients: 'Water, Dibutyl Adipate, Ethylhexyl Triazone, Bis-Ethylhexyloxyphenol Methoxyphenyl Triazine, Niacinamide, Centella Asiatica Extract, Glycerin.',
    art: { kind: 'tube', fill: '#f2e9dd', cap: '#d3a35a', body: '#faf6f0' },
    step: 5,
  },
  {
    slug: 'rose-water-mist',
    name: 'میست آبرسان گلاب',
    category: 'تونر',
    concerns: ['خشکی', 'کدری'],
    skinTypes: ['خشک', 'نرمال', 'حساس', 'مختلط', 'چرب'],
    sizes: [{ label: '۱۰۰ میلی‌لیتر', oz: '۳٫۴ اونس', price: 450000 }],
    rating: 4.5,
    reviews: 690,
    short: 'میست نرم گلاب و گلیسیرین برای تازگی وسط روز.',
    description:
      'گلاب تقطیرشده با بخار، کمی گلیسیرین و پانتنول. روی آرایش، بعد از یک سفر، یا بین لایه‌های سرم بزنید تا پوست راحت‌تر جذب کند.',
    ingredients: [
      { name: 'گلاب', role: 'تازه می‌کند و نرم می‌کند' },
      { name: 'گلیسیرین', role: 'رطوبت را جذب می‌کند' },
      { name: 'پانتنول', role: 'آرامش می‌دهد' },
    ],
    howTo: 'هر وقت پوست حس کشیدگی کرد، از فاصلهٔ بیست سانتی‌متری با چشمان بسته اسپری کنید.',
    fullIngredients: 'Rosa Damascena Flower Water, Glycerin, Panthenol, Propanediol, Allantoin, Ethylhexylglycerin.',
    art: { kind: 'mist', fill: '#f0d6cf', cap: '#e8e2dc' },
    step: 2,
  },
]

export const categories: Category[] = ['پاک‌کننده', 'تونر', 'درمان', 'مرطوب‌کننده', 'محافظ']
export const concerns: Concern[] = ['قرمزی', 'خشکی', 'جوش', 'کدری', 'چین‌وچروک']
export const skinTypes: SkinType[] = ['خشک', 'چرب', 'مختلط', 'حساس', 'نرمال']

export const sortOptions = [
  { value: 'featured', label: 'پیشنهاد ما' },
  { value: 'rating', label: 'بالاترین امتیاز' },
  { value: 'price-asc', label: 'قیمت، از کم به زیاد' },
  { value: 'price-desc', label: 'قیمت، از زیاد به کم' },
] as const

export const bySlug = (slug: string) => products.find((p) => p.slug === slug)

export interface Review {
  id: string
  product: string
  name: string
  rating: number
  title: string
  body: string
  skinType: SkinType
  date: string
  /** Index into PHOTOS.avatars. */
  avatar?: number
}

export const seedReviews: Review[] = [
  { id: 'r1', product: 'centella-facial-serum', name: 'مایا ر.', rating: 5, title: 'قرمزی‌ام بالاخره آرام شد', body: 'دو هفته گذشته و گونه‌هایم آرام‌ترین حالت چند سال اخیرشان را دارند. سریع جذب می‌شود و با ضدآفتاب هم کنار می‌آید.', skinType: 'حساس', date: '2026-10-21', avatar: 0 },
  { id: 'r2', product: 'centella-facial-serum', name: 'جونا ک.', rating: 5, title: 'سبک و طلایی', body: 'فکر می‌کردم روی پوست من چرب شود، اما کاملاً جذب می‌شود. صبح و شب استفاده می‌کنم.', skinType: 'چرب', date: '2026-10-02', avatar: 1 },
  { id: 'r3', product: 'centella-facial-serum', name: 'پریا س.', rating: 4, title: 'عالی، کاش بزرگ‌تر بود', body: 'بافت فوق‌العاده‌ای دارد، یک بطری را در شش هفته تمام می‌کنم. دفعهٔ بعد ۱۰۰ میلی‌لیتری می‌خرم.', skinType: 'مختلط', date: '2026-09-14', avatar: 3 },
  { id: 'r4', product: 'barrier-recovery-gel', name: 'النا م.', rating: 5, title: 'پوسته‌های زمستانی‌ام را درمان کرد', body: 'سبک و خنک است اما به‌طور عجیبی تمام روز می‌ماند. پوسته‌های دور بینی‌ام رفع شد.', skinType: 'خشک', date: '2026-10-30', avatar: 2 },
  { id: 'r5', product: 'centella-ampoule-foam', name: 'سام ت.', rating: 5, title: 'ملایم اما کامل', body: 'ضدآفتاب مینرال را پاک می‌کند بدون این‌که صورتم کشیده شود. مقدار کمش زیاد کار می‌کند.', skinType: 'حساس', date: '2026-10-11', avatar: 1 },
  { id: 'r6', product: 'daily-sheer-spf', name: 'آما ا.', rating: 5, title: 'روی پوست تیره هم رد سفید ندارد', body: 'بالاخره یک SPF 50 که روی من هیچ اثری نمی‌گذارد. زیر کرم‌پودر هم زیبا می‌نشیند.', skinType: 'نرمال', date: '2026-10-18', avatar: 3 },
  { id: 'r7', product: 'calming-toner-pads', name: 'لنا و.', rating: 4, title: 'بعد از باشگاه عالی است', body: 'بعد از تمرین یک پد روی گونه‌هایم می‌گذارم و قرمزی سریع کم می‌شود.', skinType: 'مختلط', date: '2026-09-29', avatar: 2 },
]

export const testimonials = [
  { quote: 'سرم، قرمزی ده ساله‌ام را در یک ماه آرام کرد. دیگر کانسیلر سبز نمی‌زنم.', name: 'مایا ر.', detail: 'پوست حساس، دو سال با دیولب', avatar: 0 },
  { quote: 'تست پوست به من چهار محصول داد، به‌جای یازده محصولی که داشتم. پوستم هرگز این‌قدر خوب نبوده.', name: 'دنیل پ.', detail: 'پوست مختلط', avatar: 1 },
  { quote: 'ژل‌کرم به‌همراه ضدآفتاب، تمام روتین صبحم شده. درخشان، بدون چربی.', name: 'آما ا.', detail: 'پوست نرمال', avatar: 3 },
]

export const promises = [
  { title: 'آرامش اثبات‌شده', body: 'هر فرمول پیش از عرضه روی پنل پوست حساس تست تکه‌ای می‌شود.' },
  { title: 'دسته‌های کوچک', body: 'در دسته‌های دوهزاری تولید می‌شود تا سرم حداکثر ۹۰ روز بعد از پر شدن به شما برسد.' },
  { title: 'پرشدنی و بازگشتی', body: 'بطری‌های خالی را رایگان پس بفرستید؛ شیشه را تمیز می‌کنیم و دوباره استفاده.' },
  { title: '۶۰ شب آزمون', body: 'اگر برای پوستتان مناسب نبود، حتی بازشده، تا ۶۰ شب پس بدهید.' },
]

export const routineSteps = [
  { step: 1, name: 'پاک‌سازی', body: 'روز را با فوم یا بالم کم‌pH از پوست بردارید.' },
  { step: 2, name: 'تونر', body: 'پوست را متعادل کنید و آماده کنید تا مرحلهٔ بعد را جذب کند.' },
  { step: 3, name: 'درمان', body: 'یک سرم هدفمند برای اصلی‌ترین دغدغه‌تان.' },
  { step: 4, name: 'مرطوب‌کننده', body: 'همه‌چیز را مهر و موم کنید و از سد پوستی حمایت کنید.' },
  { step: 5, name: 'محافظت', body: 'هر صبح ضدآفتاب؛ بهترین قدم ضدپیری که وجود دارد.' },
]

export const quiz = {
  title: 'روتین‌تان را در یک دقیقه پیدا کنید',
  intro: 'چهار سؤال، بدون ثبت‌نام. یک روتین سه تا پنج مرحله‌ای برایتان می‌چینیم و توضیح می‌دهیم چرا هر محصول آنجاست.',
  questions: [
    {
      id: 'type',
      question: 'وسط روز پوستتان چه حالی دارد؟',
      options: [
        { value: 'خشک', label: 'کشیده یا پوسته‌پوسته', hint: 'خشک' },
        { value: 'چرب', label: 'همه‌جایش براق', hint: 'چرب' },
        { value: 'مختلط', label: 'تی‌زون چرب، گونه‌های خشک', hint: 'مختلط' },
        { value: 'نرمال', label: 'راحت و تقریباً متعادل', hint: 'نرمال' },
      ],
    },
    {
      id: 'concern',
      question: 'بیشتر از همه چه چیزی را می‌خواهید تغییر دهید؟',
      options: [
        { value: 'قرمزی', label: 'قرمزی و برافروختگی' },
        { value: 'خشکی', label: 'خشکی و کم‌آبی' },
        { value: 'جوش', label: 'جوش و گرفتگی منافذ' },
        { value: 'کدری', label: 'کدری و رنگ ناهموار' },
        { value: 'چین‌وچروک', label: 'خطوط ریز و بافت پوست' },
      ],
    },
    {
      id: 'sensitive',
      question: 'پوستتان با محصولات جدید می‌سوزد یا خارش می‌گیرد؟',
      options: [
        { value: 'yes', label: 'بله، اغلب' },
        { value: 'sometimes', label: 'گاهی' },
        { value: 'no', label: 'به‌ندرت یا هرگز' },
      ],
    },
    {
      id: 'length',
      question: 'هر صبح چند مرحله می‌خواهید؟',
      options: [
        { value: '3', label: 'سه مرحله، سریع و کوتاه' },
        { value: '5', label: 'پنج مرحله، از روتین لذت می‌برم' },
      ],
    },
  ],
}

export const about = {
  eyebrow: 'آزمایشگاه ما',
  title: 'فرمول‌های ملایم، مثل آشپزخانه ساخته و مثل آزمایشگاه آزمایش‌شده',
  body: 'دیولب در سال ۲۰۱۹ با یک سرم طلایی شروع شد که برای دوستی با پوست واکنشی ساخته شد. امروز تیمی یازده‌نفره هر بطری را در استودیوی ما در پورتلند فرموله، پر و ارسال می‌کند؛ در دسته‌هایی چنان کوچک که بافت هر کدام را می‌توان مزه کرد.',
  stats: [
    { value: '۷۲٪', label: 'سنتلا در سرم امضای ما' },
    { value: '۲٬۰۰۰', label: 'واحد در هر دسته، نه بیشتر' },
    { value: '۹۶٪', label: 'از تست‌کنندگان در ۴ هفته پوست آرام‌تر دیدند' },
  ],
  values: [
    { title: 'مراحل کمتر، بهتر', body: 'ترجیح می‌دهیم چهار محصول داشته باشید که کار می‌کنند، نه دوازده محصول که با هم رقابت می‌کنند.' },
    { title: 'اثبات پیش از ادعا', body: 'هر ادعای روی جعبه به یک مطالعهٔ مستقل پنلی تکیه دارد که با درخواست شما ایمیل می‌کنیم.' },
    { title: 'اول شیشه', body: 'سرم‌ها در شیشهٔ کهربایی ارسال می‌شوند، با برچسب بازگشت رایگان برای پر کردن دوباره.' },
  ],
}

export const contact = {
  title: 'همهٔ پیام‌ها را می‌خوانیم',
  body: 'سؤالی دربارهٔ سفارش، واکنش پوستی یا انتخاب سرم دارید؟ تیم پوست ما در یک روز کاری پاسخ می‌دهد.',
  topics: ['سفارش و ارسال', 'مشاورهٔ محصول', 'مرجوعی', 'فروش عمده', 'موضوع دیگر'],
  details: [
    { label: 'ایمیل', value: 'hello@dewlab.example' },
    { label: 'ساعت پاسخ‌گویی', value: 'دوشنبه تا جمعه، ۹ تا ۱۷' },
    { label: 'استودیو', value: '1120 SE Alder St, Portland, OR' },
  ],
  faq: [
    { q: 'ارسال چقدر طول می‌کشد؟', a: 'سفارش‌ها در یک روز کاری از استودیو خارج می‌شوند و در دو تا پنج روز کاری می‌رسند. سفارش‌های بالای ۲٬۰۰۰٬۰۰۰ تومان رایگان ارسال می‌شوند.' },
    { q: 'محصول بازشده را می‌توانم پس بدهم؟', a: 'بله. آزمون ۶۰ شبه ما محصولات بازشده را هم پوشش می‌دهد. از صفحهٔ سفارش مرجوعی را شروع کنید یا برای ما بنویسید.' },
    { q: 'محصولات در بارداری بی‌خطرند؟', a: 'بیشترشان بله، اما سرم شفاف‌کنندهٔ بید سالیسیلیک اسید دارد. لطفاً با پزشک خود مشورت کنید و فهرست محصولات را برای ما بفرستید.' },
    { q: 'روی حیوانات آزمایش می‌کنید؟', a: 'هرگز. دیولب بدون آزار حیوانات است و هر فرمول وگان است.' },
  ],
}

export const shipping = [
  { id: 'standard', label: 'عادی', detail: '۲ تا ۵ روز کاری', price: 90000 },
  { id: 'express', label: 'پیشتاز', detail: 'روز کاری بعد', price: 180000 },
] as const

export const footer = {
  blurb: 'مراقبت پوستی آرام و اثربخش، در دسته‌های کوچک. ساخته‌شده در پورتلند، ارسال در شیشه.',
  columns: [
    { title: 'فروشگاه', links: [{ label: 'همهٔ محصولات', to: '/shop' }, { label: 'سرم‌ها', to: '/shop?category=درمان' }, { label: 'تست پوست', to: '/quiz' }, { label: 'علاقه‌مندی‌ها', to: '/wishlist' }] },
    { title: 'راهنما', links: [{ label: 'تماس با ما', to: '/contact' }, { label: 'سفارش‌های شما', to: '/orders' }, { label: 'آزمایشگاه ما', to: '/about' }] },
    { title: 'استودیو', links: [{ label: 'راهنمای طراحی', to: '/styleguide' }] },
  ],
  legal: '© ۲۰۲۶ دیولب. فروشگاه نمونه: پرداختی انجام نمی‌شود.',
}

export const newsletter = {
  title: 'یادداشت‌های پوست، ماهی یک بار',
  body: 'دسته‌های جدید، بررسی دقیق مواد و دسترسی زودتر. بدون هرزنامه، هر وقت خواستید لغو کنید.',
}

export const notFound = {
  title: 'این صفحه بخار شد',
  body: 'شاید لینک قدیمی است یا محصول برای همیشه تمام شده. سراغ فروشگاه بروید یا بگذارید تست پوست انتخاب کند.',
}
