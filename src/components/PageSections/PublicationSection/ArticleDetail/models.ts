import { FileCardInterface } from '@/components/ui/FileCard/models';

export interface ArticleDetailInterface {
  title: string;
  text: string;
  files: FileCardInterface[];
}
