// components/CustomNotification.jsx
import React, { useEffect } from 'react';
import styles from './CustomNotification.module.scss';

const CustomNotification = ({ type = 'info', message, description, onClose }) => {
    useEffect(() => {
        const timer = setTimeout(() => {
            onClose();
        }, 3000); // Tự đóng sau 3s
        return () => clearTimeout(timer);
    }, [onClose]);

    return (
        <div className={`${styles.notification} ${styles[type]}`}>
            <strong>{message}</strong>
            <div>{description}</div>
        </div>
    );
};

export default CustomNotification;
