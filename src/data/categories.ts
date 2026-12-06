export type CategoryId =
  | 'all'
  | 'outerwear'
  | 'tailoring'
  | 'knitwear'
  | 'dresses'
  | 'accessories';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام پوشاک، ست‌های رسمی و اکسسوری‌های منتخب مجموعه آناهیتا زارع',
  },
  {
    id: 'outerwear',
    title: 'بارانی و پالتو',
    shortTitle: 'پالتو',
    description: 'ترنچ‌کت‌های گاباردین و پالتوهای پشمی با الهام از استایل کلاسیک لندن',
  },
  {
    id: 'tailoring',
    title: 'کت و شلوار رسمی',
    shortTitle: 'کت و شلوار',
    description: 'کت‌های ساختارمند، جلیقه‌های کتی و شلوارهای پیله‌دار فاق‌بلند',
  },
  {
    id: 'knitwear',
    title: 'بافت و شومیز',
    shortTitle: 'بافت و شومیز',
    description: 'بافت‌های یقه اسکی کشمیر‌بلند و شومیزهای پاپلین دکمه‌مخفی',
  },
  {
    id: 'dresses',
    title: 'پیراهن و میدی',
    shortTitle: 'پیراهن',
    description: 'پیراهن‌های میدی پیلی‌دار با برش ظریف برای مهمانی و موقعیت‌های خاص',
  },
  {
    id: 'accessories',
    title: 'کیف و اکسسوری',
    shortTitle: 'اکسسوری',
    description: 'کیف‌های دوشی ساختارمند، شال‌های پاییزی و روسری‌های ابریشم توییل',
  },
];
