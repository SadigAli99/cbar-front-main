import { FileCardInterface } from '@/components/ui/FileCard/models';

import { GeneralFinancialTechnologiesInterface } from '../models';

export interface OpenBankingInterface extends GeneralFinancialTechnologiesInterface {
  files: FileCardInterface[];
}
