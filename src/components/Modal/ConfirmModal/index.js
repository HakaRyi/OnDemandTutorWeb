import React from 'react';
import styles from './confirmModal.module.scss';
import classNames from 'classnames/bind';

const cx = classNames.bind(styles);

const ConfirmModal = ({ isOpen, title, message, onConfirm, onCancel }) => {
    if (!isOpen) return null;

    return (
        <div className={cx('modal-overlay')}>
            <div className={cx('modal-container')}>
                <h2>{title || 'Confirmation'}</h2>
                <p>{message || 'Do you want to continue ?'}</p>
                <div className={cx('modal-buttons')}>
                    <button className={cx('confirm-btn')} onClick={onConfirm}>
                        Delete
                    </button>
                    <button className={cx('cancel-btn')} onClick={onCancel}>
                        Cancel
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ConfirmModal;
