import { FileCardInterface } from '@/components/ui/FileCard/models';
import { MenuItem } from '@/lib/getHeaderData';

export interface RowData {
  id: number;
  name: string;
  period: string;
}

export interface SubCategory {
  id: number;
  title: string;
  rows?: RowData[];
  subcategories?: SubCategory[];
}

export interface Table {
  id: number;
  title: string;
  rows?: RowData[];
  subcategories?: SubCategory[];
}
export interface ReleaseScheduleInterface {
  files: FileCardInterface[];
  tableData: Table[];
}
export interface ReleaseScheduleProps {
  data: ReleaseScheduleInterface;
  breadCrumb: MenuItem[];
  titleHome: string;
  pageTitle: string;
}
