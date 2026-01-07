export interface YearlyCurrencyInterface {
  title: string;
  subTitle: string;
  fileUrl: string;
  data: {
    nominal: string;
    percent: number;
  }[];
}
