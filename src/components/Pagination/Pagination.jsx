// src/components/Pagination/Pagination.jsx
import React from 'react';
import styles from './Pagination.module.scss';

export default function Pagination({ current, total, perPage, onPageChange }) {
    const totalPages = Math.ceil(total / perPage);
    if (totalPages <= 1) {
        return (
            <div className={styles.container}>
                <button className={`${styles.active}`} disabled>
                    1
                </button>
            </div>
        );
    }

    const getPaginationRange = () => {
        const delta = 2;
        const range = [];
        const left = Math.max(2, current - delta);
        const right = Math.min(totalPages - 1, current + delta);

        range.push(1);
        if (left > 2) range.push('...');
        for (let i = left; i <= right; i++) {
            range.push(i);
        }
        if (right < totalPages - 1) range.push('...');
        if (totalPages > 1) range.push(totalPages);

        return range;
    };

    const range = getPaginationRange();

    return (
        <div className={styles.container}>
            {/* Prev button */}
            <button className={styles.nav} disabled={current === 1} onClick={() => onPageChange(current - 1)}>
                &laquo;
            </button>

            {/* Page numbers */}
            {range.map((page, index) => (
                <button
                    key={index}
                    disabled={page === '...'}
                    className={current === page ? styles.active : ''}
                    onClick={() => typeof page === 'number' && onPageChange(page)}
                >
                    {page}
                </button>
            ))}

            {/* Next button */}
            <button className={styles.nav} disabled={current === totalPages} onClick={() => onPageChange(current + 1)}>
                &raquo;
            </button>
        </div>
    );
}
