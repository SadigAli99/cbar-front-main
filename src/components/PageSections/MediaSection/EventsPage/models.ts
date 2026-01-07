import { FutureEventInterface } from '@/components/Features/MediaComponents/FutureEvents/models';
import { PastEventInterface } from '@/components/Features/MediaComponents/PastEvents/models';
import { MenuItem } from '@/lib/getHeaderData';

export interface MediaEventInterface {
  pastEvents: PastEventInterface[];
  futureEvents: FutureEventInterface[];
  totalPageCount: number;
}
export interface MediaEventProps {
  eventData: MediaEventInterface;
  breadCrumb: MenuItem[];
  titleHome: string;
  pageTitle: string;
}
