import React from 'react';

import styles from './NavToggleButton.module.scss';

type Props = {
  isOpen: boolean;
  onClick: () => void;
};

const NavToggleButton: React.FC<Props> = ({ isOpen, onClick }) => (
  <button className={styles['navCategoryBtn']} onClick={onClick}>
    {isOpen ? (
      <img src="/icons/closeWhite.svg" alt="" />
    ) : (
      <img src="/icons/hamburger-white.svg" alt="" />
    )}
  </button>
);

export default NavToggleButton;
