import React from 'react';

import type { PaginationInterface } from './models';

import styles from './Pagination.module.scss';

const Pagination: React.FC<PaginationInterface> = ({ totalPages, currentPage, onPageChange }) => {
  if (!totalPages || totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  const prev = () => currentPage > 1 && onPageChange(currentPage - 1);
  const next = () => currentPage < totalPages && onPageChange(currentPage + 1);

  return (
    <div className={styles['pagination']}>
      <button
        type="button"
        onClick={prev}
        className={`${styles['pageDirection']} ${currentPage === 1 ? styles['disabled'] : ''}`}
        disabled={currentPage === 1}
        aria-label="Previous page"
      >
        <img src="/icons/arrowLeftGrey.svg" alt="" />
      </button>

      {pages.map((p) => (
        <button
          type="button"
          key={p}
          onClick={() => onPageChange(p)}
          className={`${styles['pageItem']} ${p === currentPage ? styles['active'] : ''}`}
          aria-current={p === currentPage ? 'page' : undefined}
        >
          {p}
        </button>
      ))}

      <button
        type="button"
        onClick={next}
        className={`${styles['pageDirection']} ${
          currentPage === totalPages ? styles['disabled'] : ''
        }`}
        disabled={currentPage === totalPages}
        aria-label="Next page"
      >
        <img src="/icons/arrowRightGrey2.svg" alt="" />
      </button>
    </div>
  );
};

export default Pagination;
