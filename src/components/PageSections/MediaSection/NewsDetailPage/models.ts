import { MenuItem } from '@/lib/getHeaderData';

export interface NewsDetailInterface {
  id: number;
  slug: string;
  title: string;
  date: string;
  description: string;
  images: {
    id: number;
    image: string;
  }[];
}
export interface NewsDetailProps {
  detailData: NewsDetailInterface;
  breadCrumb: MenuItem[];
  titleHome: string;
  titleNews: string;
}
