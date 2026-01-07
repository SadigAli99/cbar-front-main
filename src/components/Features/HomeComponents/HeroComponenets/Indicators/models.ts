export interface Indicator {
  id: number;
  slug: string;
  title: string;
  desc: string;
}

export interface IndicatorInterface {
  title: string;
  items: Indicator[];
  time: string;
}

export interface IndicatorProps {
  indicatorData: IndicatorInterface;
  route: string;
}
