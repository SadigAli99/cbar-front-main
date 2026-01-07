import React from 'react';

import { BaseStatisticInterface } from '@/components/PageSections/StatisticsSection/GeneralStatisticsModels';
import Accordion from '@/components/ui/Accordion/Accordion';
import FileCard from '@/components/ui/FileCard/FileCard';
import MobileFileCards from '@/components/ui/MobileFileCard/MobileFileCards';

import styles from './Bulletin.module.scss';

const Bulletin: React.FC<{ bulletinData: BaseStatisticInterface[] }> = ({ bulletinData }) => {
  return (
    <div className={styles.nakhcivanBulletin}>
      <div className={styles['accordion-list']}>
        {bulletinData.map((acc) => (
          <Accordion key={acc.id} title={acc.title}>
            {acc.files && acc?.files.length > 0 && (
              <>
                <div className={styles.files}>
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
    </div>
  );
};

export default Bulletin;
