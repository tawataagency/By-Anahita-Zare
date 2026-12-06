import type { CategoryId } from './categories';

import londonHeroImg from '../assets/images/london_fashion_hero_1796558763325.jpg';
import trenchCoatImg from '../assets/images/fashion_trench_coat_1796558763007.jpg';
import sageBlazerImg from '../assets/images/fashion_sage_blazer_1796558763353.jpg';
import knitSweaterImg from '../assets/images/fashion_knit_sweater_1796558763873.jpg';
import midiDressImg from '../assets/images/fashion_midi_dress_1796558763883.jpg';
import leatherBagImg from '../assets/images/fashion_leather_bag_1796558765194.jpg';
import wideTrousersSvg from '../assets/images/product_wide_trousers.svg';
import silkScarfSvg from '../assets/images/product_silk_scarf.svg';
import poplinShirtSvg from '../assets/images/product_poplin_shirt.svg';
import tailoredVestSvg from '../assets/images/product_tailored_vest.svg';
import cashmereWrapSvg from '../assets/images/product_cashmere_wrap.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'atoz-mayfair-trench',
    title: 'بارانی دو‌ردیفه گاباردین مدل Mayfair',
    englishModel: 'A to Z Mayfair Trench Coat',
    brandName: 'A to Z · Anahita Zare',
    categoryId: 'outerwear',
    categoryLabel: 'بارانی و پالتو',
    image: trenchCoatImg,
    gallery: [trenchCoatImg, londonHeroImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'کالکشن لندن',
    bestSellerRank: 1,
    shortDescription:
      'ترنچ‌کت کلاسیک دو‌ردیفه با کمربند سگک‌دار، برش ساختارمند و ایستایی شیک مناسب استایل روزمره و بارانی.',
    fullDescription:
      'مدل نمایشی Mayfair با الهام از ترنچ‌کت‌های کلاسیک خیابان‌های لندن طراحی شده است. یقه پهن قابل تنظیم، دکمه‌های طرح شاخ و کمربند هماهنگ، این بارانی را به قطعه کلیدی کمد کپسولی بانوان تبدیل می‌کند.',
    variants: [
      {
        id: 'mayfair-sand-s',
        label: 'بژ شنی · سایز S (۳۶–۳۸)',
        colorName: 'بژ شنی',
        colorHex: '#cbb89d',
        optionGroupLabel: 'سایز',
        optionValue: 'S (۳۶–۳۸)',
        price: 7850000,
        originalPrice: 8900000,
        stock: 7,
        image: trenchCoatImg,
      },
      {
        id: 'mayfair-sand-m',
        label: 'بژ شنی · سایز M (۳۸–۴۰)',
        colorName: 'بژ شنی',
        colorHex: '#cbb89d',
        optionGroupLabel: 'سایز',
        optionValue: 'M (۳۸–۴۰)',
        price: 7850000,
        originalPrice: 8900000,
        stock: 5,
        image: trenchCoatImg,
      },
      {
        id: 'mayfair-sage-l',
        label: 'سبز مریم‌گلی · سایز L (۴۰–۴۲)',
        colorName: 'سبز مریم‌گلی',
        colorHex: '#5d684c',
        optionGroupLabel: 'سایز',
        optionValue: 'L (۴۰–۴۲)',
        price: 8100000,
        stock: 0,
        image: londonHeroImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'گاباردین کتان-پلی‌استر متراکم با رویه مقاوم در برابر نم' },
      { label: 'فرم و برش', value: 'آزاد استاندارد (Relaxed Tailored) مناسب لایه‌پوشیدن' },
      { label: 'جزئیات بسته شدن', value: 'دو ردیف دکمه طرح شاخ + کمربند و سگک سرآستین' },
      { label: 'قد لباس', value: 'میدی بلند (حدود ۱۱۲ سانتی‌متر در سایز M)' },
      { label: 'نحوه نگهداری', value: 'خشک‌شویی ملایم توصیه می‌شود' },
    ],
    faqs: [
      {
        question: 'آیا این مدل برای پوشیدن روی بافت ضخیم مناسب است؟',
        answer: 'در طراحی نمایشی این مدل، حلقه آستین کمی آزاد در نظر گرفته شده تا به‌راحتی روی شومیز یا بافت متوسط قرار بگیرد.',
      },
      {
        question: 'اطلاعات سایزبندی و قیمت این صفحه واقعی است؟',
        answer: 'این وب‌سایت یک پیش‌نمایش اختصاصی طراحی است و تمامی مشخصات، قیمت‌ها و موجودی‌ها به‌صورت نمونه ثبت شده‌اند.',
      },
    ],
  },
  {
    id: 'atoz-soho-blazer',
    title: 'کت تک ساختارمند پشمی مدل Soho',
    englishModel: 'A to Z Soho Tailored Blazer',
    brandName: 'A to Z · Anahita Zare',
    categoryId: 'tailoring',
    categoryLabel: 'کت و شلوار رسمی',
    image: sageBlazerImg,
    gallery: [sageBlazerImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'کت تک دوخت اروپایی با یقه نوک‌تیز، دکمه‌های طلایی مات و برش خوش‌فرم در ناحیه کمر.',
    fullDescription:
      'کت Soho با رنگ سبز مریم‌گلی برگرفته از پالت برند آناهیتا زارع و جزئیات دکمه طلایی، برای استایل کاری مدرن، قرارهای رسمی و ست‌شدن با شلوار پارچه‌ای یا جین راسته مناسب است.',
    variants: [
      {
        id: 'soho-sage-36',
        label: 'سبز مریم‌گلی · سایز ۳۶',
        colorName: 'سبز مریم‌گلی',
        colorHex: '#6b7556',
        optionGroupLabel: 'سایز',
        optionValue: '۳۶ (Small)',
        price: 5650000,
        originalPrice: 6400000,
        stock: 9,
        image: sageBlazerImg,
      },
      {
        id: 'soho-sage-38',
        label: 'سبز مریم‌گلی · سایز ۳۸',
        colorName: 'سبز مریم‌گلی',
        colorHex: '#6b7556',
        optionGroupLabel: 'سایز',
        optionValue: '۳۸ (Medium)',
        price: 5650000,
        originalPrice: 6400000,
        stock: 6,
        image: sageBlazerImg,
      },
      {
        id: 'soho-espresso-40',
        label: 'زیتونی تیره · سایز ۴۰',
        colorName: 'زیتونی تیره',
        colorHex: '#373e2c',
        optionGroupLabel: 'سایز',
        optionValue: '۴۰ (Large)',
        price: 5850000,
        stock: 4,
        image: sageBlazerImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'ترکیب پشم ظریف و ویسکوز با آستر ساتن هم‌رنگ' },
      { label: 'نوع یقه', value: 'یقه انگلیسی نوک‌تیز (Peak Lapel)' },
      { label: 'جیب و یراق', value: 'دو جیب پاکتی لبه‌دار + دکمه‌های فلزی طلایی مات' },
      { label: 'فصل مناسب', value: 'چهارفصل و پاییز' },
    ],
    faqs: [
      {
        question: 'آیا کت دارای اپل سرشانه است؟',
        answer: 'بله، در الگوی ساختارمند این مدل یک اپل ظریف برای حفظ خط صاف شانه در نظر گرفته شده است.',
      },
    ],
  },
  {
    id: 'atoz-kensington-knit',
    title: 'بافت یقه اسکی کشمیر‌بلند مدل Kensington',
    englishModel: 'A to Z Kensington Ribbed Knit',
    brandName: 'A to Z · Anahita Zare',
    categoryId: 'knitwear',
    categoryLabel: 'بافت و شومیز',
    image: knitSweaterImg,
    gallery: [knitSweaterImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'پلیور بافت کبریتی نرم با یقه اسکی برگردان و سرآستین بلند مناسب لایه‌پوشی زیر پالتو و کت.',
    fullDescription:
      'بافت Kensington در رنگ کرم عاجی لطیف، گرما و سبکی را در کنار بافت عمودی کشیده ترکیب می‌کند و پایه ایده‌آل استایل‌های مینیمال پاییزی و زمستانی است.',
    variants: [
      {
        id: 'kens-ivory-s',
        label: 'عاجی کرم · سایز S',
        colorName: 'عاجی کرم',
        colorHex: '#ece4d4',
        optionGroupLabel: 'سایز',
        optionValue: 'S (۳۶–۳۸)',
        price: 3480000,
        originalPrice: 3950000,
        stock: 12,
        image: knitSweaterImg,
      },
      {
        id: 'kens-ivory-m',
        label: 'عاجی کرم · سایز M',
        colorName: 'عاجی کرم',
        colorHex: '#ece4d4',
        optionGroupLabel: 'سایز',
        optionValue: 'M (۳۸–۴۰)',
        price: 3480000,
        originalPrice: 3950000,
        stock: 8,
        image: knitSweaterImg,
      },
      {
        id: 'kens-sage-l',
        label: 'سبز ملایم · سایز L',
        colorName: 'سبز ملایم',
        colorHex: '#848c75',
        optionGroupLabel: 'سایز',
        optionValue: 'L (۴۰–۴۲)',
        price: 3580000,
        stock: 5,
        image: knitSweaterImg,
      },
    ],
    specs: [
      { label: 'ترکیب الیاف (نمونه)', value: 'پشم مرینوس لطیف و الیاف کشمیر‌مانند ضدحساسیت' },
      { label: 'نوع بافت', value: 'کبریتی عمودی با تراکم متوسط' },
      { label: 'فرم تن‌خور', value: 'نرمال، کمی آزاد در بالاتنه' },
      { label: 'شست‌وشو', value: 'شست‌وشوی دستی با آب سرد و خشک‌کردن روی سطح صاف' },
    ],
    faqs: [
      {
        question: 'آیا یقه اسکی حالت ایستاده دارد یا برگردان است؟',
        answer: 'یقه به صورت برگردان نرم طراحی شده و روی گردن فشار ایجاد نمی‌کند.',
      },
    ],
  },
  {
    id: 'atoz-chelsea-midi',
    title: 'پیراهن میدی پیلی‌دار ساتن مدل Chelsea',
    englishModel: 'A to Z Chelsea Pleated Midi',
    brandName: 'A to Z · Anahita Zare',
    categoryId: 'dresses',
    categoryLabel: 'پیراهن و میدی',
    image: midiDressImg,
    gallery: [midiDressImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'پیراهن میدی با پیلی‌های ظریف عمودی، کمربند هم‌جنس و ریزش ابریشمی در طیف شامپاینی و اسپرسو.',
    fullDescription:
      'Chelsea Midi انتخابی شاخص برای مهمانی‌های عصرانه، گالری‌ها و رویدادهای نیمه‌رسمی است. حرکت روان دامن پیلی‌دار و برش کمر بنددار، جلوه‌ای ظریف و امروزی می‌سازد.',
    variants: [
      {
        id: 'chelsea-champagne-36',
        label: 'شامپاینی اسپرسو · سایز ۳۶',
        colorName: 'شامپاینی اسپرسو',
        colorHex: '#8d735b',
        optionGroupLabel: 'سایز',
        optionValue: '۳۶ (Small)',
        price: 6200000,
        originalPrice: 7100000,
        stock: 6,
        image: midiDressImg,
      },
      {
        id: 'chelsea-champagne-38',
        label: 'شامپاینی اسپرسو · سایز ۳۸',
        colorName: 'شامپاینی اسپرسو',
        colorHex: '#8d735b',
        optionGroupLabel: 'سایز',
        optionValue: '۳۸ (Medium)',
        price: 6200000,
        originalPrice: 7100000,
        stock: 9,
        image: midiDressImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'ساتن کرپ ابریشم‌مانند با درخشش مات' },
      { label: 'طول دامن', value: 'میدی (زیر زانو تا روی ساق)' },
      { label: 'جزئیات', value: 'یقه ایستاده ظریف، آستین کوتاه و کمربند پارچه‌ای' },
      { label: 'بسته شدن', value: 'زیپ مخفی در پشت لباس' },
    ],
    faqs: [
      {
        question: 'آیا نیاز به اتوکشی سنگین دارد؟',
        answer: 'خیر، بخاردهی ملایم از فاصله مناسب برای حفظ فرم پیلی‌ها کافی است.',
      },
    ],
  },
  {
    id: 'atoz-belgravia-bag',
    title: 'کیف دوشی ساختارمند چرم گیاهی مدل Belgravia',
    englishModel: 'A to Z Belgravia Shoulder Bag',
    brandName: 'A to Z · Anahita Zare',
    categoryId: 'accessories',
    categoryLabel: 'کیف و اکسسوری',
    image: leatherBagImg,
    gallery: [leatherBagImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'کیف دستی و دوشی ساختارمند در ترکیب زیتونی و قهوه‌ای اسپرسو با قفل فلزی طلایی برس‌خورده.',
    fullDescription:
      'کیف Belgravia با خطوط معماری تمیز، بند دوشی قابل تنظیم و دسته بالایی خوش‌فرم، هم برای استایل روزمره شهری و هم برای تکمیل ست‌های رسمی طراحی شده است.',
    variants: [
      {
        id: 'belgravia-olive',
        label: 'زیتونی مات / قهوه‌ای اسپرسو',
        colorName: 'زیتونی و اسپرسو',
        colorHex: '#596344',
        optionGroupLabel: 'ابعاد',
        optionValue: '۲۶ × ۱۸ × ۹ سانتی‌متر',
        price: 4950000,
        originalPrice: 5600000,
        stock: 10,
        image: leatherBagImg,
      },
      {
        id: 'belgravia-espresso',
        label: 'قهوه‌ای اسپرسو / یراق طلایی',
        colorName: 'قهوه‌ای اسپرسو',
        colorHex: '#3f3028',
        optionGroupLabel: 'ابعاد',
        optionValue: '۲۶ × ۱۸ × ۹ سانتی‌متر',
        price: 4950000,
        stock: 5,
        image: leatherBagImg,
      },
    ],
    specs: [
      { label: 'متریال رویه (نمونه)', value: 'چرم گیاهی فرآوری‌شده با بافت صاف نیمه‌مات' },
      { label: 'یراق‌آلات', value: 'فلز رنگ طلایی برس‌خورده مقاوم در برابر تغییر رنگ' },
      { label: 'فضای داخلی', value: 'دو بخش مجزا + جیب زیپ‌دار داخلی' },
      { label: 'بند', value: 'بند دوشی قابل جداشدن و تنظیم ارتفاع' },
    ],
    faqs: [
      {
        question: 'آیا کیف به‌صورت دستی هم قابل حمل است؟',
        answer: 'بله، دارای دسته بالایی مجزا و بند بلند کراس‌بادی و دوشی است.',
      },
    ],
  },
  {
    id: 'atoz-knightsbridge-coat',
    title: 'پالتو پشمی کمردار لندن مدل Knightsbridge',
    englishModel: 'A to Z Knightsbridge Wool Coat',
    brandName: 'A to Z · Anahita Zare',
    categoryId: 'outerwear',
    categoryLabel: 'بارانی و پالتو',
    image: londonHeroImg,
    gallery: [londonHeroImg, trenchCoatImg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'پالتو بلند پشمی به رنگ سبز زیتونی مریم‌گلی با یقه انگلیسی پهن و کمربند پارچه‌ای.',
    fullDescription:
      'Knightsbridge با الهام از استایل زمستانی خیابان‌های لندن، گرمای پارچه فوتر پشمی را با برشی کشیده و مدرن ارائه می‌دهد تا روی بافت‌های عاجی و شلوارهای راسته جلوه‌ای خاص بسازد.',
    variants: [
      {
        id: 'knights-sage-36',
        label: 'زیتونی مریم‌گلی · سایز ۳۶',
        colorName: 'زیتونی مریم‌گلی',
        colorHex: '#6c775b',
        optionGroupLabel: 'سایز',
        optionValue: '۳۶ (Small)',
        price: 9400000,
        originalPrice: 10500000,
        stock: 4,
        image: londonHeroImg,
      },
      {
        id: 'knights-sage-38',
        label: 'زیتونی مریم‌گلی · سایز ۳۸',
        colorName: 'زیتونی مریم‌گلی',
        colorHex: '#6c775b',
        optionGroupLabel: 'سایز',
        optionValue: '۳۸ (Medium)',
        price: 9400000,
        stock: 6,
        image: londonHeroImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'فوتر پشمی برس‌خورده با آستر کامل ویسکوز' },
      { label: 'قد پالتو', value: 'بلند (حدود ۱۲۰ سانتی‌متر)' },
      { label: 'بسته شدن', value: 'کمربند گره‌ای هم‌جنس و دکمه‌های مخفی' },
    ],
    faqs: [
      {
        question: 'آیا پالتو آستر کامل دارد؟',
        answer: 'بله، در این مدل نمایشی آستر کامل لغزنده برای پوشیدن راحت روی بافت تعبیه شده است.',
      },
    ],
  },
  {
    id: 'atoz-marylebone-trousers',
    title: 'شلوار پارچه‌ای پیله‌دار فاق‌بلند مدل Marylebone',
    englishModel: 'A to Z Marylebone Wide Trousers',
    brandName: 'A to Z · Anahita Zare',
    categoryId: 'tailoring',
    categoryLabel: 'کت و شلوار رسمی',
    image: wideTrousersSvg,
    gallery: [wideTrousersSvg],
    hasVariants: true,
    bestSellerRank: 7,
    shortDescription:
      'شلوار راسته گشاد فاق‌بلند با پیله جلویی و ریزش تمیز مناسب ست‌شدن با کت تک یا بافت.',
    fullDescription:
      'شلوار Marylebone با خط اتوی مشخص و کمر استاندارد فاق‌بلند، قد پا را کشیده‌تر نشان می‌دهد و در کمد لباس روزمره و اداری بسیار کاربردی است.',
    variants: [
      {
        id: 'mary-charcoal-36',
        label: 'ذغالی مایل به زیتونی · سایز ۳۶',
        colorName: 'ذغالی زیتونی',
        colorHex: '#2a2f26',
        optionGroupLabel: 'سایز',
        optionValue: '۳۶',
        price: 3650000,
        stock: 11,
        image: wideTrousersSvg,
      },
      {
        id: 'mary-charcoal-38',
        label: 'ذغالی مایل به زیتونی · سایز ۳۸',
        colorName: 'ذغالی زیتونی',
        colorHex: '#2a2f26',
        optionGroupLabel: 'سایز',
        optionValue: '۳۸',
        price: 3650000,
        stock: 9,
        image: wideTrousersSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'کرپ مازراتی لطیف و بدون آبرفت' },
      { label: 'فرم پاچه', value: 'گشاد راسته (Wide-Leg)' },
      { label: 'کمر', value: 'فاق بلند دارای پل کمربند و دو جیب بغل' },
    ],
    faqs: [],
  },
  {
    id: 'atoz-regent-scarf',
    title: 'روسری ابریشم توییل طرح کلاسیک مدل Regent',
    englishModel: 'A to Z Regent Silk Twill Scarf',
    brandName: 'A to Z · Anahita Zare',
    categoryId: 'accessories',
    categoryLabel: 'کیف و اکسسوری',
    image: silkScarfSvg,
    gallery: [silkScarfSvg],
    hasVariants: false,
    isSpecialOffer: true,
    bestSellerRank: 8,
    shortDescription:
      'روسری قواره ۹۰ با حاشیه مریم‌گلی و خطوط طلایی الهام‌گرفته از طراحی کلاسیک اروپایی.',
    fullDescription:
      'روسری Regent با ترکیب رنگ عاجی، سبز مریم‌گلی و نوارهای طلایی گرم، تکمیل‌کننده مینیمال برای بستن روی سر، دور گردن یا دسته کیف دستی است.',
    variants: [
      {
        id: 'regent-90',
        label: 'عاجی و سبز مریم‌گلی · ۹۰×۹۰',
        colorName: 'عاجی و مریم‌گلی',
        colorHex: '#5d684c',
        optionGroupLabel: 'قواره',
        optionValue: '۹۰ × ۹۰ سانتی‌متر',
        price: 1950000,
        originalPrice: 2300000,
        stock: 18,
        image: silkScarfSvg,
      },
    ],
    specs: [
      { label: 'جنس (نمونه)', value: 'ابریشم توییل با لبه دست‌دوز ظریف' },
      { label: 'ابعاد', value: '۹۰ × ۹۰ سانتی‌متر' },
      { label: 'طراحی', value: 'قاب هندسی مینیمال در پالت برند آناهیتا زارع' },
    ],
    faqs: [],
  },
  {
    id: 'atoz-nottinghill-shirt',
    title: 'شومیز پاپلین دکمه‌مخفی مدل Notting Hill',
    englishModel: 'A to Z Notting Hill Poplin Shirt',
    brandName: 'A to Z · Anahita Zare',
    categoryId: 'knitwear',
    categoryLabel: 'بافت و شومیز',
    image: poplinShirtSvg,
    gallery: [poplinShirtSvg],
    hasVariants: true,
    bestSellerRank: 9,
    shortDescription:
      'پیراهن شومیز کتان پاپلین سفید آهاردار با پلاک دکمه مخفی و مچ کلاسیک.',
    fullDescription:
      'شومیز Notting Hill قطعه پایه هر استایل مدرن است؛ از پوشیدن زیر کت Soho گرفته تا ست‌کردن آزاد با شلوارهای فاق‌بلند در روزهای آفتابی.',
    variants: [
      {
        id: 'notting-white-s',
        label: 'سفید خالص · سایز S',
        colorName: 'سفید خالص',
        colorHex: '#f8f7f3',
        optionGroupLabel: 'سایز',
        optionValue: 'S (۳۶–۳۸)',
        price: 2790000,
        stock: 14,
        image: poplinShirtSvg,
      },
      {
        id: 'notting-white-m',
        label: 'سفید خالص · سایز M',
        colorName: 'سفید خالص',
        colorHex: '#f8f7f3',
        optionGroupLabel: 'سایز',
        optionValue: 'M (۳۸–۴۰)',
        price: 2790000,
        stock: 10,
        image: poplinShirtSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'پاپلین نخی ۱۰۰٪ با بافت متراکم و تنفس‌پذیر' },
      { label: 'بسته شدن', value: 'پلاک دکمه‌مخفی و دکمه یقه طلایی ظریف' },
      { label: 'تن‌خور', value: 'کمی رها با درزهای کناری تمیز' },
    ],
    faqs: [],
  },
  {
    id: 'atoz-bloomsbury-vest',
    title: 'جلیقه کتی یقه انگلیسی مدل Bloomsbury',
    englishModel: 'A to Z Bloomsbury Tailored Vest',
    brandName: 'A to Z · Anahita Zare',
    categoryId: 'tailoring',
    categoryLabel: 'کت و شلوار رسمی',
    image: tailoredVestSvg,
    gallery: [tailoredVestSvg],
    hasVariants: false,
    shortDescription:
      'جلیقه کتی خوش‌دوخت با برش کمر و دکمه‌های طلایی مات، ایده‌آل برای ست‌شدن با شومیز و شلوار.',
    fullDescription:
      'جلیقه Bloomsbury در رنگ سبز مریم‌گلی امضای برند طراحی شده تا به‌تنهایی یا روی شومیز پاپلین جلوه‌ای ساختارمند و امروزی بسازد.',
    variants: [
      {
        id: 'blooms-sage-38',
        label: 'سبز مریم‌گلی · سایز استاندارد (۳۶ تا ۴۰)',
        colorName: 'سبز مریم‌گلی',
        colorHex: '#5d684c',
        optionGroupLabel: 'سایز',
        optionValue: 'استاندارد (۳۶–۴۰)',
        price: 3850000,
        originalPrice: 4300000,
        stock: 7,
        image: tailoredVestSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'فستونی سبک و خوش‌ایست' },
      { label: 'جزئیات', value: 'سه دکمه طلایی مات و دو جیب نما' },
    ],
    faqs: [],
  },
  {
    id: 'atoz-hydepark-wrap',
    title: 'شال بافت پاییزی حاشیه‌دار مدل Hyde Park',
    englishModel: 'A to Z Hyde Park Cashmere Wrap',
    brandName: 'A to Z · Anahita Zare',
    categoryId: 'accessories',
    categoryLabel: 'کیف و اکسسوری',
    image: cashmereWrapSvg,
    gallery: [cashmereWrapSvg],
    hasVariants: false,
    shortDescription:
      'شال پاییزی عریض در ترکیب شنی و مریم‌گلی با ریشه‌های لطیف برای تکمیل استایل پالتو.',
    fullDescription:
      'Hyde Park Wrap یک لایه گرم و لطیف برای روزهای خنک است که به زیبایی روی بارانی Mayfair یا پالتو Knightsbridge می‌نشیند.',
    variants: [
      {
        id: 'hyde-sand-sage',
        label: 'شنی و مریم‌گلی · ۲۰۰×۷۰',
        colorName: 'شنی و مریم‌گلی',
        colorHex: '#d9d3c3',
        optionGroupLabel: 'ابعاد',
        optionValue: '۲۰۰ × ۷۰ سانتی‌متر',
        price: 1680000,
        stock: 15,
        image: cashmereWrapSvg,
      },
    ],
    specs: [
      { label: 'ترکیب الیاف (نمونه)', value: 'اکریلیک نرم کشمیر‌تاچ و پشم ظریف' },
      { label: 'ابعاد', value: '۲۰۰ × ۷۰ سانتی‌متر' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
