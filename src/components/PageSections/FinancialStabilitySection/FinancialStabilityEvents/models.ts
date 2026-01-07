import { MenuItem } from '@/lib/getHeaderData';

export interface FinancialStabilityEventInterface {
  id: number;
  title: string;
  description: string;
  date: string;
}
export interface FinancialStabilityEventMainInterface {
  data: FinancialStabilityEventInterface[];
  totalPageCount: number;
}
export interface FinancialStabilityEventProps {
  initialData: FinancialStabilityEventMainInterface;
  breadCrumb: MenuItem[];
  titleHome: string;
  pageTitle: string;
}
