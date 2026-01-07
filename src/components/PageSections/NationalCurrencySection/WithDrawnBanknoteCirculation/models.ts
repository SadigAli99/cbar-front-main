import { CurrencyFeaturesInterface } from '@/components/Features/NationalCurrenciesComponents/CurrencyFeatures/models';
import { MenuItem } from '@/lib/getHeaderData';

export interface WithDrawnBanknoteInterface {
  id: number;
  title: string;
  image: string;
  categories: {
    id: number;
    title?: string;
    mainFeatures: CurrencyFeaturesInterface;
  }[];
}
export interface WithDrawnBanknoteProps {
  data: WithDrawnBanknoteInterface[];
  breadCrumb: MenuItem[];
  titleHome: string;
  pageTitle: string;
}
