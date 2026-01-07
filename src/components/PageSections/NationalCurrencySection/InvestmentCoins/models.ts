import { StaticImageData } from 'next/image';

import { RefundInterface } from '@/components/Features/NationalCurrenciesComponents/RefundInvestmentCoin/models';

export interface InvestmentCategory {
  id: number;
  title: string;
  image: StaticImageData | string;
  type: 'coins' | 'salesagent';
}

export interface InvestmentInterface {
  text: string;
  categories: InvestmentCategory[];
  refund: RefundInterface;
}
