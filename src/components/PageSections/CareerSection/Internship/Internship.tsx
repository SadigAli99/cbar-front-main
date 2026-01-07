'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';

import InternshipDirection from '@/components/Features/InternshipComponents/InternshipDirection/InternshipDirection';
import ProgramDetails from '@/components/Features/InternshipComponents/ProgramDetails/ProgramDetails';
import Volunteers from '@/components/Features/InternshipComponents/Volunteers/Volunteers';
import BreadcrumbWrapper from '@/components/ui/BreadcrumbWrapper/BreadcrumbWrapper';
import Print from '@/components/ui/Print/Print';
import { ROUTES } from '@/lib/routes';

import { InternshipProps } from './models';

import styles from './Internship.module.scss';

const Internship: React.FC<InternshipProps> = ({ data, breadCrumb, pageTitle, titleHome }) => {
  type Tab = 'directions' | 'program' | 'volunteers';
  const [tab, setTab] = useState<Tab>('directions');

  const handleChange = (category: Tab) => setTab(category);

  const t = useTranslations();

  const careerModul = breadCrumb.find((item) => item.url === ROUTES.career);

  // Breadcrumb üçün items
  const breadcrumbItems = [
    {
      title: <Link href="/">{titleHome}</Link>,
    },
    {
      title: careerModul?.url ? (
        <Link href={careerModul.url}>{careerModul.title}</Link>
      ) : (
        careerModul?.title
      ),
      menu: careerModul?.children
        ? {
            items: careerModul.children.map((child) => ({
              key: child.id.toString(),
              label: <Link href={child.url ?? '#'}>{child.title}</Link>,
            })),
          }
        : undefined,
    },
    {
      title: pageTitle,
    },
  ];

  return (
    <div className={`${styles.internshipContainer} p-lr`}>
      <BreadcrumbWrapper menu={breadcrumbItems} />
      <div className={styles.internshipHead}>
        <h1 className={styles.title}>{pageTitle}</h1>
        <Print />
      </div>
      <div className={`${styles.internshipMain} print-area`}>
        <div className={styles.internshipContent} dangerouslySetInnerHTML={{ __html: data.text }} />
        <div className={styles.internshipTabs}>
          <button
            className={`${styles.tabBtn} ${tab === 'directions' ? styles.active : ''}`}
            onClick={() => handleChange('directions')}
          >
            {t('internship_direction')}
          </button>
          <button
            className={`${styles.tabBtn} ${tab === 'program' ? styles.active : ''}`}
            onClick={() => handleChange('program')}
          >
            {t('information_applying_program')}
          </button>
          <button
            className={`${styles.tabBtn} ${tab === 'volunteers' ? styles.active : ''}`}
            onClick={() => handleChange('volunteers')}
          >
            {t('stories_financiers')}
          </button>
        </div>

        {tab === 'directions' && <InternshipDirection data={data.internshipDirection.directions} />}
        {tab === 'program' && <ProgramDetails data={data.programDetails} />}
        {tab === 'volunteers' && <Volunteers data={data.volunteer.volunteers} />}
      </div>
    </div>
  );
};

export default Internship;
