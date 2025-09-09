import React, { useState, useEffect } from 'react';
import styles from './TutorSearchPage.module.scss';
import Pagination from '~/components/Pagination/Pagination';
import FilterSidebar from '~/components/FilterSidebar/FilterSidebar';
import TutorCard from '~/components/Card/TutorCard/PostCard';
import axiosClient from '~/config/axios/axiosClient';

export default function TutorSearchPage() {
    const [filters, setFilters] = useState({
        levels: [],
        subjects: [],
        gender: '',
        location: '',
        schedule: {},
    });
    // eslint-disable-next-line
    const [sort, setSort] = useState('relevance');
    const [page, setPage] = useState(1);
    const [results, setResults] = useState({ tutors: [], total: 0 });
    const [initialLoadDone, setInitialLoadDone] = useState(false);

    // 🔍 Ghép keyword từ filters
    const buildKeywordFromFilters = () => {
        const keywordParts = [];

        if (filters.subjects?.length) keywordParts.push(filters.subjects.join(' '));
        if (filters.levels?.length) keywordParts.push(filters.levels.join(' '));
        if (filters.location) keywordParts.push(filters.location);
        if (filters.gender) keywordParts.push(filters.gender);

        return keywordParts.join(' ');
    };

    useEffect(() => {
        const fetchByUserRole = async () => {
            try {
                const data = await axiosClient.get('/Post/userRole');
                setResults({
                    tutors: data,
                    total: data.length,
                });
                setInitialLoadDone(true);
            } catch (error) {
                console.error('Lỗi khi load danh sách gia sư theo userRole:', error);
                setResults({ tutors: [], total: 0 });
            }
        };

        fetchByUserRole();
    }, []);

    useEffect(() => {
        if (!initialLoadDone) return;

        const fetchFilteredTutors = async () => {
            const keyword = buildKeywordFromFilters();
            try {
                const res = await axiosClient.get(`/Post/search?keyword=${encodeURIComponent(keyword)}`);
                setResults({
                    tutors: res,
                    total: res.length,
                });
            } catch (error) {
                console.error('Lỗi khi tìm kiếm gia sư:', error);
                setResults({ tutors: [], total: 0 });
            }
        };

        fetchFilteredTutors();
    }, [filters, sort, page, initialLoadDone]);

    return (
        <div className={styles.page}>
            <aside className={styles.sidebar}>
                <FilterSidebar
                    filters={filters}
                    onChange={(newFilters) => {
                        setFilters(newFilters);
                        setPage(1);
                    }}
                />
            </aside>
            <main className={styles.content}>
                <div className={styles.header}>
                    <div className={styles.count}>Tìm thấy {results.total} gia sư phù hợp</div>
                </div>

                <div className={styles.list}>
                    {Array.isArray(results.tutors) && results.tutors.length > 0 ? (
                        results.tutors
                            .filter((t) => t) // lọc null nếu có
                            .map((tutor) => <TutorCard key={tutor.id} tutor={tutor} />)
                    ) : (
                        <p>Không tìm thấy gia sư phù hợp.</p>
                    )}
                </div>

                <Pagination current={page} total={results.total} onPageChange={setPage} />
            </main>
        </div>
    );
}
