import { PhotoItemInterface } from '@/components/Features/HomeComponents/HomeMediaComponents/HomePhotosComponents/HomePhotoCard/models';
import { MenuItem } from '@/lib/getHeaderData';

export interface PhotoGalleryInterface {
  data: PhotoItemInterface[];
  totalPageCount: number;
}

export interface PhotoGalleryProps {
  photoData: PhotoGalleryInterface;
  breadCrumb: MenuItem[];
  titleHome: string;
  pageTitle: string;
}
