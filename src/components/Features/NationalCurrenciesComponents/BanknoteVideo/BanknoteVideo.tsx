import React from 'react';

import CharacteristicImageBox from '../CharacteristicImageBox/CharacteristicImageBox';

import { BanknoteVideoProps } from './models';

import styles from './BanknoteVideo.module.scss';

const BanknoteVideo: React.FC<BanknoteVideoProps> = ({ videoData, imageData }) => {
  return (
    <div className={styles.bankNoteVideoContainer}>
      <div className={styles.videoWrapper}>
        <iframe width="560" height="315" src={videoData} title="Banknote video" allowFullScreen />
      </div>
      <div className={styles.imgBox}>
        <CharacteristicImageBox boxData={imageData} />
      </div>
    </div>
  );
};

export default BanknoteVideo;
