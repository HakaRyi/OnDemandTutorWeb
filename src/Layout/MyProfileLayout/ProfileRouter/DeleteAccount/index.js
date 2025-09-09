import classNames from 'classnames/bind';
import style from './DeleteAccount.module.scss';
import Button from '~/components/Button';
import { useNavigate } from 'react-router-dom';
import routes from '~/config/route';
import SuccessModal from '~/components/Modal/successModal';

import { useState, useEffect } from 'react';
import { useAuth } from '~/components/Authentication/AuthContext';

const cx = classNames.bind(style);
function DeleteAccount() {
    const [checked, setChecked] = useState(false);
    const [countdown, setCountdown] = useState(0);
    const [isOpen, setIsOpen] = useState(false);
    const { user } = useAuth();
    const navigate = useNavigate();

    const handleCheck = () => {
        if (!checked) {
            setChecked(true);
            setCountdown(10);
        } else {
            setChecked(false);
            setCountdown(0);
        }
    };

    //Fetch API Delete Account Here
    const handleOnClick = async () => {
        const id = user.id;
        const response = await fetch(`https://localhost:7069/api/Application/delete/${id}`, {
            method: 'DELETE',
            headers: {
                Accept: '*/*',
            },
            credentials: 'include',
        });
        if (response.ok) {
            setIsOpen(true);
            setTimeout(() => {
                navigate(routes.home);
            }, 2500);
            window.location.reload();
        }
    };

    useEffect(() => {
        if (countdown > 0) {
            const timer = setTimeout(() => {
                setCountdown((prev) => prev - 1);
            }, 1000);
            return () => clearTimeout(timer);
        }
    }, [countdown]);

    return (
        <div className={cx('wrapper')}>
            <h1 className={cx('header')}>Delete Account</h1>
            <h4 className={cx('description')}>
                Warning: Deleting your account is permanent and cannot be undone.
                <br />
                All your data, requests, and responses will be permanently removed. Please make sure you have saved
                anything important before continuing.
            </h4>
            <label className={cx('notice')}>
                <input type="checkbox" checked={checked} onChange={handleCheck} />
                <span style={{ marginLeft: '8px' }}>I have read and agree to permanently delete my account.</span>
            </label>

            <Button
                disabled={!checked || countdown > 0}
                onClick={() => handleOnClick()}
                className={!(!checked || countdown > 0) ? cx('delBtn') : ''}
            >
                {countdown > 0 ? `Delete Account (${countdown}s)` : 'Delete Account'}
            </Button>
            <SuccessModal isOpen={isOpen} message="Delete Successfully" onClose={() => setIsOpen(false)} />
        </div>
    );
}

export default DeleteAccount;
