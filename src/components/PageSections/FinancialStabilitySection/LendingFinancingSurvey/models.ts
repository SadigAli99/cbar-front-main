import { FileCardInterface } from '@/components/ui/FileCard/models';

import { BaseStatisticInterface } from '../../StatisticsSection/GeneralStatisticsModels';

export interface LendingFinancingInterface {
  text: string;
  surveys: BaseStatisticInterface[];
  files: FileCardInterface[];
}
