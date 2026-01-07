import { MenuItem } from '@/lib/getHeaderData';

export interface EventItemInterface {
  id: number;
  title: string;
  content: string;
  images: {
    id: number;
    image: string;
  }[];
}
export interface InternationalEventInterface {
  events: EventItemInterface[];
}
export interface InternationalEventProps {
  initialData: InternationalEventInterface;
  breadCrumb: MenuItem[];
  titleHome: string;
  pageTitle: string;
}
