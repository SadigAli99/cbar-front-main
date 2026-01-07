import { MenuItem } from '@/lib/getHeaderData';

import { BaseStatisticInterface } from '../../StatisticsSection/GeneralStatisticsModels';

export interface AnnualReportInterface {
  data: BaseStatisticInterface[];
  totalPageCount: number;
}
export interface AnnualReportProps {
  data: AnnualReportInterface;
  breadCrumb: MenuItem[];
  titleHome: string;
  pageTitle: string;
}
