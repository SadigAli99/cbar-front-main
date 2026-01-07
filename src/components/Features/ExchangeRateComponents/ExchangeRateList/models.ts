export interface ListItemInterface {
  id: number;
  exchange: string;
  code: string;
  course: string;
  status: 'increase' | 'decrease' | 'const';
}
export interface Dates {
  id: number;
  title: string;
  date: string;
}
export interface ExchangeRateListInterface {
  list: ListItemInterface[];
  dates: Dates[];
}
