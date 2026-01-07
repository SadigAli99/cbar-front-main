import { ActionItemInterface } from '@/components/Features/MarketActorsComponents/ActionItem/models';
import { MenuItem } from '@/lib/getHeaderData';

export interface OrganizationType {
  id: number;
  title: string;
}
export interface MonthInterface {
  id: number;
  month: string;
}
export interface ActionsInterface {
  organizationTypes: OrganizationType[];
  years: number[];
  months: MonthInterface[];
  actions: ActionItemInterface[];
  totalPageCount: number;
}
export interface ActionsProps {
  initialData: ActionsInterface;
  breadCrumb: MenuItem[];
  titleHome: string;
  pageTitle: string;
}
