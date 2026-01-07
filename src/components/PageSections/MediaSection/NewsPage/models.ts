import { PostCardInterface } from '@/components/Features/MediaComponents/PostCard/models';
import { MenuItem } from '@/lib/getHeaderData';

export interface NewsInterface {
  data: PostCardInterface[];
  totalPageCount: number;
}

export interface NewsProps {
  newsData: NewsInterface;
  breadCrumb: MenuItem[];
  titleHome: string;
  pageTitle: string;
}
