import { FileCardInterface } from '@/components/ui/FileCard/models';

export interface FileSectionInterface {
  id: number;
  sectionTitle?: string;
  files?: FileCardInterface[];
}
