import { CoinFeaturesInterface } from '@/components/Features/NationalCurrenciesComponents/CoinCharacteristic/models';
import { MenuItem } from '@/lib/getHeaderData';

export interface CoinCirculationInterface {
  id: number;
  title: string;
  image: string;
  categories: {
    id: number;
    title: string;
    description: string;
    mainFeatures: CoinFeaturesInterface;
  }[];
}
export interface CoinCirculationProps {
  data: CoinCirculationInterface[];
  breadCrumb: MenuItem[];
  titleHome: string;
  pageTitle: string;
}
