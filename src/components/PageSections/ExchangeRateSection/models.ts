import { ExchangeRateListInterface } from '@/components/Features/ExchangeRateComponents/ExchangeRateList/models';

export interface CurrenciesInterface {
  id: number;
  value?: string;
  converterValue?: string;
}

export interface ExchangeRateContentInterface {
  text: string;
  currency: CurrenciesInterface[];
}
export interface ExchangeRateProps {
  content: ExchangeRateContentInterface;
  fullList: ExchangeRateListInterface;
  titleHome: string;
  pageTitle: string;
}
