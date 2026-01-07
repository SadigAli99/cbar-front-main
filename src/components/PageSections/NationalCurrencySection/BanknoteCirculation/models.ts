import { StaticImageData } from 'next/image';

import { CurrencyFeaturesInterface } from '@/components/Features/NationalCurrenciesComponents/CurrencyFeatures/models';
import { ProtectedElementInterface } from '@/components/Features/NationalCurrenciesComponents/ProtectedElements/models';
import { MenuItem } from '@/lib/getHeaderData';

export interface BanknoteCirculationInterface {
  id: number;
  title: string;
  image: StaticImageData | string;
  categories: {
    id: number;
    title?: string;
    mainFeatures: CurrencyFeaturesInterface;
    protectionElements: ProtectedElementInterface;
    video: string;
  }[];
}
export interface BanknoteCirculationProps {
  data: BanknoteCirculationInterface[];
  breadCrumb: MenuItem[];
  titleHome: string;
  pageTitle: string;
}
