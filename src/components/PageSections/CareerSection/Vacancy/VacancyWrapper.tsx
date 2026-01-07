import React from 'react';

import { vacancies } from '@/assets/mockdata/careerData';
import { VacancyItemInterface } from '@/components/Features/CareerComponents/VacancyItem/models';
import { buildTitleMap } from '@/lib/getAllTitles';
import { getHeaderData } from '@/lib/getHeaderData';

import Vacancy from './Vacancy';

const VacancyWrapper = async () => {
  const { asideMenuData } = await getHeaderData();
  const data: VacancyItemInterface[] = vacancies;
  const titleMap = await buildTitleMap();
  return (
    <Vacancy
      data={data}
      breadCrumb={asideMenuData}
      titleHome={titleMap['home']}
      pageTitle={titleMap['vacancies']}
    />
  );
};

export default VacancyWrapper;
