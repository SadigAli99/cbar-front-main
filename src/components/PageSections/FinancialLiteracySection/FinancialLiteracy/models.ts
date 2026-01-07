import type { GeneralFinancialLiteracy } from '../models';

export interface Innerlink {
  title: string;
  image: string;
}

export interface FinancialLiteracyInterface extends GeneralFinancialLiteracy {
  video: string;
  eventInnerLink: Innerlink;
  platformInnerLink: Innerlink;
  portalInnerLink: Innerlink;
  infoSearchSystemInnerLink: Innerlink;
}
