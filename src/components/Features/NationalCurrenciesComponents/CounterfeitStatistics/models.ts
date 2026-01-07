export interface StatisticsForCount {
  title: string;
  data: {
    id: number;
    year: number;
    count: number;
  }[];
}

export interface StatisticsForPercent {
  title: string;
  total: number;
  data: {
    id: number;
    nominal: number;
    count: number;
    percent: number;
  }[];
}

export interface CounterfeitStatisticsInterface {
  forCount: StatisticsForCount;
  counterfeitStructure: StatisticsForPercent;
}
