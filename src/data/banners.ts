import type { CategoryId } from './categories';

import londonHeroImg from '../assets/images/london_fashion_hero_1796558763325.jpg';
import trenchCoatImg from '../assets/images/fashion_trench_coat_1796558763007.jpg';
import sageBlazerImg from '../assets/images/fashion_sage_blazer_1796558763353.jpg';
import knitSweaterImg from '../assets/images/fashion_knit_sweater_1796558763873.jpg';
import midiDressImg from '../assets/images/fashion_midi_dress_1796558763883.jpg';
import leatherBagImg from '../assets/images/fashion_leather_bag_1796558765194.jpg';
import silkScarfSvg from '../assets/images/product_silk_scarf.svg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-london-edit',
    eyebrow: 'کالکشن پاییز و زمستان A to Z · آناهیتا زارع',
    title: 'استایل لندن با امضای مدرن',
    subtitle: 'بارانی‌های گاباردین، پالتوهای پشمی و برش‌های تمیز اروپایی برای انتخاب‌های خاص تو',
    ctaLabel: 'مشاهده کالکشن پالتو',
    targetProductId: 'atoz-mayfair-trench',
    image: londonHeroImg,
    gradientBg: 'from-[#687259] via-[#7b856c] to-[#8e977f]',
  },
  {
    id: 'slide-soho-tailoring',
    eyebrow: 'دوخت ساختارمند و مینیمال',
    title: 'کت تک پشمی مدل Soho',
    subtitle: 'رنگ سبز مریم‌گلی امضای برند همراه با دکمه‌های طلایی مات و برش خوش‌فرم',
    ctaLabel: 'بررسی کت Soho',
    targetProductId: 'atoz-soho-blazer',
    image: sageBlazerImg,
    gradientBg: 'from-[#656f57] via-[#7a846b] to-[#8d967e]',
  },
  {
    id: 'slide-belgravia-accessories',
    eyebrow: 'اکسسوری‌های دست‌چین',
    title: 'کیف ساختارمند و ابریشم توییل',
    subtitle: 'ترکیب چرم مات، یراق طلایی و پالت خنثی برای تکمیل استایل روزمره و رسمی',
    ctaLabel: 'مشاهده اکسسوری‌ها',
    targetCategory: 'accessories',
    image: leatherBagImg,
    gradientBg: 'from-[#6a735b] via-[#7d876e] to-[#8f9880]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-outerwear',
    tag: 'استایل خیابانی لندن',
    title: 'بارانی و پالتو',
    subtitle: 'ترنچ‌کت و فوتر پشمی',
    categoryId: 'outerwear',
    image: trenchCoatImg,
    surfaceGradient: 'from-[#656f57] via-[#778168] to-[#8a937b]',
  },
  {
    id: 'quad-tailoring',
    tag: 'دوخت کلاسیک مدرن',
    title: 'کت و شلوار رسمی',
    subtitle: 'برش ساختارمند اروپایی',
    categoryId: 'tailoring',
    image: sageBlazerImg,
    surfaceGradient: 'from-[#5e6750] via-[#717b62] to-[#848e75]',
  },
  {
    id: 'quad-knitwear',
    tag: 'گرمای لطیف و مینیمال',
    title: 'بافت و شومیز',
    subtitle: 'کشمیر‌بلند و پاپلین کتان',
    categoryId: 'knitwear',
    image: knitSweaterImg,
    surfaceGradient: 'from-[#6d745f] via-[#7f8771] to-[#919983]',
  },
  {
    id: 'quad-accessories',
    tag: 'جزئیات تکمیل‌کننده',
    title: 'کیف و روسری ابریشم',
    subtitle: 'هماهنگ با پالت مریم‌گلی',
    categoryId: 'accessories',
    image: silkScarfSvg,
    surfaceGradient: 'from-[#636d55] via-[#768067] to-[#89937a]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'c-mayfair', name: 'Mayfair Edit', subtitle: 'ترنچ‌کت و بارانی‌های کلاسیک' },
  { id: 'c-soho', name: 'Soho Tailoring', subtitle: 'کت‌های تک و ست‌های ساختارمند' },
  { id: 'c-chelsea', name: 'Chelsea Silk', subtitle: 'پیراهن‌های میدی و ساتن پیلی‌دار' },
  { id: 'c-kensington', name: 'Kensington Knit', subtitle: 'بافت‌های نرم و کبریتی' },
  { id: 'c-belgravia', name: 'Belgravia Leather', subtitle: 'کیف‌های ساختارمند روزمره' },
  { id: 'c-marylebone', name: 'Marylebone Studio', subtitle: 'شلوارهای فاق‌بلند و مینیمال' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'c-notting', name: 'Notting Hill', subtitle: 'شومیزهای کتان و پاپلین' },
  { id: 'c-regent', name: 'Regent Classics', subtitle: 'روسری‌های ابریشم توییل' },
  { id: 'c-hydepark', name: 'Hyde Park', subtitle: 'شال‌های پاییزی حاشیه‌دار' },
  { id: 'c-bloomsbury', name: 'Bloomsbury', subtitle: 'جلیقه‌های کتی مدرن' },
  { id: 'c-knights', name: 'Knightsbridge', subtitle: 'پالتوهای پشمی کمردار' },
  { id: 'c-atoz', name: 'By Anahita Zare', subtitle: 'انتخاب‌های اختصاصی استایل' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-outerwear',
    title: 'بارانی‌ها و پالتوهای لندن',
    subtitle: 'برش‌های دقیق، پارچه‌های خوش‌ریزش و رنگ‌های ماندگار',
    categoryId: 'outerwear',
    image: trenchCoatImg,
  },
  {
    id: 'spot-dresses',
    title: 'پیراهن‌های میدی و استایل عصرانه',
    subtitle: 'ساتن پیلی‌دار و بافت‌های سبک برای موقعیت‌های خاص',
    categoryId: 'dresses',
    image: midiDressImg,
  },
];
