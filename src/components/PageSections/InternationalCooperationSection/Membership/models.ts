import { MenuItem } from '@/lib/getHeaderData';

import { TableRow } from '../models';

export interface MembershipInterface {
  organizations: TableRow[];
  years: number[];
}
export interface MembershipProps {
  initialData: MembershipInterface;
  breadCrumb: MenuItem[];
  titleHome: string;
  pageTitle: string;
}
