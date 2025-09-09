import React, { useEffect, useState } from 'react';
import styles from './Homepage.module.scss';
import { Link, useNavigate } from 'react-router-dom';
import axiosClient from '~/config/axios/axiosClient';
import DefaultAvatar from '~/assets/images/defaultAvt.png';
import routes from '~/config/route';

const HomePage = () => {
    const [role, setRole] = useState('');
    const [tutors, setTutors] = useState([]);
    const [visibleCount, setVisibleCount] = useState(4); // số lượng hiển thị ban đầu
    const navigate = useNavigate();

    useEffect(() => {
        const storedRole = sessionStorage.getItem('role');
        if (storedRole) {
            setRole(storedRole);
        }
    }, []);

    useEffect(() => {
        if (role === 'Admin') navigate(routes.admin);
    });

    useEffect(() => {
        const fetchTutors = async () => {
            try {
                const response = await axiosClient.get('/Auth/allTutors');
                const activeTutors = response.filter((tutor) => tutor.isActive && tutor.pRofileResponse);
                setTutors(activeTutors);
            } catch (error) {
                console.error('Lỗi khi lấy danh sách gia sư:', error);
            }
        };
        fetchTutors();
    }, []);

    const handleLoadMore = () => {
        setVisibleCount((prev) => prev + 4);
    };

    return (
        <div className={styles.homepage}>
            {/* Hero Section */}
            <section className={styles.hero}>
                <div className={styles.heroContainer}>
                    <div className={styles.heroGrid}>
                        <div className={styles.heroContent}>
                            <span className={styles.badge}>Hệ thống gia sư hàng đầu Việt Nam</span>
                            <h1>
                                Học tập hiệu quả cùng <span className={styles.highlight}>gia sư chuyên nghiệp</span>
                            </h1>
                            <p>
                                Kết nối với hàng nghìn gia sư uy tín từ cấp 1 đến cấp 3. Học mọi lúc, mọi nơi với chất
                                lượng đảm bảo.
                            </p>
                            <div className={styles.buttonGroup}>
                                {role === 'Tutor' ? (
                                    <>
                                        <Link to="/tim-kiem" className={styles.primaryBtn}>
                                            Tìm kiếm học viên
                                        </Link>
                                        <Link to="/danh-sach" className={styles.outlineBtn}>
                                            Xem toàn bộ học viên
                                        </Link>
                                    </>
                                ) : (
                                    <>
                                        <Link to="/tim-kiem" className={styles.primaryBtn}>
                                            Tìm kiếm gia sư
                                        </Link>
                                        <Link to="/danh-sach" className={styles.outlineBtn}>
                                            Xem toàn bộ gia sư
                                        </Link>
                                    </>
                                )}
                            </div>
                        </div>
                        <div className={styles.heroImage}>
                            <img src="/assets/images/hero-tutor.jpg" alt="Học sinh và gia sư" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Tutors */}
            <section className={styles.featuredTutors}>
                <div className={styles.container}>
                    <h2>Gia Sư Tiêu Biểu</h2>
                    <div className={styles.tutorList}>
                        {tutors.slice(0, visibleCount).map((tutor) => (
                            <div
                                className={styles.tutorCard}
                                key={tutor.id}
                                onClick={() => navigate(`users/${tutor.id}`)}
                            >
                                <img
                                    src={tutor.avatarUrl || DefaultAvatar}
                                    alt={tutor.fullname}
                                    className={styles.avatar}
                                />
                                <h3>{tutor.pRofileResponse?.fullName || tutor.fullname}</h3>
                                <p>{tutor.pRofileResponse?.description || 'Chưa có mô tả'}</p>
                                <p>📍 {tutor.pRofileResponse?.location || 'Không rõ khu vực'}</p>
                                <p>🎓 {tutor.pRofileResponse?.grade || 'Chưa rõ lớp dạy'}</p>
                            </div>
                        ))}
                    </div>
                    {tutors.length > visibleCount && (
                        <div className={styles.loadMoreContainer}>
                            <Link to="/danh-sach" className={styles.loadMoreBtn}>
                                Xem tất cả
                            </Link>
                        </div>
                    )}
                </div>
            </section>

            {/* Benefits */}
            <section className={styles.benefits}>
                <div className={styles.container}>
                    <h2>Lợi Ích Khi Sử Dụng Hệ Thống</h2>
                    <div className={styles.benefitItems}>
                        <div className={styles.benefit}>
                            <img src="/assets/images/verified.jpg" alt="Đã xác minh" />
                            <p>Đội ngũ gia sư được xác minh lý lịch rõ ràng</p>
                        </div>
                        <div className={styles.benefit}>
                            <img src="/assets/images/plan.jpg" alt="Cá nhân hóa" />
                            <p>Lộ trình học tập cá nhân hóa theo năng lực</p>
                        </div>
                        <div className={styles.benefit}>
                            <img src="/assets/images/price.jpg" alt="Minh bạch" />
                            <p>Học phí rõ ràng, không phát sinh thêm</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className={styles.howItWorks}>
                <div className={styles.container}>
                    <h2>Cách Thức Hoạt Động</h2>
                    <div className={styles.steps}>
                        <div className={styles.step}>
                            <h3>1. Tìm kiếm</h3>
                            <p>Chọn môn học, lớp và khu vực bạn cần</p>
                        </div>
                        <div className={styles.step}>
                            <h3>2. Chọn gia sư</h3>
                            <p>Xem hồ sơ và đánh giá của gia sư</p>
                        </div>
                        <div className={styles.step}>
                            <h3>3. Đặt lịch học</h3>
                            <p>Gửi yêu cầu và hẹn thời gian học</p>
                        </div>
                        <div className={styles.step}>
                            <h3>4. Bắt đầu học</h3>
                            <p>Bắt đầu hành trình chinh phục kiến thức!</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default HomePage;
