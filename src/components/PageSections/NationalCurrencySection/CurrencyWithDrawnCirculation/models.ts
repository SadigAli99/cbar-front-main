export interface CurrencyWithDrawnCirculationInterface {
  text: string;
  categories: {
    id: number;
    title: string;
    image: string;
    type: string;
  }[];
}
