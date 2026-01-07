import { VacancyItemInterface } from '@/components/Features/CareerComponents/VacancyItem/models';
import { MenuItem } from '@/lib/getHeaderData';

export interface VacancyProps {
  data: VacancyItemInterface[];
  breadCrumb: MenuItem[];
  titleHome: string;
  pageTitle: string;
}
