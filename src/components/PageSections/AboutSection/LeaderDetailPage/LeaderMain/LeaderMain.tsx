import React from 'react';

import type { LeaderMainProps } from './models';

import './LeaderMain.css';

const LeaderMain: React.FC<LeaderMainProps> = ({ fullName, position, contacts, details }) => {
  return (
    <div className="leaderDetail-main">
      <h1 className="leaderFullName">{fullName}</h1>
      <p className="leaderPosition">{position}</p>
      {contacts && contacts.length > 0 && (
        <div className="leaderContact">
          {contacts.map((contact) => (
            <div key={contact.id} className="contact_item">
              <p>{contact.title}:</p>
              <span dangerouslySetInnerHTML={{ __html: contact.description }} />
            </div>
          ))}
        </div>
      )}
      {details && details.length > 0 && (
        <div className="detail">
          {details.map((detail, idx) => (
            <div className="detailBox" id={`section-${idx}`} key={idx}>
              <h2 className="detailTitle">{detail.title}</h2>
              <div className="desc" dangerouslySetInnerHTML={{ __html: detail.description }} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default LeaderMain;
