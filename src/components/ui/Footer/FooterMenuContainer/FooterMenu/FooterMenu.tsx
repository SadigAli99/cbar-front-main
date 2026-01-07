'use client';
import { useState } from 'react';

import { MenuItem } from '@/lib/getHeaderData';

import FooterMenuItem from '../FooterMenuItem/FooterMenuItem';

import styles from './FooterMenu.module.scss';

type Props = { footerLinksData: MenuItem[] };
const FooterMenu: React.FC<Props> = ({ footerLinksData }) => {
  const [activeId, setActiveId] = useState<number | null>(null);
  return (
    <div className={styles['footer-menu']}>
      {footerLinksData.map((item) => (
        <FooterMenuItem data={item} key={item.id} activeId={activeId} setActiveId={setActiveId} />
      ))}
    </div>
  );
};

export default FooterMenu;
