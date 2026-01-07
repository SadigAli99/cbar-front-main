import { MenuItem } from '@/lib/getHeaderData';

export interface CompanionInterface {
  id: number;
  title: string;
}
export interface MEASItemInterface {
  id: number;
  title: string;
  infoType: string;
  securitiesType: string;
  registerDate: string;
  dqn: string;
  fileUrl: string;
}
export interface MEASInterface {
  emitentList: CompanionInterface[];
  infoTypeList: CompanionInterface[];
  securitiesTypeList: CompanionInterface[];
  measList: MEASItemInterface[];
  totalPageCount: number;
}
export interface MEASProps {
  data: MEASInterface;
  breadCrumb: MenuItem[];
  pageTitle: string;
  titleHome: string;
}
