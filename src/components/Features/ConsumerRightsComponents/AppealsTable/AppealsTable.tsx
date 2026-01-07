'use client';

import React, { useState } from 'react';

import { AppealsTableInterface } from './models';

import styles from './AppealsTable.module.scss';

const columns = [
  { title: 'Kateqoriya', key: 'category' },
  { title: 'Ay', key: 'month' },
  { title: 'Kredit təşkilatları', key: 'creditInstitutions' },
  { title: 'Ödəniş sistemləri', key: 'paymentSystems' },
  { title: 'Valyuta məntəqələri', key: 'currencyExchangeOffices' },
  { title: 'Sığortaçılar', key: 'insurers' },
  { title: 'Kapital bazarı', key: 'capitalMarket' },
  { title: 'Digər', key: 'other' },
  { title: 'Cəmi', key: 'total' },
];

const AppealsTable: React.FC<{ data: AppealsTableInterface }> = ({ data }) => {
  const [openIds, setOpenIds] = useState<number[]>([]);

  const toggle = (id: number) => {
    setOpenIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <table key={data.id} className={styles.table}>
      <caption className={styles.caption}>
        <button
          type="button"
          onClick={() => toggle(data.id)}
          aria-expanded={openIds.includes(data.id)}
          aria-controls={`appeals-row-${data.id}`}
          className={styles.captionBtn}
        >
          {data.category} məlumatları
        </button>
      </caption>
      <thead>
        <tr>
          {columns.map((col, index) => (
            <th key={col.key} className={styles.th}>
              {index === 0 ? (
                <button
                  type="button"
                  onClick={() => toggle(data.id)}
                  aria-expanded={openIds.includes(data.id)}
                  aria-controls={`appeals-row-${data.id}`}
                >
                  {col.title}
                </button>
              ) : (
                col.title
              )}
            </th>
          ))}
        </tr>
      </thead>

      {openIds.includes(data.id) && (
        <tbody id={`appeals-row-${data.id}`}>
          <tr>
            {columns.map((col) => (
              <td key={col.key} className={styles.td}>
                {data[col.key as keyof AppealsTableInterface]}
              </td>
            ))}
          </tr>
        </tbody>
      )}
    </table>
  );
};

export default AppealsTable;
