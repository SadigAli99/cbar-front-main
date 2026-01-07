import { FileCardInterface } from '@/components/ui/FileCard/models';

export interface GeneralMarketActors {
  text?: string;
  files?: FileCardInterface[];
  accordions?: {
    id: number;
    title: string;
    description?: string;
    files?: FileCardInterface[];
  }[];
}
