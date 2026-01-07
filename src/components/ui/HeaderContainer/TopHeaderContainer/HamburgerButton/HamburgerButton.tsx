'use client';

import React from 'react';

import styles from './HamburgerButton.module.scss';

type Props = {
  onClick: () => void;
  isOpen: boolean;
};

const HamburgerButton: React.FC<Props> = ({ onClick, isOpen }) => (
  <button className={`${styles['hamburger']} ${isOpen ? styles['active'] : ''}`} onClick={onClick}>
    <img src="/icons/closeWhite.svg" alt="" className={styles['closeIcon']} />
    <img src="/icons/hamburger-white.svg" alt="" className={styles['hamburgerIcon']} />
  </button>
);

export default HamburgerButton;
