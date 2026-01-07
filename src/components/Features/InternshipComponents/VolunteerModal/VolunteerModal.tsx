import React from 'react';
import Image from 'next/image';

import { VolunteerModalProps } from './models';

import styles from './VolunteerModal.module.scss';

const VolunteerModal: React.FC<VolunteerModalProps> = ({ volunterItem, onClose }) => {
  return (
    <div className={styles['volunteerModalContainer']}>
      <div className={`${styles['volunteerModal']} p-lr`}>
        <div className={styles['volunteerModal-inner']}>
          <button className={styles['closeModal']} onClick={onClose} type="button">
            <img src="/icons/closeBlack.svg" alt="" />
          </button>
          <div className={styles['modalDetail']}>
            <div className={styles['volunteerImage']}>
              <Image
                src={volunterItem.image}
                alt={volunterItem.fullName}
                width={500}
                height={500}
              />
            </div>
            <div className={styles['volunteerInfo']}>
              <h4 className={styles['volunteerFullName']}>{volunterItem.fullName}</h4>
              <div
                className={styles['volunteerAbout']}
                dangerouslySetInnerHTML={{ __html: volunterItem.description }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VolunteerModal;
