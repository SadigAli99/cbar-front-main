import { AboutSlideItemInterface } from '@/components/Features/AboutComponents/AboutSlideItem/models';

export interface History {
  title: string;
  description: string;
}

export interface HistoryInterface {
  history: History;
  chronologies: AboutSlideItemInterface[];
}
