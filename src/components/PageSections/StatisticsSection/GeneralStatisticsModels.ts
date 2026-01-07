import { FileCardInterface } from '@/components/ui/FileCard/models';

export interface BaseStatisticInterface {
  id: number;
  title: string;
  files?: FileCardInterface[];
}
