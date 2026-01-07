// 🔹 Dövr üzrə Toplanan Faizli Artan AZİR (TFAI)
export interface PeriodAccumulatedIncreasingAZIRItem {
  id: number;
  date: string;
  value: number;
}

export interface PeriodAccumulatedIncreasingAZIR {
  data: PeriodAccumulatedIncreasingAZIRItem[];
  fileUrl: string;
}
