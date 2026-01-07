import { StaticImageData } from 'next/image';

import { Slug } from '@/types/common';

export interface CoinInterface {
  id: number;
  title: string;
  image: StaticImageData | string;
  slug: Slug;
}

export interface InvestmentCoinListInterface {
  text: string;
  coins: CoinInterface[];
}
