import { CurrencyFeaturesInterface } from '@/components/Features/NationalCurrenciesComponents/CurrencyFeatures/models';
import { MenuItem } from '@/lib/getHeaderData';
import { Slug } from '@/types/common';

export interface CommemorativeCoinDetailInterface {
  id: number;
  title: string;
  slug: Slug;
  inStock: boolean;
  orderDetail: CurrencyFeaturesInterface;
  mainFeatures: CurrencyFeaturesInterface;
}
export interface CommemorativeCoinDetailProps {
  data: CommemorativeCoinDetailInterface;
  breadCrumb: MenuItem[];
  titleHome: string;
  titleCoin: string;
}
