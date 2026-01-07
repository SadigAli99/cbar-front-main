import React from 'react';

import styles from './More.module.scss';

const More: React.FC = () => {
  return (
    <button className={styles.pagination_more}>
      <p>Daha çox məlumat üçün</p>
      <img src="/icons/downWhite.svg" alt="" />
    </button>
  );
};

export default More;
