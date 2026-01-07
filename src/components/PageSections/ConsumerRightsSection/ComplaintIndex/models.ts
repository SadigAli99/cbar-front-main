import { FileCardInterface } from '@/components/ui/FileCard/models';
import { MenuItem } from '@/lib/getHeaderData';

import { MonthInterface } from '../../MarketActorsSection/SupervisoryActions/models';

export interface complaintTypes {
  id: number;
  title: string;
}

export interface ComplaintIndexInterface {
  years: number[];
  months: MonthInterface[];
  complaintTypes: complaintTypes[];
  files: FileCardInterface[];
}
export interface ComplaintIndexProps {
  data: ComplaintIndexInterface;
  breadCrumb: MenuItem[];
  titleHome: string;
  pageTitle: string;
}
