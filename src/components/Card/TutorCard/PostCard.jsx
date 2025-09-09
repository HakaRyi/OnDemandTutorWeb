import React, { useState } from 'react';
import { Modal, Input } from 'antd';
import styles from './PostCard.module.scss';
import axiosClient from '~/config/axios/axiosClient';
import Card from '../Card';
import CustomNotification from '~/components/CustomNotification';
import DefaultAvt from '~/assets/images/defaultAvt.png';

const PostCard = ({ post }) => {
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [description, setDescription] = useState('');
    const [loading, setLoading] = useState(false);
    const [notification, setNotification] = useState(null);

    const showNotification = (type, message, description) => {
        setNotification({ type, message, description });
    };

    if (!post) return null;

    const showModal = () => setIsModalVisible(true);
    const handleCancel = () => {
        setIsModalVisible(false);
        setDescription('');
    };

    const getAvatar = () => {
        return DefaultAvt;
    };

    const handleSendRequest = async () => {
        if (!post?.id) {
            showNotification('error', 'Thất bại', 'Không tìm thấy ID bài đăng.');
            return;
        }

        if (!description.trim()) {
            showNotification('warning', 'Thiếu mô tả', 'Vui lòng nhập mô tả yêu cầu trước khi gửi.');
            return;
        }

        try {
            setLoading(true);
            await axiosClient.post(`/Request/create/${post.id}`, {
                description: description,
            });

            showNotification('success', 'Thành công', 'Gửi yêu cầu thành công!');
            setIsModalVisible(false);
            setDescription('');
        } catch (error) {
            console.error('❌ Lỗi khi gửi yêu cầu:', error);
            const errorMessage =
                error?.response?.data?.message || error?.message || 'Gửi yêu cầu thất bại. Vui lòng thử lại sau.';
            showNotification('error', 'Thất bại', errorMessage);
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            {notification && (
                <CustomNotification
                    type={notification.type}
                    message={notification.message}
                    description={notification.description}
                    onClose={() => setNotification(null)}
                />
            )}

            <Card
                avatar={
                    <img
                        src={post.avatarUrl || getAvatar()}
                        alt={post.userName || 'User'}
                        onError={(e) => (e.target.src = getAvatar())}
                    />
                }
                header={post.title || 'No Title'}
                subHeader={`Người đăng: ${post.userName || 'Unknown'}`}
                body={
                    <ul className={styles.details}>
                        <li>
                            <strong>Môn học:</strong> {post.subjectName || 'N/A'}
                        </li>
                        <li>
                            <strong>Lớp:</strong> {post.grade || 'N/A'}
                        </li>
                        <li>
                            <strong>Nội dung:</strong> {post.content || 'N/A'}
                        </li>
                        <li>
                            <strong>Khu vực:</strong> {post.address || 'N/A'}
                        </li>
                        <li>
                            <strong>Học phí:</strong> {post.price ? `${post.price.toLocaleString()} đ/buổi` : 'N/A'}
                        </li>
                        <li>
                            <strong>Ngày đăng:</strong>{' '}
                            {post.createdAt ? new Date(post.createdAt).toLocaleDateString('vi-VN') : 'N/A'}
                        </li>
                    </ul>
                }
                actions={
                    <div className={styles.actions}>
                        <button className={styles.contactBtn} onClick={showModal}>
                            📩 Gửi yêu cầu
                        </button>
                    </div>
                }
            />

            <Modal
                title="Nhập mô tả yêu cầu"
                open={isModalVisible}
                onOk={handleSendRequest}
                onCancel={handleCancel}
                okText="Gửi"
                cancelText="Hủy"
                confirmLoading={loading}
            >
                <Input.TextArea
                    rows={4}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Nhập mô tả chi tiết..."
                />
            </Modal>
        </>
    );
};

export default PostCard;
