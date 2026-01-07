export interface OneExchangeRateInterface {
  id: number;
  title: string;
  list: {
    id: number;
    date: string;
    course: string;
  }[];
}
