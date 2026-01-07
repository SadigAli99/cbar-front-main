'use client';
import React from 'react';

import CharacteristicImageBox from '../CharacteristicImageBox/CharacteristicImageBox';

import { CurrencyFeaturesInterface } from './models';

import styles from './CurrencyFeatures.module.scss';

const CurrencyFeatures: React.FC<{ features: CurrencyFeaturesInterface }> = ({ features }) => {
  return (
    <div className={styles.currencyFeatures}>
      <div className={styles.currencyFeaturesLeft}>
        {features.description && (
          <div
            className={styles.featuresDescription}
            dangerouslySetInnerHTML={{ __html: features.description }}
          />
        )}
        {features.characteristics && (
          <div className={styles.characteristics}>
            {features.characteristics.map((characteristic) => (
              <div className={styles.characteristicsItem} key={characteristic.id}>
                <p className={styles.characteristicsLabel}>{characteristic.label}</p>
                <h3 className={styles.characteristicsValue}>{characteristic.value}</h3>
              </div>
            ))}
          </div>
        )}
      </div>
      <div className={styles.currencyFeaturesRight}>
        <CharacteristicImageBox boxData={features.characteristicImage} />
      </div>
    </div>
  );
};

export default CurrencyFeatures;
