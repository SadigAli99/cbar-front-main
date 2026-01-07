export interface DiagramData {
  ox: string[];
  values: number[];
  oy: number[];
}

export interface MoneyMarketInterface {
  title: string;
  date: string;
  azirData: {
    id: number;
    title: string;
    result: string;
  }[];
  diagramData: DiagramData;
}
