import { PostCardInterface } from '@/components/Features/MediaComponents/PostCard/models';
import { MenuItem } from '@/lib/getHeaderData';

export interface AnnouncementsInterface {
  data: PostCardInterface[];
  totalPageCount: number;
}

export interface AnnouncementsProps {
  announcementData: AnnouncementsInterface;
  breadCrumb: MenuItem[];
  titleHome: string;
  pageTitle: string;
}
