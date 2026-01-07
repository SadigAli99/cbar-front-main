import React from 'react';

import { HeroProps } from '@/components/PageSections/Home/models';

import HeroContent from '../HeroContent/HeroContent';
import HeroSlide from '../HeroSlide/HeroSlide';

import styles from './Hero.module.scss';

const Hero: React.FC<{ heroData: HeroProps }> = ({ heroData }) => {
  return (
    <div className={styles['homeHero-container']}>
      <HeroContent contentData={heroData.heroContent} />
      <HeroSlide slideData={heroData.heroSlide} />
    </div>
  );
};

export default Hero;
