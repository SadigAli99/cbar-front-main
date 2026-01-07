import { CommonHistoryInterface } from '@/components/Features/NationalCurrenciesComponents/CommonHistoryContent/models';
import { EraBefore } from '@/components/Features/NationalCurrenciesComponents/EraBefore20thContent/models';
import { MenuItem } from '@/lib/getHeaderData';

export interface HistoryCurrencyInterface {
  id: number;
  title: string;
  prevXX?: EraBefore[];
  nextXX?: CommonHistoryInterface;
}
export interface HistoryCurrencyProps {
  data: HistoryCurrencyInterface[];
  breadCrumb: MenuItem[];
  pageTitle: string;
  titleHome: string;
}
