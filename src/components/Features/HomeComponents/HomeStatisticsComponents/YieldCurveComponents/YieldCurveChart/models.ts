import { YieldParams } from '@/components/Features/YieldCurveComponents/YieldCurveParams/models';

export interface YieldEntry {
  maturity: string;
  yield: number;
}

export interface YieldCurveItem {
  date: string;
  values: YieldEntry[];
  params?: YieldParams;
}

export type YieldCurve = YieldCurveItem[];

export interface ChartPoint {
  maturity: string;
  [date: string]: string | number | null;
}

export interface YieldCurveChartProps {
  data: ChartPoint[];
  selectedDates: string[];
}
