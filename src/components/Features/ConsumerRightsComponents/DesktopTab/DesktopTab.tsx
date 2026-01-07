'use client';
import React, { useState } from 'react';

import FileCard from '@/components/ui/FileCard/FileCard';
import MobileFileCards from '@/components/ui/MobileFileCard/MobileFileCards';

import { TabInterface } from './models';

import styles from './DesktopTab.module.scss';

const DesktopTab: React.FC<{ data: TabInterface[] }> = ({ data }) => {
  const [activeTabId, setActiveTabId] = useState<number | null>(null);

  const handleTabClick = (tabId: number) => {
    setActiveTabId((prev) => (prev === tabId ? null : tabId));
  };

  const rows = Array.from({ length: Math.ceil(data.length / 2) }).map((_, rowIdx) =>
    data.slice(rowIdx * 2, rowIdx * 2 + 2),
  );

  return (
    <div className={styles.desktopTabs}>
      {rows.map((rowTabs, rowIdx) => (
        <div className={styles.tabRow} key={rowIdx}>
          {/* 🔹 butonlar */}
          {rowTabs.map((tabItem) => (
            <button
              key={tabItem.id}
              className={`${styles.tabItem} ${activeTabId === tabItem.id ? styles.active : ''}`}
              onClick={() => handleTabClick(tabItem.id)}
            >
              <span>{tabItem.tabTitle}</span>
              {activeTabId === tabItem.id ? (
                <img src="/icons/minusBlue.svg" alt="" />
              ) : (
                <img src="/icons/plusBlack.svg" alt="" />
              )}
            </button>
          ))}

          {/* 🔹 həmin row-un altında content */}
          {rowTabs.some((t) => activeTabId === t.id) && (
            <div className={styles.tabContent}>
              {rowTabs.map((tabItem) =>
                activeTabId === tabItem.id ? (
                  <React.Fragment key={tabItem.id}>
                    {tabItem.description && (
                      <div
                        className={styles.accDetailTxt}
                        dangerouslySetInnerHTML={{ __html: tabItem.description }}
                      />
                    )}
                    {tabItem.files && tabItem.files.length > 0 && (
                      <div className={styles['tab-files']}>
                        <div className={styles['files']}>
                          {tabItem.files.map((file) => (
                            <FileCard fileData={file} key={file.id} />
                          ))}
                        </div>
                        <MobileFileCards data={tabItem.files} />
                      </div>
                    )}
                  </React.Fragment>
                ) : null,
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default DesktopTab;
