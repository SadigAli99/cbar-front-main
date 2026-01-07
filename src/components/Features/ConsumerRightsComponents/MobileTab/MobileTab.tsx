import React from 'react';

import Accordion from '@/components/ui/Accordion/Accordion';
import MobileFileCards from '@/components/ui/MobileFileCard/MobileFileCards';

import { TabInterface } from '../DesktopTab/models';

import styles from './MobileTab.module.scss';

const MobileTab: React.FC<{ data: TabInterface[] }> = ({ data }) => {
  return (
    <div className={styles.mobileTabs}>
      {data.map((tabItem) => (
        <Accordion title={tabItem.tabTitle} key={tabItem.tabTitle}>
          {tabItem.description && (
            <div
              className={styles.accDetailTxt}
              dangerouslySetInnerHTML={{ __html: tabItem.description }}
            />
          )}

          {tabItem.files && tabItem.files.length > 0 && (
            <div className={styles['tab-files']}>
              <MobileFileCards data={tabItem.files} />
            </div>
          )}
        </Accordion>
      ))}
    </div>
  );
};

export default MobileTab;
