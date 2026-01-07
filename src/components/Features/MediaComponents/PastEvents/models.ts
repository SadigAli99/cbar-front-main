export interface PastEventInterface {
  id: number;
  title: string;
  date: string;
  content: {
    id: number;
    description: string;
    images: {
      id: number;
      image: string;
    }[];
  }[];
}
