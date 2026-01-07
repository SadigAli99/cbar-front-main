export interface Corridor {
  id: number;
  title: string;
  desc: string;
  slug: string;
}

export interface PercentageCorridorInterface {
  items: Corridor[];
}
