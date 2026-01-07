// utils/transformYieldData.ts

import { ChartPoint, YieldCurve, YieldEntry } from '../YieldCurveChart/models';

export function buildChartData(data: YieldCurve, selectedDates: string[]): ChartPoint[] {
  if (selectedDates.length === 0) return [];

  const firstDateItem = data.find((item) => item.date === selectedDates[0]);
  if (!firstDateItem) return [];

  const maturities: string[] = firstDateItem.values.map((entry: YieldEntry) => entry.maturity);

  return maturities.map((maturity: string) => {
    const obj: ChartPoint = { maturity };

    selectedDates.forEach((date) => {
      const dateItem = data.find((item) => item.date === date);
      const entry = dateItem?.values.find((e: YieldEntry) => e.maturity === maturity);
      obj[date] = entry ? entry.yield : null;
    });

    return obj;
  });
}
