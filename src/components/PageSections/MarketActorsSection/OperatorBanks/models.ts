import { MenuItem } from '@/lib/getHeaderData';

export interface OperatorBanksInterface {
  text: string;
  list: {
    id: number;
    title: string;
  }[];
}
export interface OperatorBanksProps {
  data: OperatorBanksInterface;
  breadCrumb: MenuItem[];
  titleHome: string;
  pageTitle: string;
}
