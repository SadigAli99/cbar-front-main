'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Fancybox } from '@fancyapps/ui';

import { HistoryCurrencyCartInterface } from './models';

import '@fancyapps/ui/dist/fancybox/fancybox.css';
import styles from './HistoryCurrencyCart.module.scss';

const HistoryCurrencyCart: React.FC<{ data: HistoryCurrencyCartInterface }> = ({ data }) => {
  const [flipped, setFlipped] = useState(false);
  const t = useTranslations();
  // fancybox açmaq üçün helper
  const handleZoom = () => {
    const frontSrc = typeof data.frontImage === 'string' ? data.frontImage : data.frontImage.src;
    const backSrc = typeof data.backImage === 'string' ? data.backImage : data.backImage.src;

    Fancybox.show([
      { src: frontSrc, type: 'image' },
      { src: backSrc, type: 'image' },
    ]);
  };

  return (
    <div className={`${styles.historicalMoney} ${flipped ? styles.active : ''}`}>
      {/* Şəkillər - sadəcə göstərilir */}
      <div className={styles.boxImage}>
        <Image className={styles.imgFront} src={data.frontImage} alt="front" />
        <Image className={styles.imgBack} src={data.backImage} alt="back" />
      </div>

      {/* Alt hissə */}
      <div className={styles.boxBottom}>
        {/* Böyüt */}
        <button className={styles.zoomImg} type="button" onClick={handleZoom}>
          {t('zoom_in')}
          <img src="/icons/zoom.svg" alt="" />
        </button>
        {/* Çevir */}
        <button className={styles.flipImg} type="button" onClick={() => setFlipped(!flipped)}>
          {t('to_switch')}
          <img src="/icons/flip.svg" alt="" />
        </button>
      </div>
    </div>
  );
};

export default HistoryCurrencyCart;
