import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'coat'
  | 'blazer'
  | 'knit'
  | 'dress'
  | 'bag'
  | 'scarf'
  | 'shirt'
  | 'sparkles';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-trench',
    title: 'ترنچ میفر',
    icon: 'coat',
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'بارانی دو‌ردیفه گاباردین مدل Mayfair',
        caption: 'الهام‌گرفته از استایل کلاسیک خیابان‌های لندن با کمربند سگک‌دار و ایستایی دقیق.',
        accentLabel: 'کالکشن پاییز',
        targetProductId: 'atoz-mayfair-trench',
        gradientClass: 'from-[#687259] via-[#79836a] to-[#5d664f]',
      },
      {
        id: 'st-1-2',
        headline: 'انتخاب رنگ و سایز در صفحه محصول',
        caption: 'امکان بررسی تنوع رنگ بژ شنی و سبز مریم‌گلی همراه با موجودی نمایشی هر سایز.',
        accentLabel: 'استایل لندن',
        targetProductId: 'atoz-mayfair-trench',
        gradientClass: 'from-[#6d775e] via-[#808a71] to-[#616a54]',
      },
    ],
  },
  {
    id: 'story-blazer',
    title: 'کت Soho',
    icon: 'blazer',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-2-1',
        headline: 'کت تک پشمی سبز مریم‌گلی',
        caption: 'دوخت ساختارمند با دکمه‌های طلایی مات؛ هماهنگ با شلوار پارچه‌ای یا استایل روزمره.',
        accentLabel: 'دوخت اروپایی',
        targetProductId: 'atoz-soho-blazer',
        gradientClass: 'from-[#656f57] via-[#788269] to-[#5d664f]',
      },
    ],
  },
  {
    id: 'story-knit',
    title: 'بافت کشمیر',
    icon: 'knit',
    slides: [
      {
        id: 'st-3-1',
        headline: 'بافت یقه اسکی عاجی Kensington',
        caption: 'بافت کبریتی نرم و سبک، ایده‌آل برای لایه‌پوشی زیر بارانی و پالتو.',
        accentLabel: 'لایه مینیمال',
        targetProductId: 'atoz-kensington-knit',
        gradientClass: 'from-[#6d755f] via-[#7f8771] to-[#636b56]',
      },
    ],
  },
  {
    id: 'story-midi',
    title: 'پیراهن میدی',
    icon: 'dress',
    badge: 'جدید',
    slides: [
      {
        id: 'st-4-1',
        headline: 'پیراهن میدی پیلی‌دار مدل Chelsea',
        caption: 'پارچه ساتن کرپ در طیف شامپاینی و قهوه‌ای اسپرسو با حرکت روان دامن.',
        accentLabel: 'استایل عصرانه',
        targetProductId: 'atoz-chelsea-midi',
        gradientClass: 'from-[#6b705b] via-[#7d826c] to-[#5f6551]',
      },
    ],
  },
  {
    id: 'story-bag',
    title: 'کیف چرم',
    icon: 'bag',
    slides: [
      {
        id: 'st-5-1',
        headline: 'کیف دوشی ساختارمند Belgravia',
        caption: 'ترکیب سبز زیتونی و قهوه‌ای اسپرسو با قفل طلایی برس‌خورده.',
        accentLabel: 'اکسسوری خاص',
        targetProductId: 'atoz-belgravia-bag',
        gradientClass: 'from-[#667058] via-[#79836a] to-[#5e6750]',
      },
    ],
  },
  {
    id: 'story-scarf',
    title: 'روسری ابریشم',
    icon: 'scarf',
    slides: [
      {
        id: 'st-6-1',
        headline: 'روسری ابریشم توییل Regent',
        caption: 'طراحی قاب هندسی در پالت سبز مریم‌گلی، عاجی و طلایی گرم.',
        accentLabel: 'جزئیات ظریف',
        targetProductId: 'atoz-regent-scarf',
        gradientClass: 'from-[#6a745c] via-[#7d876e] to-[#616a54]',
      },
    ],
  },
  {
    id: 'story-shirt',
    title: 'شومیز پاپلین',
    icon: 'shirt',
    slides: [
      {
        id: 'st-7-1',
        headline: 'شومیز کتان Notting Hill',
        caption: 'برش تمیز، پلاک دکمه‌مخفی و پارچه نخی تنفس‌پذیر برای ست‌های چهارفصل.',
        accentLabel: 'پایه کمد کپسولی',
        targetProductId: 'atoz-nottinghill-shirt',
        gradientClass: 'from-[#69725c] via-[#7c856e] to-[#5f6852]',
      },
    ],
  },
  {
    id: 'story-london',
    title: 'استایل لندن',
    icon: 'sparkles',
    slides: [
      {
        id: 'st-8-1',
        headline: 'پالتو پشمی Knightsbridge',
        caption: 'الهام‌گرفته از پوشش پاییزی لندن با کمربند گره‌ای و رنگ زیتونی ماندگار.',
        accentLabel: 'امضای برند',
        targetProductId: 'atoz-knightsbridge-coat',
        gradientClass: 'from-[#687259] via-[#7c866d] to-[#606953]',
      },
    ],
  },
];
