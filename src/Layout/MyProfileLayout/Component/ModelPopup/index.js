import classNames from 'classnames/bind';
import style from '~/Layout/MyProfileLayout/ProfileRouter/MyResponse/MyResponse.module.scss';

import Image from '~/Images/Image';
import Button from '~/components/Button';
import { useState } from 'react';
import { faXmarkCircle } from '@fortawesome/free-regular-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import notFoundImg from '~/assets/images/notFoundImg.png';
import ConfirmModal from '~/components/Modal/ConfirmModal';
import SuccessModal from '~/components/Modal/successModal';
import { useNavigate } from 'react-router-dom';

const cx = classNames.bind(style);

function ModelPopup({ course = [], onClose, postId, onPostDeleted }) {
    const [statuses, setStatus] = useState({});
    const [selectedId, setSelectedId] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    const handleContentClick = (e) => e.stopPropagation();
    const navigate = useNavigate();

    const handleRequest = async (id, action) => {
        let requestStatus;
        if (action === 'Rejected') {
            requestStatus = 2;
        } else if (action === 'Accepted') {
            requestStatus = 1;
        }
        try {
            const res = await fetch(`https://localhost:7069/api/Request/handle/${id}`, {
                method: 'PUT',
                credentials: 'include',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ requestStatus }),
            });
            if (!res.ok) throw new Error(`HTTP ${res.status}`);

            setStatus((prev) => ({ ...prev, [id]: action }));
        } catch (err) {
            console.error('Request error:', err);
            alert('Không thể gửi yêu cầu, thử lại sau.');
        }
    };

    const handleDeleteRequest = async (id) => {
        try {
            const res = await fetch(`https://localhost:7069/api/Request/${id}`, {
                method: 'DELETE',
                credentials: 'include',
                headers: { 'Content-Type': 'application/json' },
            });
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
        } catch (err) {
            console.error('Request error:', err);
            alert('Không thể gửi yêu cầu, thử lại sau.');
        }
    };

    const handleDeletePost = async (id) => {
        try {
            const response = await fetch(`https://localhost:7069/api/Post/disable/${id}`, {
                method: 'PUT',
                credentials: 'include',
                headers: { 'Content-Type': 'application/json' },
            });
            if (response.ok) {
                console.log('Delete successful, running handlers');
                onClose();
                onPostDeleted();
                setIsOpen(true);
            }
        } catch (ex) {
            console.log(ex.message);
        }
    };

    const handleDeleteClick = (id) => {
        setSelectedId(id);
        setIsModalOpen(true);
    };

    const confirmDelete = async () => {
        await handleDeleteRequest(selectedId);
        setIsModalOpen(false);
        setSelectedId(null);
        // gọi lại fetch data nếu cần
    };

    const cancelDelete = () => {
        setIsModalOpen(false);
        setSelectedId(null);
    };

    if (course.length === 0)
        return (
            <div className={cx('modal-overlay')} onClick={onClose}>
                <div className={cx('container')}>
                    <div className={cx('modal-content')} onClick={handleContentClick}>
                        <div className={cx('deleteBtn')} onClick={() => handleDeletePost(postId)}>
                            Delete
                        </div>
                        <div className={cx('not-found')}>
                            <img src={notFoundImg} alt="Not Found" className={cx('notFoundImg')} />
                        </div>
                    </div>
                    <button onClick={onClose} className={cx('closeBtn')}>
                        <FontAwesomeIcon icon={faXmarkCircle} />
                    </button>
                    <SuccessModal isOpen={isOpen} message={'Delete Successfully'} onClose={() => setIsOpen(false)} />
                </div>
            </div>
        );

    return (
        <div className={cx('modal-overlay')} onClick={onClose}>
            <div className={cx('container')}>
                <div className={cx('modal-content')} onClick={handleContentClick}>
                    <div className={cx('deleteBtn')} onClick={() => handleDeletePost(postId)}>
                        Delete
                    </div>
                    {course.map((item, index) => {
                        const status = statuses[item.id] || item.requestStatus || '';

                        return (
                            <div className={cx('request')} key={index}>
                                <Image src={item.senderAvt} alt="avartar" className={cx('avartar')} />
                                <div className={cx('des')}>
                                    <h2>{item.senderName}</h2>
                                    <p>{item.description}</p>
                                </div>
                                <div className={cx('handleBtn')}>
                                    <Button
                                        className={cx('accept', {
                                            hidden: status === 'Accepted' || status === 'Rejected',
                                        })}
                                        onClick={() => handleRequest(item.id, 'Accepted')}
                                    >
                                        Accept
                                    </Button>
                                    <Button
                                        className={cx('reject', {
                                            hidden: status === 'Accepted' || status === 'Rejected',
                                        })}
                                        onClick={() => handleRequest(item.id, 'Rejected')}
                                    >
                                        Reject
                                    </Button>

                                    <Button
                                        className={cx('contactBtn', {
                                            visible: status === 'Accepted',
                                            hidden: status !== 'Accepted',
                                        })}
                                        onClick={() => navigate(`/users/${item.senderId}`)}
                                    >
                                        Contact
                                    </Button>
                                    <Button
                                        className={cx('removeBtn', {
                                            visible: status === 'Rejected',
                                            hidden: status !== 'Rejected',
                                        })}
                                    >
                                        Remove
                                    </Button>
                                </div>
                            </div>
                        );
                    })}
                </div>
                <button onClick={onClose} className={cx('closeBtn')}>
                    <FontAwesomeIcon icon={faXmarkCircle} />
                </button>
            </div>
            <ConfirmModal
                isOpen={isModalOpen}
                title="Delete Confirm"
                message="Do you sure to delete this request?"
                onConfirm={confirmDelete}
                onCancel={cancelDelete}
            />
            <SuccessModal isOpen={isOpen} message={'Delete Successfully'} onClose={() => setIsOpen(false)} />
        </div>
    );
}

export default ModelPopup;
