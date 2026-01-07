export interface PeriodAccumulatedAZIR {
  fileUrl: string;
  data: PeriodAccumulatedAZIRItem[];
}

export interface PeriodAccumulatedAZIRItem {
  id: number;
  date: string;
  rate30?: number;
  rate90?: number;
  rate180?: number;
}
