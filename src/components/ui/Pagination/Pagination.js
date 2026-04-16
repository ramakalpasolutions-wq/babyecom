'use client';

/**
 * Pagination - Page navigation component
 * Supports numbered pages, prev/next, and ellipsis
 * Animated page transitions with active indicator
 */

import { useMemo, useCallback } from 'react';
import { motion } from 'framer-motion';
import {
  FiChevronLeft,
  FiChevronRight,
  FiChevronsLeft,
  FiChevronsRight,
} from 'react-icons/fi';
import styles from './Pagination.module.css';

export default function Pagination({
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  siblingCount = 1,
  showFirstLast = true,
  showPrevNext = true,
  size = 'md', // 'sm' | 'md' | 'lg'
  variant = 'default', // 'default' | 'rounded' | 'minimal' | 'bordered'
  className = '',
}) {
  // Generate page range with ellipsis
  const paginationRange = useMemo(() => {
    const totalPageNumbers = siblingCount * 2 + 5;

    // Case 1: Total pages less than page numbers to show
    if (totalPageNumbers >= totalPages) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    const leftSiblingIndex = Math.max(currentPage - siblingCount, 1);
    const rightSiblingIndex = Math.min(currentPage + siblingCount, totalPages);

    const shouldShowLeftDots = leftSiblingIndex > 2;
    const shouldShowRightDots = rightSiblingIndex < totalPages - 2;

    const firstPageIndex = 1;
    const lastPageIndex = totalPages;

    // Case 2: No left dots, show right dots
    if (!shouldShowLeftDots && shouldShowRightDots) {
      const leftItemCount = 3 + 2 * siblingCount;
      const leftRange = Array.from({ length: leftItemCount }, (_, i) => i + 1);
      return [...leftRange, 'dots-right', totalPages];
    }

    // Case 3: Show left dots, no right dots
    if (shouldShowLeftDots && !shouldShowRightDots) {
      const rightItemCount = 3 + 2 * siblingCount;
      const rightRange = Array.from(
        { length: rightItemCount },
        (_, i) => totalPages - rightItemCount + i + 1
      );
      return [firstPageIndex, 'dots-left', ...rightRange];
    }

    // Case 4: Show both left and right dots
    if (shouldShowLeftDots && shouldShowRightDots) {
      const middleRange = Array.from(
        { length: rightSiblingIndex - leftSiblingIndex + 1 },
        (_, i) => leftSiblingIndex + i
      );
      return [firstPageIndex, 'dots-left', ...middleRange, 'dots-right', lastPageIndex];
    }

    return [];
  }, [currentPage, totalPages, siblingCount]);

  const handlePageChange = useCallback(
    (page) => {
      if (page < 1 || page > totalPages || page === currentPage) return;
      onPageChange?.(page);
    },
    [currentPage, totalPages, onPageChange]
  );

  if (totalPages <= 1) return null;

  return (
    <nav
      className={`${styles.pagination} ${styles[size]} ${styles[variant]} ${className}`}
      aria-label="Pagination"
      role="navigation"
    >
      <ul className={styles.paginationList}>
        {/* First page button */}
        {showFirstLast && (
          <li>
            <button
              className={`${styles.pageBtn} ${styles.navBtn}`}
              onClick={() => handlePageChange(1)}
              disabled={currentPage === 1}
              aria-label="Go to first page"
              type="button"
            >
              <FiChevronsLeft />
            </button>
          </li>
        )}

        {/* Previous button */}
        {showPrevNext && (
          <li>
            <button
              className={`${styles.pageBtn} ${styles.navBtn}`}
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              aria-label="Go to previous page"
              type="button"
            >
              <FiChevronLeft />
            </button>
          </li>
        )}

        {/* Page numbers */}
        {paginationRange.map((page, index) => {
          // Dots/ellipsis
          if (typeof page === 'string') {
            return (
              <li key={page}>
                <span className={styles.dots}>&#8230;</span>
              </li>
            );
          }

          const isActive = page === currentPage;

          return (
            <li key={page}>
              <button
                className={`${styles.pageBtn} ${isActive ? styles.active : ''}`}
                onClick={() => handlePageChange(page)}
                aria-current={isActive ? 'page' : undefined}
                aria-label={`Go to page ${page}`}
                type="button"
              >
                {/* Active indicator */}
                {isActive && (
                  <motion.span
                    className={styles.activeBg}
                    layoutId="active-page"
                    transition={{
                      type: 'spring',
                      stiffness: 400,
                      damping: 30,
                    }}
                  />
                )}
                <span className={styles.pageNumber}>{page}</span>
              </button>
            </li>
          );
        })}

        {/* Next button */}
        {showPrevNext && (
          <li>
            <button
              className={`${styles.pageBtn} ${styles.navBtn}`}
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              aria-label="Go to next page"
              type="button"
            >
              <FiChevronRight />
            </button>
          </li>
        )}

        {/* Last page button */}
        {showFirstLast && (
          <li>
            <button
              className={`${styles.pageBtn} ${styles.navBtn}`}
              onClick={() => handlePageChange(totalPages)}
              disabled={currentPage === totalPages}
              aria-label="Go to last page"
              type="button"
            >
              <FiChevronsRight />
            </button>
          </li>
        )}
      </ul>

      {/* Page info */}
      <div className={styles.pageInfo}>
        Page <strong>{currentPage}</strong> of <strong>{totalPages}</strong>
      </div>
    </nav>
  );
}