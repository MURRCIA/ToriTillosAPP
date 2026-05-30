export interface Product {
  id: number;
  name: string;
  brand: string;
  description: string;
  price: number;
  stock: number;
  category: ProductCategory;
  images: string[];
  featured: boolean;
  newCollection: boolean;
}

export type ProductCategory = 'running' | 'urban' | 'basketball' | 'lifestyle';

export interface ProductCategoryInfo {
  id: ProductCategory;
  label: string;
  icon: string;
  image: string;
}

export const PRODUCT_CATEGORIES: ProductCategoryInfo[] = [
  {
    id: 'running',
    label: 'Running',
    icon: 'fitness-outline',
    image: 'https://skywear.co/cdn/shop/files/IMG_2552_00_1024x1024@2x.jpg?v=1737393204',
  },
  {
    id: 'urban',
    label: 'Urban',
    icon: 'walk-outline',
    image: 'https://skywear.co/cdn/shop/files/75F8748A-E4A5-492A-9BC9-8776DA42BBB9_1024x1024@2x.jpg?v=1762226601',
  },
  {
    id: 'basketball',
    label: 'Basketball',
    icon: 'basketball-outline',
    image: 'https://skywear.co/cdn/shop/files/IMG_5179_00_1024x1024@2x.jpg?v=1750957626',
  },
  {
    id: 'lifestyle',
    label: 'Lifestyle',
    icon: 'sparkles-outline',
    image: 'https://skywear.co/cdn/shop/files/EF8BC090-780E-48CF-A52F-8E18296C02C5_1024x1024@2x.jpg?v=1745426778',
  },
];
