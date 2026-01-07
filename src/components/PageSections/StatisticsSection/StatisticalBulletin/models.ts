import { FileCardInterface } from '@/components/ui/FileCard/models';

export interface BulletinItem {
  id: number;
  year: number;
  files: FileCardInterface[];
}
