import React from 'react';

import { AsideInfoItemModel } from './models';

import styles from './AsideInfoItem.module.scss';

const AsideInfoItem: React.FC<AsideInfoItemModel> = ({ title, description }) => {
  return (
    <div className={styles.boxInfoItem}>
      <h3 className={styles['item-title']}>{title}</h3>
      <p>{description}</p>
    </div>
  );
};

export default AsideInfoItem;
