'use client';

import React, { useEffect } from 'react';
import Image from 'next/image';
import { Fancybox } from '@fancyapps/ui';

import '@fancyapps/ui/dist/fancybox/fancybox.css';
import styles from './StructureImage.module.scss';

const StructureImage: React.FC<{ image: string }> = ({ image }) => {
  useEffect(() => {
    Fancybox.bind('[data-fancybox]', {});

    return () => {
      Fancybox.destroy();
    };
  }, []);

  return (
    <div className={styles.structureImg}>
      <a href={image} data-fancybox="gallery">
        <Image src={image} alt="structure image" width={1050} height={800} />
      </a>
    </div>
  );
};

export default StructureImage;
