import { FileCardInterface } from '@/components/ui/FileCard/models';

export interface DocumentInterface {
  accordions: {
    id: number;
    title: string;
    description: string;
    files?: FileCardInterface[];
  }[];
  paymentServices: FileCardInterface[];
}
