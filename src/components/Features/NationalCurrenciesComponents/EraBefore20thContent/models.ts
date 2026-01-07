import { StaticImageData } from 'next/image';

import { CurrencyFeaturesInterface } from '../CurrencyFeatures/models';

export interface EraBefore {
  id: number;
  title: string;
  subTitle: string;
  image: StaticImageData | string;
  categories: {
    id: number;
    title?: string;
    mainFeatures: CurrencyFeaturesInterface[];
  }[];
}
