import { MenuItem } from '@/lib/getHeaderData';

export interface FinancialEventItemInner {
  id: number;
  date: string;
  title: string;
  url: string;
}
export interface FinancialEventItem {
  id: number;
  title: string;
  eventList: FinancialEventItemInner[];
}
export interface FinancialEventsInterface {
  events: FinancialEventItem[];
}
export interface FinancialEventsProps {
  data: FinancialEventsInterface;
  breadCrumb: MenuItem[];
  titleHome: string;
  pageTitle: string;
}
