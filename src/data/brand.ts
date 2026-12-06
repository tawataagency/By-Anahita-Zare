export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  accentGold: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

const BASE = import.meta.env.BASE_URL || '/';

export const BRAND: BrandConfig = {
  id: 'atoz_anahita_zare',
  persianName: 'آناهیتا زارع',
  latinName: 'A to Z · By Anahita Zare',
  domainTitle: 'پوشاک، مد و استایل مدرن',
  slogan: 'الهام از استایل لندن، برای انتخاب‌های خاص تو',
  description:
    'پیش‌نمایش فروشگاه اینترنتی A to Z | آناهیتا زارع (By Anahita Zare) برای نمایش پوشاک زنانه، پالتو، کت‌های ساختارمند، بافت‌ها و اکسسوری‌های منتخب با الهام از سبک پوشش لندن و ترندهای بین‌المللی.',
  previewNotice: 'پیشنمایش طراحی اختصاصی برند؛ محصولات، قیمت‌ها و موجودی نمایشی هستند.',
  logoUrl: `${BASE}assets/aistudio/496950079_17843782599484346_5501875549692484827_n_0339c84d.jpg`,
  palette: {
    primary: '#6e785f',
    primaryHover: '#5c654f',
    primarySoft: 'rgba(131, 140, 117, 0.15)',
    secondary: '#8a6f26',
    accentGold: '#dfc166',
    background: '#f7f8f4',
    surface: '#ffffff',
    surfaceAlt: '#eef0e8',
    text: '#23281e',
    muted: '#5f6657',
    border: '#dfe3d6',
    dark: '#6e785f',
    darkElevated: '#5f6852',
  },
  searchKeywords: [
    'بارانی گاباردین',
    'کت تک پشمی',
    'بافت کشمیر',
    'پیراهن میدی',
    'کیف دوشی چرم',
    'روسری ابریشم',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-accent-gold', palette.accentGold);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
