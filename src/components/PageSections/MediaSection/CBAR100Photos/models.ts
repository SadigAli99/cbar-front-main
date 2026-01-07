import { MenuItem } from '@/lib/getHeaderData';

export interface CBAR100Photo {
  id: number;
  image: string;
}

export interface CBAR100Props {
  photos: CBAR100Photo[];
  breadCrumb: MenuItem[];
  titleHome: string;
  pageTitle: string;
}
