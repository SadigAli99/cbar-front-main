'use client';
import React, { useState } from 'react';

import type { AccordionProps } from './models';

import styles from './Accordion.module.scss';

const Accordion: React.FC<AccordionProps> = ({ title, children }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleAccordion = () => setIsOpen(!isOpen);

  return (
    <div className={styles['accordion']}>
      <button
        className={`${styles['accordion-header']} ${isOpen ? styles['active'] : ''}`}
        onClick={toggleAccordion}
      >
        <span>{title}</span>
        {isOpen ? (
          <img src="/icons/minusBlue.svg" alt="" />
        ) : (
          <img src="/icons/plusBlack.svg" alt="" />
        )}
      </button>
      {isOpen && <div className={styles['accordion-body']}>{children}</div>}
    </div>
  );
};

export default Accordion;
