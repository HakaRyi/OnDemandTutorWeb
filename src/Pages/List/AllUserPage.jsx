import React, { useEffect, useState } from 'react';
import axiosClient from '~/config/axios/axiosClient';
import styles from './AllUserPage.module.scss';
import Pagination from '~/components/Pagination/Pagination';
import { useNavigate } from 'react-router-dom';
import DefaultAvt from '~/assets/images/defaultAvt.png';

const USERS_PER_PAGE = 10;

const AllUsersPage = () => {
    const [role, setRole] = useState('');
    const [users, setUsers] = useState([]);
    const [page, setPage] = useState(1);
    const [total, setTotal] = useState(0);
    const navigate = useNavigate();

    // Lấy role từ localStorage
    useEffect(() => {
        const storedRole = sessionStorage.getItem('role');
        if (storedRole) setRole(storedRole);
    }, []);

    // Fetch toàn bộ users theo role ban đầu
    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const isTutor = role === 'Tutor';
                const endpoint = isTutor ? '/Auth/allStudents' : '/Auth/allTutors';
                const res = await axiosClient.get(endpoint);
                const activeUsers = res.filter((user) => user.isActive && user.pRofileResponse);
                setUsers(activeUsers);
                setTotal(activeUsers.length);
            } catch (err) {
                console.error('Lỗi khi lấy dữ liệu:', err);
            }
        };

        if (role) fetchUsers();
    }, [role]);

    const paginatedUsers = users.slice((page - 1) * USERS_PER_PAGE, page * USERS_PER_PAGE);

    return (
        <div className={styles.page}>
            <main className={styles.content}>
                <div className={styles.header}>
                    <h2 className={styles.heading}>
                        {role === 'Tutor' ? 'Danh sách học viên đang hoạt động' : 'Danh sách gia sư đang hoạt động'}
                    </h2>
                    <div className={styles.count}>Tìm thấy {total} người dùng</div>
                </div>

                <div className={styles.cardList}>
                    {paginatedUsers.length === 0 ? (
                        <p>Không tìm thấy người dùng phù hợp.</p>
                    ) : (
                        paginatedUsers.map((user) => (
                            <div
                                className={styles.card}
                                key={user.id}
                                onClick={() => navigate(`/users/${user.id}`)}
                                style={{ cursor: 'pointer' }}
                            >
                                <img src={user.avatarUrl || DefaultAvt} alt={user.fullname} className={styles.avatar} />
                                <h3>{user.pRofileResponse?.fullName || user.fullname}</h3>
                                <p>{user.pRofileResponse?.description || 'Chưa có mô tả'}</p>
                                <p>📍 {user.pRofileResponse?.location || user.address || 'Không rõ khu vực'}</p>
                                <p>🎓 {user.pRofileResponse?.gradeName || 'Chưa rõ lớp'}</p>
                            </div>
                        ))
                    )}
                </div>

                <Pagination current={page} total={total} perPage={USERS_PER_PAGE} onPageChange={setPage} />
            </main>
        </div>
    );
};

export default AllUsersPage;
