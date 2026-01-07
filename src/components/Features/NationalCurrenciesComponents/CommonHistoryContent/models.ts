import { HistoryCurrencyCartInterface } from '../HistoryCurrencyCart/models';

export interface CommonHistoryInterface {
  title: string;
  description: string;
  moneys: HistoryCurrencyCartInterface[];
}
