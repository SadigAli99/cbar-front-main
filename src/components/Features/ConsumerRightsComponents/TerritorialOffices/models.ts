import { StaticImageData } from 'next/image';

export interface TerritorialOfficeInterface {
  id: number;
  title: string;
  regionBox: {
    regionImg: StaticImageData | string;
    title: string;
    director: string;
    phone: string;
    location: string;
  };
  description: string;
  statistics: {
    id: number;
    title: string;
    description: string;
  }[];
}
