import londonHeroImg from '../assets/images/london_fashion_hero_1796558763325.jpg';
import sageBlazerImg from '../assets/images/fashion_sage_blazer_1796558763353.jpg';
import knitSweaterImg from '../assets/images/fashion_knit_sweater_1796558763873.jpg';
import leatherBagImg from '../assets/images/fashion_leather_bag_1796558765194.jpg';

export interface MagazineArticle {
  id: string;
  title: string;
  excerpt: string;
  content: string[];
  author: string;
  dateLabel: string;
  readTime: string;
  image: string;
  featured?: boolean;
}

export const MAGAZINE_ARTICLES: MagazineArticle[] = [
  {
    id: 'art-london-layering',
    title: 'راهنمای استایل لایه‌ای لندن؛ از بارانی گاباردین تا بافت کشمیر',
    excerpt:
      'چطور با چند قطعه کلیدی و پالت رنگی مریم‌گلی، کرم و اسپرسو یک کمد کپسولی چهارفصل بسازیم؟',
    content: [
      'راز جذابیت پوشش خیابانی لندن در لایه‌پوشی هوشمندانه و انتخاب پارچه‌هایی است که در عین سادگی، ایستایی و بافت مشخصی دارند.',
      'ترکیب یک بافت یقه اسکی عاجی با بارانی گاباردین بژ یا پالتو پشمی زیتونی، ضمن حفظ گرما، خط عمودی کشیده‌تری در استایل ایجاد می‌کند.',
      'افزودن یک کیف ساختارمند با یراق طلایی ملایم، استایل روزمره را بدون اغراق به سطحی شیک و امروزی ارتقا می‌دهد.',
    ],
    author: 'تحریریه مد آناهیتا زارع',
    dateLabel: 'آذر ۱۴۰۵',
    readTime: '۵ دقیقه',
    image: londonHeroImg,
    featured: true,
  },
  {
    id: 'art-blazer-styling',
    title: 'چطور کت تک ساختارمند را برای استایل روزمره و رسمی ست کنیم؟',
    excerpt: 'اصول انتخاب سایز سرشانه، رنگ سبز مریم‌گلی و هماهنگی با شلوارهای فاق‌بلند.',
    content: [
      'در انتخاب کت تک، نقطه تلاقی دوخت آستین با سرشانه مهم‌ترین شاخص خوش‌فرم‌بودن لباس است. سرشانه نه باید آویزان باشد و نه حرکت دست را محدود کند.',
      'کت‌های سبز مریم‌گلی به‌خوبی با رنگ‌های کرم عاجی، سفید پاپلین، قهوه‌ای اسپرسو و ذغالی ترکیب می‌شوند و جایگزینی خاص برای رنگ‌های تکراری هستند.',
    ],
    author: 'استودیو استایل A to Z',
    dateLabel: 'آبان ۱۴۰۵',
    readTime: '۴ دقیقه',
    image: sageBlazerImg,
  },
  {
    id: 'art-knitwear-care',
    title: 'اصول نگهداری از بافت‌های پشمی و کشمیر در فصل سرد',
    excerpt: 'روش شست‌وشو، خشک‌کردن و تاکردن صحیح برای جلوگیری از پرزدهی و تغییر فرم یقه.',
    content: [
      'بافت‌های ظریف را پس از شست‌وشوی ملایم با آب سرد، هرگز از چوب‌لباسی آویزان نکنید؛ وزن آب باعث کشیده‌شدن شانه و یقه می‌شود.',
      'پهن‌کردن لباس روی حوله خشک در سطح صاف و نگهداری به‌صورت تاشده در کمد، فرم کبریتی بافت را برای فصل‌های متوالی حفظ می‌کند.',
    ],
    author: 'تحریریه مد آناهیتا زارع',
    dateLabel: 'آبان ۱۴۰۵',
    readTime: '۴ دقیقه',
    image: knitSweaterImg,
  },
  {
    id: 'art-bag-palette',
    title: 'انتخاب کیف ساختارمند هماهنگ با پالت رنگی خنثی و مریم‌گلی',
    excerpt: 'چرا ترکیب زیتونی مات و اسپرسو در کنار یراق طلایی در تمام فصل‌ها کاربردی است.',
    content: [
      'کیف‌هایی با بدنه ساختارمند حتی زمانی که پر نیستند فرم خود را حفظ می‌کنند و در کنار بارانی، کت تک یا پیراهن میدی هارمونی تمیزی می‌سازند.',
    ],
    author: 'استودیو استایل A to Z',
    dateLabel: 'مهر ۱۴۰۵',
    readTime: '۳ دقیقه',
    image: leatherBagImg,
  },
];
