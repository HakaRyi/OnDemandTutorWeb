import React, { useEffect } from 'react';
import classNames from 'classnames/bind';
import styles from './ExpiredModal.module.scss';
import { useNavigate } from 'react-router-dom';
import routes from '~/config/route';

const cx = classNames.bind(styles);
const SessionExpiredModal = ({ onClose }) => {
    const navigate = useNavigate();
    useEffect(() => {
        const timer = setTimeout(() => {
            onClose(); // đóng modal
            navigate(routes.login);
            window.location.reload();
        }, 2000); // 2 giây

        return () => clearTimeout(timer);
    }, [onClose]);

    return (
        <div className={cx('modal-overlay')}>
            <div className={cx('session-modal')}>
                <p className={cx('modal-message')}>Phiên đăng nhập đã hết. Đang chuyển hướng...</p>
            </div>
        </div>
    );
};

export default SessionExpiredModal;
