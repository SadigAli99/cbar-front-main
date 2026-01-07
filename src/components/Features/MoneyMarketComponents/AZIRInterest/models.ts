import { PeriodAccumulatedAZIR } from '../PeriodAZIRInterest/models';
import { PeriodAccumulatedIncreasingAZIR } from '../PeriodIncreaseAZIRInterest/module';

export type AZIRInterestType = 'period' | 'increase';

export interface AZIRInterestInterface {
  periodAZIR: PeriodAccumulatedAZIR;
  increaseAZIR: PeriodAccumulatedIncreasingAZIR;
}
