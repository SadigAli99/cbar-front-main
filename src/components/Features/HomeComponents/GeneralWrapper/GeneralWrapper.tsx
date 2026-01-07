import React from 'react';

import Accordion from '@/components/ui/Accordion/Accordion';
import FileCard from '@/components/ui/FileCard/FileCard';
import MobileFileCards from '@/components/ui/MobileFileCard/MobileFileCards';

import { GeneralMarketActors } from './models';

import styles from './GeneralWrapper.module.scss';

const GeneralWrapper: React.FC<{ data: GeneralMarketActors }> = ({ data }) => {
  return (
    <div className={`${styles['marketActors-wrapper']} print-area`}>
      {data?.text && (
        <div className={styles.description} dangerouslySetInnerHTML={{ __html: data.text }} />
      )}

      {data?.files && data?.files.length > 0 && (
        <div className={styles['marketActors-files']}>
          <div className={styles['files']}>
            {data.files.map((file) => (
              <FileCard fileData={file} key={file.id} />
            ))}
          </div>
          <MobileFileCards data={data?.files} />
        </div>
      )}

      {data?.accordions && data?.accordions.length > 0 && (
        <div className={styles['accordion-list']}>
          {data?.accordions.map((acc) => (
            <Accordion key={acc.id} title={acc.title}>
              {acc.description && (
                <div
                  className={styles.accDetailTxt}
                  dangerouslySetInnerHTML={{ __html: acc.description }}
                />
              )}
              {acc.files && acc?.files.length > 0 && (
                <>
                  <div className={styles['files']}>
                    {acc.files.map((file) => (
                      <FileCard fileData={file} key={file.id} />
                    ))}
                  </div>
                  <MobileFileCards data={acc.files} />
                </>
              )}
            </Accordion>
          ))}
        </div>
      )}
    </div>
  );
};

export default GeneralWrapper;
