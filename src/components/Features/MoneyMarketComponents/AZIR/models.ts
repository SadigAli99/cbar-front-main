import { AZIRCharInterface } from '../AZIRChar/models';
import { AZIRInfo } from '../AZIRInfoTable/models';
import { AZIRTableInterface } from '../AZIRTable/models';

export interface AZIRInterface {
  diagramData: AZIRCharInterface;
  azirTable: AZIRTableInterface;
  azirInfoTable: AZIRInfo;
}
