import { FileCardInterface } from '@/components/ui/FileCard/models';

export interface NewsletterInterface {
  id: number;
  title: string;
  files: FileCardInterface[];
}
