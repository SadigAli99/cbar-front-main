import { AZIRCharInterface } from '@/components/Features/MoneyMarketComponents/AZIRChar/models';
import { AZIRInfo } from '@/components/Features/MoneyMarketComponents/AZIRInfoTable/models';
import { AZIRTableInterface } from '@/components/Features/MoneyMarketComponents/AZIRTable/models';
import { PeriodAccumulatedAZIR } from '@/components/Features/MoneyMarketComponents/PeriodAZIRInterest/models';
import { PeriodAccumulatedIncreasingAZIR } from '@/components/Features/MoneyMarketComponents/PeriodIncreaseAZIRInterest/module';

export interface MoneyMarketInterface {
  azirDiagram: AZIRCharInterface;
  azirTable: AZIRTableInterface;
  azirInfo: AZIRInfo;
  periodAccumulatedAZIR: PeriodAccumulatedAZIR;
  periodAccumulatedIncreasingAZIR: PeriodAccumulatedIncreasingAZIR;
  methodologicalExplanation: string;
}
