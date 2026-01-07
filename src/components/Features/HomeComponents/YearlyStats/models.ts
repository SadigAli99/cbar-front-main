export interface TableRow {
  id: number;
  date: string;
  desc: string;
}

export interface YearlyStatsInterface {
  title: string;
  years: number[];
  percentCorridors?: TableRow[];
  monetaryIndicators?: TableRow[];
  bankNotes?: TableRow[];
  bankSectors?: TableRow[];
  maxPageCount: number;
  note?: string;
}
export interface YearlyStatsProps {
  data: YearlyStatsInterface;
  endPoint: string;
}
