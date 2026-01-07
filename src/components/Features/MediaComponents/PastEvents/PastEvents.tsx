import React from 'react';
import Image from 'next/image';

import { PastEventInterface } from './models';

import styles from './PastEvents.module.scss';

const PastEvents: React.FC<{ pastEventData: PastEventInterface[] }> = ({ pastEventData }) => {
  return (
    <>
      {pastEventData && pastEventData.length > 0 && (
        <div className={styles.pastEvents}>
          {pastEventData.map((event) => (
            <div className={styles.pastEvent} key={event.id}>
              <h2 className={styles.pastEventTitle}>{event.title}</h2>
              <p className={styles.pastEventDate}>{event.date}</p>
              {event.content && event.content.length > 0 && (
                <div className={styles.contents}>
                  {event.content.map((content) => (
                    <div className={styles.contentItem} key={content.id}>
                      <div
                        className={styles.description}
                        dangerouslySetInnerHTML={{ __html: content.description }}
                      />
                      {content.images && content.images.length > 0 && (
                        <div className={styles.images}>
                          {content.images.map((img) => (
                            <div className={styles.contentImg} key={img.id}>
                              <Image src={img.image} alt="" width={100} height={100} />
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </>
  );
};

export default PastEvents;
