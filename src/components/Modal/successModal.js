import React, { useEffect } from 'react';
import { CheckCircle, X } from 'lucide-react';
import classNames from 'classnames/bind';
import styles from './successModal.module.scss';

const cx = classNames.bind(styles);

const SuccessModal = ({ isOpen, message, onClose }) => {
    useEffect(() => {
        if (isOpen) {
            const timer = setTimeout(() => {
                onClose();
            }, 2000);

            return () => clearTimeout(timer);
        }
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <div className={cx('modal-overlay')}>
            <div className={cx('modal-content')}>
                <button className={cx('modal-close')} onClick={onClose}>
                    <X size={20} />
                </button>
                <CheckCircle size={48} className={cx('modal-icon')} />
                <h2 className={cx('modal-title')}>Successfully</h2>
                <p className={cx('modal-message')}>{message}</p>
            </div>
        </div>
    );
};

export default SuccessModal;
