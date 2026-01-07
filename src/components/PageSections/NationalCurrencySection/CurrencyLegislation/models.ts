import { FileCardInterface } from '@/components/ui/FileCard/models';

export interface CurrencyLegislationInterface {
  id: number;
  title: string;
  files: FileCardInterface[];
}
