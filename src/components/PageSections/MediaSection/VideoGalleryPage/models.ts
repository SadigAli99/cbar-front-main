import { VideoItemInterface } from '@/components/Features/HomeComponents/HomeMediaComponents/HomeVideosComponents/HomeVideoCard/models';
import { MenuItem } from '@/lib/getHeaderData';

export interface VideoGalleryInterface {
  data: VideoItemInterface[];
  totalPageCount: number;
}

export interface VideoGalleryProps {
  videoData: VideoGalleryInterface;
  breadCrumb: MenuItem[];
  titleHome: string;
  pageTitle: string;
}
