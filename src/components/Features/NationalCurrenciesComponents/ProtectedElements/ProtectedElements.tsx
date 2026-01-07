import React from 'react';
import Image from 'next/image';

import ProtectItemAccordion from '../ProtectItemAccordion/ProtectItemAccordion';

import { ProtectedElementInterface } from './models';

import styles from './ProtectedElements.module.scss';

const ProtectedElements: React.FC<{ protections: ProtectedElementInterface }> = ({
  protections,
}) => {
  return (
    <div className={styles.protectionsContainer}>
      {protections.descriptions && (
        <div
          className={styles.protectionsDescription}
          dangerouslySetInnerHTML={{ __html: protections.descriptions }}
        />
      )}
      {protections.elements && protections.elements.length > 0 && (
        <div className={styles.elements}>
          {protections.elements.map((item) => (
            <div key={item.id} className={styles.elementItem}>
              <div className={styles.elementImage}>
                <Image src={item.protectImage} alt="" width={270} height={350} />
              </div>
              {item.protectItems && item.protectItems.length > 0 && (
                <ProtectItemAccordion protectItems={item.protectItems} />
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProtectedElements;
