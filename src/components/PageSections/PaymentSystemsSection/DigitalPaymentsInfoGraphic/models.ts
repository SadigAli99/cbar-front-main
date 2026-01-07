import { MenuItem } from '@/lib/getHeaderData';

export interface SeriesItem {
  label: string;
  value: string;
}

export interface InfoGraphicItem {
  id: number;
  title: string;
  file: string;
  data: {
    month: string;
    value?: number;
    values?: {
      series1: SeriesItem;
      series2: SeriesItem;
    };
  }[];
}

export interface GeneralInfoGraphic {
  id: number;
  title: string;
  graphics: InfoGraphicItem[];
}

export interface PaymentInfoGraphic {
  monthly: GeneralInfoGraphic[];
  semiAnnual: GeneralInfoGraphic[];
}
export interface PaymentInfoGraphicProps {
  data: PaymentInfoGraphic;
  breadCrumb: MenuItem[];
  titleHome: string;
  pageTitle: string;
}
