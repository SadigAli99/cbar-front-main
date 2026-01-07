import { StaticImageData } from 'next/image';

import { CommemorativeCurrencyItem } from '@/components/Features/NationalCurrenciesComponents/CommemorativeTable/models';

export interface SpecialCurrencyCategory {
  id: number;
  title: string;
  image: StaticImageData | string;
  type: 'papers' | 'coins' | 'agents';
}

export interface Material {
  id: number;
  label: string;
}

export interface Complect {
  id: number;
  label: string;
}

export interface SpecialCurrenciesList {
  title: string;
  complect: Complect[];
  materials: Material[];
  list: CommemorativeCurrencyItem[];
}

export interface OnlineSaleSystem {
  title: string;
  description: string;
  link: string;
  specialCurrenciesList: SpecialCurrenciesList;
}

export interface CommemorativeCurrencyInterface {
  text: string;
  categories: SpecialCurrencyCategory[];
  onlineSaleSystem: OnlineSaleSystem;
}
