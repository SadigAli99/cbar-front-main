import { FileCardInterface } from '@/components/ui/FileCard/models';

export interface TabInterface {
  id: number;
  tabTitle: string;
  description: string;
  files?: FileCardInterface[];
}
