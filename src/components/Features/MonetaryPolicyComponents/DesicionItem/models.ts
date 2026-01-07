export interface DesicionInterface {
  id: number;
  year: number;
  decisions: DesicionItemInterface[];
}
export interface DesicionItemInterface {
  id: number;
  slug: string;
  title: string;
  description: string;
}
