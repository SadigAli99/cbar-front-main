import { BaseStatisticInterface } from '../GeneralStatisticsModels';

export interface CreditInstitution extends BaseStatisticInterface {
  filesData?: BaseStatisticInterface[];
  subCategories?: BaseStatisticInterface[];
}
