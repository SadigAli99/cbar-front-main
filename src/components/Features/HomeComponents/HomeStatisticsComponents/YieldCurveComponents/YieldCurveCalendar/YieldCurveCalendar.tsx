'use client';
import React from 'react';
import Link from 'next/link';
import { enUS } from 'date-fns/locale';
import { DayPicker } from 'react-day-picker';
import { az } from 'react-day-picker/locale';

import { ROUTES } from '@/lib/routes';

import { formatLocalDate } from '../utils/format';

import type { YieldCurveCalendarProps } from './models';

import 'react-day-picker/dist/style.css';
import './DaypickerOverrides.scss';
import styles from './YieldCurveCalendar.module.scss';

const locales = {
  az,
  en: enUS,
};

const YieldCurveCalendar: React.FC<YieldCurveCalendarProps> = ({
  data,
  selectedDates,
  selectedLanguage,
  onDayClick,
  linkText,
}) => {
  const hasData = (date: Date) => {
    const iso = formatLocalDate(date);
    return data.some((item) => item.date === iso);
  };

  const isSelected = (date: Date) => {
    const iso = formatLocalDate(date);
    return selectedDates.includes(iso);
  };

  return (
    <div className={styles['yieldCurve-calendar']}>
      <DayPicker
        onDayClick={(date) => onDayClick(formatLocalDate(date))}
        locale={locales[selectedLanguage as keyof typeof locales]}
        modifiers={{
          hasData,
          selected: isSelected,
        }}
        modifiersClassNames={{
          hasData: 'has-data',
          selected: 'selected-date',
        }}
        disabled={(date) => !hasData(date)}
      />
      {linkText && (
        <Link href={ROUTES.yieldCurve} className={styles['more']}>
          <p>{linkText}</p>
          <img src="/icons/arrowRightBlue2.svg" alt="" />
        </Link>
      )}
    </div>
  );
};

export default YieldCurveCalendar;
