// src/pages/TutorRequestList.jsx
import React, { useEffect, useState } from 'react';
import styles from './TutorRequestList.module.scss';
import Pagination from '~/components/Pagination/Pagination';
import axiosClient from '~/config/axios/axiosClient';
import FilterSidebar from '~/components/FilterSidebar/FilterSidebar';
import PostCard from '../Card/TutorCard/PostCard';

const POSTS_PER_PAGE = 4;

export default function TutorRequestList() {
    const [posts, setPosts] = useState([]);
    const [total, setTotal] = useState(0);
    const [filters, setFilters] = useState({
        subjects: '',
        levels: '',
        location: '',
    });
    const [sort, setSort] = useState('relevance');
    const [page, setPage] = useState(1);
    const [initialLoadDone, setInitialLoadDone] = useState(false);

    useEffect(() => {
        const fetchByUserRole = async () => {
            try {
                const data = await axiosClient.get('/Post/userRole');
                setPosts(data);
                setTotal(data.length);
                setInitialLoadDone(true);
            } catch (error) {
                console.error('Lỗi khi lấy dữ liệu theo userRole:', error);
                setPosts([]);
                setTotal(0);
            }
        };

        fetchByUserRole();
    }, []);

    useEffect(() => {
        if (!initialLoadDone) return;

        const fetchFilteredPosts = async () => {
            let keyword = '';
            if (filters.subjects) keyword += filters.subjects + ' ';
            if (filters.levels) keyword += filters.levels + ' ';
            if (filters.location) keyword += filters.location + ' ';

            try {
                const data = await axiosClient.get(`/Post/search?keyword=${encodeURIComponent(keyword.trim())}`);
                setPosts(data);
                setTotal(data.length);
                setPage(1); // reset về trang đầu khi filter thay đổi
            } catch (err) {
                console.error('Fetch filtered posts failed:', err);
                setPosts([]);
                setTotal(0);
            }
        };

        fetchFilteredPosts();
    }, [filters, sort, initialLoadDone]);

    const paginatedPosts = posts.slice((page - 1) * POSTS_PER_PAGE, page * POSTS_PER_PAGE);

    return (
        <div className={styles.page}>
            <aside className={styles.sidebar}>
                <FilterSidebar
                    filters={filters}
                    onChange={(newFilters) => {
                        setFilters(newFilters);
                        setPage(1);
                    }}
                    type="request"
                />
            </aside>
            <main className={styles.content}>
                <div className={styles.header}>
                    <div className={styles.count}>Tìm thấy {total} yêu cầu gia sư</div>
                </div>
                <div className={styles.list}>
                    {paginatedPosts.length === 0 ? (
                        <p>Không tìm thấy yêu cầu nào phù hợp.</p>
                    ) : (
                        paginatedPosts.map((post) => <PostCard key={post.id} post={post} />)
                    )}
                </div>
                <Pagination current={page} total={total} perPage={POSTS_PER_PAGE} onPageChange={setPage} />
            </main>
        </div>
    );
}
