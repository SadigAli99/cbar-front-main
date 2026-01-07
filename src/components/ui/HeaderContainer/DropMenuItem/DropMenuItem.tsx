'use client';
import React, { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

import { Link } from '@/i18n/navigation';

import type { MenuItemProps } from './models';

import headerStyles from './DropMenuItemHeader.module.scss';
import mobileStyles from './DropMenuItemMobile.module.scss';
import navbarStyles from './DropMenuItemNavbar.module.scss';

const DropMenuItem: React.FC<MenuItemProps> = ({
  data,
  depth = 0,
  mobile,
  openByDepth,
  onOpenChange,
  variant,
}) => {
  const [activeHoverId, setActiveHoverId] = useState<number | null>(null);
  const hasChildren = !!data.children?.length;
  const isActive = openByDepth?.[depth] === data.id;

  let styles;

  switch (variant) {
    case 'header':
      styles = headerStyles;
      break;
    case 'navbar':
      styles = navbarStyles;
      break;
    case 'mobile':
      styles = mobileStyles;
      break;
    default:
      styles = headerStyles; // fallback olsun
      break;
  }

  const pathname = usePathname();

  useEffect(() => {
    setActiveHoverId(null);
  }, [pathname]);

  return (
    <li
      className={styles['dropdown-menu']}
      onMouseEnter={() => !mobile && setActiveHoverId(data.id)}
      onMouseLeave={() => !mobile && setActiveHoverId(null)}
    >
      {mobile ? (
        <>
          <div className={styles['mobile-mainlink']}>
            <Link href={data.url ? data.url : ''} className={styles['main-link']}>
              {data.title}
            </Link>
            {hasChildren && (
              <button
                className={styles['nextMenuBtn']}
                type="button"
                onClick={() => onOpenChange?.(depth, data.id)}
              >
                <img src="/icons/arrowRightBlue.svg" alt="" />
              </button>
            )}
          </div>

          {hasChildren && isActive && (
            <ul
              className={`${styles['subMenu']} ${styles[`depth-${depth}`]} p-lr ${
                isActive ? styles['active'] : ''
              }`}
            >
              <li className={styles['submenu-head']}>
                <button
                  className={styles['goBack']}
                  type="button"
                  onClick={() => onOpenChange?.(depth, null)}
                >
                  <img src="/icons/arrowLeftGrey2.svg" alt="" />
                </button>
                <h2 className={styles['subMenu-title']}>{data.title}</h2>
              </li>
              <li className={styles['subMenu-main-li']}>
                <ul className={`${styles['subMenu-main']} ${styles[`subMenu-main-${depth}`]}`}>
                  {data.children?.map((child) => (
                    <DropMenuItem
                      key={child.id}
                      data={child}
                      depth={depth + 1}
                      mobile={true}
                      openByDepth={openByDepth}
                      onOpenChange={onOpenChange}
                      variant="mobile"
                    />
                  ))}
                </ul>
              </li>
            </ul>
          )}
        </>
      ) : (
        <>
          <Link href={data.url ? data.url : ''} className={styles['main-link']}>
            {data.title}
          </Link>
          {hasChildren && (
            <ul
              className={`${styles['subMenu']} ${styles[`depth-${depth}`]} ${
                activeHoverId === data.id ? styles['activeHover'] : ''
              }`}
            >
              {depth === 0 && <li className={styles['subMenu-title']}>{data.title}</li>}
              <li className={styles['subMenu-main-li']}>
                <ul className={`${styles[`subMenu-main-${depth}`]}`}>
                  {data.children?.map((child) => (
                    <DropMenuItem
                      key={child.id}
                      data={child}
                      depth={depth + 1}
                      mobile={false}
                      variant={variant}
                    />
                  ))}
                </ul>
              </li>
            </ul>
          )}
        </>
      )}
    </li>
  );
};

export default DropMenuItem;
