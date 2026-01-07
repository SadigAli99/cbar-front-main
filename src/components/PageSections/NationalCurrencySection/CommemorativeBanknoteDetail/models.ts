import { CurrencyFeaturesInterface } from '@/components/Features/NationalCurrenciesComponents/CurrencyFeatures/models';
import { MenuItem } from '@/lib/getHeaderData';
import { Slug } from '@/types/common';

export interface CommemorativeBanknoteDetailInterface {
  id: number;
  title: string;
  slug: Slug;
  inStock: boolean;
  orderDetail: CurrencyFeaturesInterface;
  mainFeatures: CurrencyFeaturesInterface;
  video: string;
}
export interface CommemorativeBanknoteDetailProps {
  data: CommemorativeBanknoteDetailInterface;
  breadCrumb: MenuItem[];
  titleHome: string;
  titleBanknote: string;
}
