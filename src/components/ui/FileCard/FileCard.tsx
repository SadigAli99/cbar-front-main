'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';

import { getCoverImage, getFileClass } from './utils/fileUtils';
import { FileCardInterface } from './models';

import styles from './FileCard.module.scss';

const FileCard: React.FC<{ fileData: FileCardInterface }> = ({ fileData }) => {
  const coverImage = getCoverImage(fileData.fileType);
  const fileClass = getFileClass(fileData.fileType);
  const [isActive, setIsActive] = useState<boolean>(false);

  const handleToggle = () => {
    setIsActive((prev) => !prev);
  };

  const t = useTranslations();

  return (
    <div className={`${styles['fileCard']} ${styles[fileClass] || ''}`}>
      <div className={styles['cardMain']}>
        <Image src={coverImage} alt="" width={388} height={288} />
        <div className={styles['content']}>
          <h2 className={styles['cardTitle']}>{fileData?.title}</h2>
        </div>
      </div>

      <div className={styles['cardBody']}>
        <button
          type="button"
          className={`${styles['cardTitle']} ${isActive ? styles['active'] : ''}`}
          onClick={handleToggle}
        >
          {fileData.title}
        </button>

        <div className={styles['cardLinks']}>
          {fileData.webUrl && (
            <a
              href={fileData.webUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles['cardLink']}
            >
              <p>{t('more_details')}</p>
              <div className={styles['icon']}>
                <img src="/icons/fileMore.svg" alt="" />
              </div>
            </a>
          )}

          <a
            href={fileData.file}
            className={styles['cardLink']}
            target="_blank"
            rel="noopener noreferrer"
          >
            <p>{t('download_file')}</p>
            <div className={styles['icon']}>
              <img src="/icons/fileDownload.svg" alt="" />
            </div>
          </a>
        </div>
      </div>
    </div>
  );
};

export default FileCard;
