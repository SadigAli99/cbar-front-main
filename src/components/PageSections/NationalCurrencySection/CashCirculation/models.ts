import { MenuItem } from '@/lib/getHeaderData';

import { CashCirculationYear } from '../../../Features/NationalCurrenciesComponents/CashTurnoverChart/models';

export interface CashCirculationInterface {
  title: string;
  allCirculation: CashCirculationYear[];
  years: number[];
  fileUrl: string;
}
export interface CashCirculationProps {
  data: CashCirculationInterface;
  breadCrumb: MenuItem[];
  titleHome: string;
  pageTitle: string;
}
