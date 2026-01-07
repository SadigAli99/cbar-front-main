import { AppealsTableInterface } from '@/components/Features/ConsumerRightsComponents/AppealsTable/models';
import { FileCardInterface } from '@/components/ui/FileCard/models';
import { MenuItem } from '@/lib/getHeaderData';

export interface StatisticsCitizensAppealsInterface {
  categories: {
    id: number;
    title: string;
  }[];
  statistics: AppealsTableInterface[];
  infographicsFiles: FileCardInterface[];
}
export interface StatisticsCitizensAppealsProps {
  data: StatisticsCitizensAppealsInterface;
  breadCrumb: MenuItem[];
  titleHome: string;
  pageTitle: string;
}
