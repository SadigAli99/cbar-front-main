import { FileCardInterface } from '@/components/ui/FileCard/models';

export interface MonetaryDirections {
  id: number;
  title: string;
  directions: FileCardInterface[];
}
export interface MonetaryDirectionsProps {
  directions: MonetaryDirections[];
}
