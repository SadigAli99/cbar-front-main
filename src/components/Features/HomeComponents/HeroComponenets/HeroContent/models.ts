import { StaticImageData } from 'next/image';

export type HeroContent = {
  title: string;
  image: string | StaticImageData;
};
export type HeroContentInterface = {
  contentData: HeroContent;
};
