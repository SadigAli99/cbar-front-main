export interface PhotoItemInterface {
  id: number;
  title: string;
  date: string;
  imageTitle?: string;
  imageAlt?: string;
  image?: string;
  images: {
    id: number;
    image: string;
    imageAlt: string;
    imageTitle: string;
  }[];
}
