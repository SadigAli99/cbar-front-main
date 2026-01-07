'use client';
import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';

import { CoinFeaturesInterface } from './models';

import styles from './CoinCharacteristic.module.scss';

const CoinCharacteristic: React.FC<{ characteristic: CoinFeaturesInterface }> = ({
  characteristic,
}) => {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const sliderRef = useRef<HTMLDivElement | null>(null);
  const reverseSideRef = useRef<HTMLDivElement | null>(null);
  const t = useTranslations();
  useEffect(() => {
    const wrap = wrapRef.current;
    const slider = sliderRef.current;
    const reverseSide = reverseSideRef.current;

    if (!wrap || !slider || !reverseSide) return;

    type InitEvent = { clientX: number; type: string; touches?: { clientX: number }[] };
    type AllowedEvent = MouseEvent | TouchEvent | InitEvent;

    const updatePosition = (event: AllowedEvent) => {
      const width = wrap.offsetWidth;
      let clientX: number;

      if ('touches' in event && event.touches?.length) {
        clientX = event.touches[0].clientX;
      } else {
        clientX = (event as MouseEvent | InitEvent).clientX;
      }

      const offsetLeft = wrap.getBoundingClientRect().left;
      const posX = Math.min(Math.max(0, clientX - offsetLeft), width);
      const percent = Math.round((posX / width) * 100);

      slider.style.left = `${percent}%`;
      reverseSide.style.width = `${percent}%`;
    };

    wrap.addEventListener('mousemove', updatePosition);
    wrap.addEventListener('click', updatePosition);
    wrap.addEventListener('touchmove', updatePosition);

    // Başlanğıc mövqe (70%)
    updatePosition({
      clientX: wrap.getBoundingClientRect().left + wrap.offsetWidth * 0.7,
      type: 'init',
    });

    return () => {
      wrap.removeEventListener('mousemove', updatePosition);
      wrap.removeEventListener('click', updatePosition);
      wrap.removeEventListener('touchmove', updatePosition);
    };
  }, []);

  return (
    <>
      <div className={styles['coin_box']}>
        <div className={styles['coin-slider-wrap']} ref={wrapRef}>
          <div className={`${styles['coin-side']} ${styles.averse}`}>
            <Image src={characteristic.imageFront} alt="" width={280} height={280} />
          </div>
          <div className={`${styles['coin-side']} ${styles.reverse}`} ref={reverseSideRef}>
            <Image src={characteristic.imageBack} alt="" width={280} height={280} />
          </div>
          <div className={styles.slider} ref={sliderRef}>
            <img className={styles.leftIcon} src="/icons/arrowLeftLightBlue.svg" alt="" />
            <img className={styles.rightIcon} src="/icons/arrowRightLightBlue.svg" alt="" />
          </div>
        </div>

        <div className={styles['coin-info-left']}>
          <h2>{t('main_features')}</h2>
          <div
            className={styles.characteristicsText}
            dangerouslySetInnerHTML={{ __html: characteristic.characteristicsInfo }}
          />
        </div>

        {characteristic.characteristics?.length > 0 && (
          <div className={styles['coin-info-right']}>
            {characteristic.characteristics.map((item) => (
              <div className={styles.characteristicsItem} key={item.id}>
                <p className={styles.characteristicsLabel}>{item.label}</p>
                <h3 className={styles.characteristicsValue}>{item.value}</h3>
              </div>
            ))}
          </div>
        )}
      </div>
      <div className={styles.mobile_box_deatil}>
        <div className={styles['main-characteristics']}>
          <h2>{t('main_features')}</h2>
          <div
            className={styles.characteristicsText}
            dangerouslySetInnerHTML={{ __html: characteristic.characteristicsInfo }}
          />
        </div>

        {characteristic.characteristics?.length > 0 && (
          <div className={styles['characteristics-list']}>
            {characteristic.characteristics.map((item) => (
              <div className={styles.characteristicsItem} key={item.id}>
                <p className={styles.characteristicsLabel}>{item.label}</p>
                <h3 className={styles.characteristicsValue}>{item.value}</h3>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default CoinCharacteristic;
