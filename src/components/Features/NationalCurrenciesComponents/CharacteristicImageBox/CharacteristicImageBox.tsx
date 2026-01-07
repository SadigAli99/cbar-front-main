'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Fancybox } from '@fancyapps/ui';

import { CharacteristicImageInterface } from './models';

import '@fancyapps/ui/dist/fancybox/fancybox.css';
import styles from './CharacteristicImageBox.module.scss';

const CharacteristicImageBox: React.FC<{ boxData: CharacteristicImageInterface }> = ({
  boxData,
}) => {
  const [flipped, setFlipped] = useState(false);
  const t = useTranslations();
  // fancybox açmaq üçün helper
  const handleZoom = () => {
    const frontSrc =
      typeof boxData.imageFront === 'string' ? boxData.imageFront : boxData.imageFront.src;

    const backSrc =
      typeof boxData.imageBack === 'string' ? boxData.imageBack : boxData.imageBack.src;

    Fancybox.show([
      { src: frontSrc, type: 'image' },
      { src: backSrc, type: 'image' },
    ]);
  };

  return (
    <div className={`${styles.characteristicImageBox} ${flipped ? styles.active : ''}`}>
      {/* Başlıq */}
      <div className={styles.boxHead}>
        {boxData.color && (
          <p>
            {t('color')}: <span>{boxData.color}</span>
          </p>
        )}
        {boxData.material && (
          <p>
            {t('material')}: <span>{boxData.material}</span>
          </p>
        )}
        {boxData.metal && (
          <p>
            {t('metal')}: <span>{boxData.metal}</span>
          </p>
        )}
        {boxData.size && <p>{boxData.size}</p>}
      </div>

      {/* Şəkillər */}
      <div className={styles.boxImage}>
        <Image
          className={styles.imgFront}
          src={boxData.imageFront}
          alt="front"
          width={100}
          height={260}
        />
        <Image
          className={styles.imgBack}
          src={boxData.imageBack}
          alt="back"
          width={100}
          height={260}
        />
      </div>

      {/* Alt hissə */}
      <div className={styles.boxBottom}>
        {boxData.nominal && <p>{boxData.nominal}</p>}
        <div className={styles.boxActions}>
          {/* Çevir */}
          <button className={styles.flipImg} type="button" onClick={() => setFlipped(!flipped)}>
            {t('to_switch')}
            <img src="/icons/flip.svg" alt="" />
          </button>

          {/* Böyüt */}
          <button className={styles.zoomImg} type="button" onClick={handleZoom}>
            {t('zoom_in')}
            <img src="/icons/zoom.svg" alt="" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CharacteristicImageBox;
