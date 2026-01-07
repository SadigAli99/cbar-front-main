import { FileCardInterface } from '@/components/ui/FileCard/models';

export interface ReviewApplicationInterface {
  id: number;
  title: string;
  description?: string;
  files?: FileCardInterface[];
  links?: {
    id: number;
    linkName: string;
    url: string;
  }[];
  videos?: {
    id: number;
    title: string;
    url: string;
  }[];
}
