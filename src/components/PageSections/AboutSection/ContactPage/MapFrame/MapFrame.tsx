import React from 'react';

import styles from './MapFrame.module.scss';

const MapFrame: React.FC<{ map: string }> = ({ map }) => (
  <div className={`${styles.map} no-print`} dangerouslySetInnerHTML={{ __html: map }} />
);

export default MapFrame;
