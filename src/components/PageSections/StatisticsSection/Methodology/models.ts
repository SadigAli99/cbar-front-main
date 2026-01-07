import { FileCardInterface } from '@/components/ui/FileCard/models';
import { MenuItem } from '@/lib/getHeaderData';

export interface MethodologyInterface {
  data: FileCardInterface[];
  breadCrumb: MenuItem[];
}
