import React, { use, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axiosClient from '~/config/axios/axiosClient';
import styles from './UserDetailPage.module.scss';
import { Modal, Button, Alert } from 'react-bootstrap';
import Pagination from '~/components/Pagination/Pagination';
import TutorCard from '~/components/Card/TutorCard/PostCard';
import DefaultAvt from '~/assets/images/defaultAvt.png';

const UserDetailPage = () => {
    const { id } = useParams();
    const [user, setUser] = useState(null);
    const [feedbacks, setFeedbacks] = useState([]);
    const [currentUser, setCurrentUser] = useState(null);
    const [studentFeedback, setStudentFeedback] = useState({ rating: 5, description: '', feedbackId: null });
    const [showConfirmDelete, setShowConfirmDelete] = useState(false);
    const [feedbackSuccess, setFeedbackSuccess] = useState('');
    const [showFeedbackForm, setShowFeedbackForm] = useState(false);
    const [userPosts, setUserPosts] = useState([]);
    const [page, setPage] = useState(1);
    const [pagedPosts, setPagedPosts] = useState([]);

    const fetchUserPost = async () => {
        if (user) {
            const res = await fetch(`https://localhost:7069/api/Post/user/${encodeURIComponent(user.username)}`, {
                method: 'GET',
                headers: { Accept: '*/*' },
                credentials: 'include',
            });
            if (res.ok) {
                const data = await res.json();
                data.reverse();
                setUserPosts(data);
            }
        } else {
            console.log('User do not exist');
        }
    };

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const res = await axiosClient.get(`/Auth/getUser/${id}`);
                setUser(res);
            } catch (err) {
                console.error('Lỗi khi lấy thông tin người dùng:', err);
            }
        };
        fetchUser();
    }, [id]);

    useEffect(() => {
        fetchUserPost();
    }, [user]);

    useEffect(() => {
        const fetchCurrentUser = async () => {
            try {
                const storedId = localStorage.getItem('userId');
                if (!storedId) return;
                const res = await axiosClient.get(`/Auth/getUser/${storedId}`);
                setCurrentUser(res);
            } catch (err) {
                console.error('Lỗi khi lấy người dùng hiện tại:', err);
            }
        };
        fetchCurrentUser();
    }, []);

    const fetchFeedbacks = async () => {
        try {
            if (user.role === 'Tutor') {
                const res = await axiosClient.get(`/Feedback/tutor/${id}`);
                setFeedbacks(res);

                if (currentUser) {
                    const mine = res.find((f) => f.studentName === currentUser.fullname);
                    if (mine) {
                        setStudentFeedback({
                            rating: mine.rating,
                            description: mine.description,
                            feedbackId: mine.id,
                        });
                        setShowFeedbackForm(false);
                    } else {
                        setStudentFeedback({ rating: 5, description: '', feedbackId: null });
                        setShowFeedbackForm(true); // nếu chưa có đánh giá thì hiển thị form
                    }
                }
            } else {
                const res = await axiosClient.get(`/Feedback/student/${id}`);
                setFeedbacks(res);

                if (currentUser) {
                    const mine = res.find((f) => f.studentName === currentUser.fullname);
                    if (mine) {
                        setStudentFeedback({
                            rating: mine.rating,
                            description: mine.description,
                            feedbackId: mine.id,
                        });
                        setShowFeedbackForm(false);
                    } else {
                        setStudentFeedback({ rating: 5, description: '', feedbackId: null });
                        setShowFeedbackForm(true); // nếu chưa có đánh giá thì hiển thị form
                    }
                }
            }
        } catch (err) {
            console.error('Lỗi khi lấy feedback:', err);
        }
    };

    const perpage = 2;
    useEffect(() => {
        const startIndex = (page - 1) * perpage;
        const endIndex = startIndex + perpage;
        const postsOnPage = userPosts.slice(startIndex, endIndex);
        setPagedPosts(postsOnPage);
        console.log('Running page calculation');
    }, [page, userPosts]);

    useEffect(() => {
        if (currentUser) fetchFeedbacks();
    }, [id, currentUser]);

    const handleFeedbackSubmit = async (e) => {
        e.preventDefault();
        try {
            const payload = {
                rating: studentFeedback.rating,
                description: studentFeedback.description,
                studentId: currentUser?.id,
                tutorId: parseInt(id),
            };

            if (studentFeedback.feedbackId) {
                await axiosClient.put(`/Feedback/update/${studentFeedback.feedbackId}`, payload);
                setFeedbackSuccess('Đã cập nhật đánh giá thành công!');
            } else {
                await axiosClient.post(`/Feedback/create`, payload);
                setFeedbackSuccess('Đã gửi đánh giá thành công!');
            }

            setStudentFeedback({ rating: 5, description: '', feedbackId: null });
            await fetchFeedbacks();
            setShowFeedbackForm(false);

            setTimeout(() => setFeedbackSuccess(''), 3000);
        } catch (err) {
            console.error('Lỗi khi gửi feedback:', err);
            alert('Không thể gửi đánh giá.');
        }
    };

    const handleDeleteFeedback = async () => {
        try {
            if (!studentFeedback.feedbackId) return;
            await axiosClient.delete(`/Feedback/delete/${studentFeedback.feedbackId}`);
            alert('Đánh giá đã được xoá!');
            setStudentFeedback({ rating: 5, description: '', feedbackId: null });
            setShowConfirmDelete(false);
            await fetchFeedbacks();
            setShowFeedbackForm(true); // Cho phép đánh giá lại sau khi xoá
        } catch (err) {
            console.error('Lỗi khi xoá feedback:', err);
            alert('Không thể xoá đánh giá.');
        }
    };

    if (!user || !currentUser) return <div className={styles.loading}>Đang tải dữ liệu...</div>;
    const profile = user.pRofileResponse;

    return (
        <div className={styles.container}>
            <div className={styles.card}>
                <img src={user.avatarUrl || DefaultAvt} alt={user.fullname} className={styles.avatar} />
                <div className={styles.info}>
                    <h2 className={styles.name}>{profile?.fullName || user.fullname}</h2>
                    <p className={styles.role}>🔰 Vai trò: {user.role}</p>
                    <p className={styles.description}>{profile?.description || 'Chưa có mô tả.'}</p>
                    <div className={styles.details}>
                        <p>
                            <strong>📧 Email:</strong> {user.email}
                        </p>
                        <p>
                            <strong>📞 SĐT:</strong> {user.phoneNumber}
                        </p>
                        <p>
                            <strong>📍 Địa chỉ:</strong> {profile?.location || user.address}
                        </p>
                        <p>
                            {user.role === 'Tutor' && (
                                <>
                                    <strong>🎓 Lớp dạy:</strong> {profile?.grade || 'Không xác định'}
                                </>
                            )}
                        </p>
                        <p>
                            <strong>👤 Giới tính:</strong> {user.sex}
                        </p>
                        <p>
                            <strong>🎂 Tuổi:</strong> {user.age}
                        </p>
                        <p>
                            <strong>🕒 Tham gia:</strong> {new Date(user.createdAt).toLocaleDateString()}
                        </p>
                    </div>
                </div>
            </div>

            {/* Xem Bai Dang/Khoa Hoc cua gia su/student nay */}
            {userPosts &&
                pagedPosts.map((item, index) => {
                    return <TutorCard key={index} post={item} />;
                })}

            {userPosts.length > 0 ? (
                <Pagination current={page} total={userPosts.length} perPage={2} onPageChange={setPage} />
            ) : (
                <p>Hiện chưa có bài đăng</p>
            )}

            {currentUser.role === 'Student' && (
                <div className={styles.feedbackSection}>
                    <h3 className={styles.sectionTitle}>📝 Đánh giá từ học viên</h3>

                    {feedbackSuccess && (
                        <Alert variant="success" className="mb-3">
                            {feedbackSuccess}
                        </Alert>
                    )}

                    {feedbacks.length > 0 ? (
                        <ul className={styles.feedbackList}>
                            {feedbacks.map((f) => (
                                <li key={f.id} className={styles.feedbackItem}>
                                    <p className={styles.feedbackRating}>⭐ {f.rating}/5</p>
                                    <p className={styles.feedbackDesc}>{f.description}</p>
                                    <p className={styles.feedbackStudent}>👤 {f.studentName}</p>

                                    {f.studentName === currentUser.fullname && (
                                        <div className={styles.feedbackActions}>
                                            <button
                                                className={styles.updateBtn}
                                                onClick={() => {
                                                    setStudentFeedback({
                                                        rating: f.rating,
                                                        description: f.description,
                                                        feedbackId: f.id,
                                                    });
                                                    setShowFeedbackForm(true);
                                                }}
                                            >
                                                ✏️ Cập nhật
                                            </button>
                                            <button
                                                className={styles.deleteBtn}
                                                onClick={() => setShowConfirmDelete(true)}
                                            >
                                                🗑️ Xoá
                                            </button>
                                        </div>
                                    )}
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className={styles.noFeedback}>Hiện chưa có đánh giá nào cho gia sư này.</p>
                    )}

                    {showFeedbackForm && (
                        <form onSubmit={handleFeedbackSubmit} className={styles.feedbackForm}>
                            <h4>
                                {studentFeedback.feedbackId ? '🛠 Cập nhật đánh giá của bạn' : '📝 Gửi đánh giá của bạn'}
                            </h4>
                            <label>
                                Điểm đánh giá:
                                <select
                                    value={studentFeedback.rating}
                                    onChange={(e) =>
                                        setStudentFeedback({ ...studentFeedback, rating: parseInt(e.target.value) })
                                    }
                                >
                                    {[5, 4, 3, 2, 1].map((r) => (
                                        <option key={r} value={r}>
                                            {r}
                                        </option>
                                    ))}
                                </select>
                            </label>
                            <label>
                                Mô tả:
                                <textarea
                                    rows={3}
                                    value={studentFeedback.description}
                                    onChange={(e) =>
                                        setStudentFeedback({ ...studentFeedback, description: e.target.value })
                                    }
                                    placeholder="Nội dung đánh giá..."
                                    required
                                />
                            </label>
                            <button type="submit" className={styles.submitButton}>
                                {studentFeedback.feedbackId ? 'Cập nhật đánh giá' : 'Gửi đánh giá'}
                            </button>
                        </form>
                    )}
                </div>
            )}

            <Modal show={showConfirmDelete} onHide={() => setShowConfirmDelete(false)} centered>
                <Modal.Header closeButton>
                    <Modal.Title>Xác nhận xoá đánh giá</Modal.Title>
                </Modal.Header>
                <Modal.Body>Bạn có chắc chắn muốn xoá đánh giá này không?</Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowConfirmDelete(false)}>
                        Huỷ
                    </Button>
                    <Button variant="danger" onClick={handleDeleteFeedback}>
                        Xoá
                    </Button>
                </Modal.Footer>
            </Modal>
        </div>
    );
};

export default UserDetailPage;
