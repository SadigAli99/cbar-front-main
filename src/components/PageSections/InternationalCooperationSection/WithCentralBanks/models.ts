import { MenuItem } from '@/lib/getHeaderData';

import { GeneralInternationalCooperationInterface, TableRow } from '../models';

export interface WithCentralBanksInterface extends GeneralInternationalCooperationInterface {
  banks: TableRow[];
  years: number[];
}
export interface WithCentralBanksProps {
  initialData: WithCentralBanksInterface;
  breadCrumb: MenuItem[];
  titleHome: string;
  pageTitle: string;
}
