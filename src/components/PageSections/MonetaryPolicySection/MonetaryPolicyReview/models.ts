import { FileCardInterface } from '@/components/ui/FileCard/models';

export interface MonetaryReviewItem {
  id: number;
  title: string;
  reviews: FileCardInterface[];
}
export interface MonetaryReviews {
  reviews: MonetaryReviewItem[];
  video: string;
}
