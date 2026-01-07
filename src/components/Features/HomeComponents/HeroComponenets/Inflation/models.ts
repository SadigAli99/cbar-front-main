export interface InflationItem {
  id: number;
  year: number;
  values: number[];
}

export interface InflationInterface {
  title: string;
  oy: number[]; // y oxu dəyərləri
  ox: string[]; // x oxu etiketləri (aylar)
  data: InflationItem[];
}
export type ChartDataItem = {
  name: string; // Ay və ya tarix etiketi
  [year: string]: number | string | null;
};
