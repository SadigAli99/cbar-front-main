import { FileCardInterface } from '@/components/ui/FileCard/models';

import type { BaseStatisticInterface } from '../GeneralStatisticsModels';

export interface CapitalMarketInterface {
  files?: FileCardInterface[];
  filesData?: BaseStatisticInterface[];
}
