import { CommonYearlyInterFace } from '@/components/Features/NationalCurrenciesComponents/CommonYearlyChart/models';

import { YearlyCurrencyInterface } from '../YearlyCurrencyChart/models';

export interface YearCirculationInterface {
  allCirculation: CommonYearlyInterFace;
  banknoteCirculation: YearlyCurrencyInterface;
  coins: YearlyCurrencyInterface;
}
