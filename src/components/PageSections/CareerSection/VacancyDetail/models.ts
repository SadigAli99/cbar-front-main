import { VacancyDetailContentInterface } from '@/components/Features/VacancyDetailComponents/DetailContent/models';

export interface VacancyDetailInterface {
  id: number;
  vacancyTitle: string;
  url: string;
  slug: string;
  department: string;
  employmentType: string;
  deadline: string;
  workplace: string;
  details: VacancyDetailContentInterface[];
}
