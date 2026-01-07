import React from 'react';

import { NakhcivanContactInterface } from './models';

import styles from './NakhcivanContact.module.scss';

const NakhcivanContact: React.FC<{ contactData: NakhcivanContactInterface }> = ({
  contactData,
}) => {
  return (
    <div className={styles.nakhcivanContact}>
      <div
        className={styles['contact-desription']}
        dangerouslySetInnerHTML={{ __html: contactData.text }}
      />
      <div className={styles.map} dangerouslySetInnerHTML={{ __html: contactData.map }} />
    </div>
  );
};

export default NakhcivanContact;
