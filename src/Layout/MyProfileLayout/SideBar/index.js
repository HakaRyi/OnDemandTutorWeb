import classNames from 'classnames/bind';
import styles from './Sidebar.module.scss';
import routes from '~/config/route';
import Button from '~/components/Button';

import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '~/components/Authentication/AuthContext';

const cx = classNames.bind(styles);

function Sidebar() {
    const navigate = useNavigate();
    const location = useLocation();
    const { user } = useAuth();

    return (
        <div className={cx('wrapper')}>
            <div className={cx('container')}>
                <Button
                    onClick={() => navigate(routes.profile_account)}
                    className={cx('btn', {
                        active: location.pathname === routes.profile_account,
                    })}
                >
                    Account
                </Button>
                <Button
                    onClick={() => navigate(routes.profile_myrequest)}
                    className={cx('btn', {
                        active: location.pathname === routes.profile_myrequest,
                    })}
                >
                    My Requests
                </Button>
                <Button
                    onClick={() => navigate(routes.profile_myresponse)}
                    className={cx('btn', {
                        active: location.pathname === routes.profile_myresponse,
                    })}
                >
                    My Responses
                </Button>
                <Button
                    onClick={() => navigate(routes.profile_application)}
                    className={cx('btn', {
                        active: location.pathname === routes.profile_application,
                    })}
                >
                    Send/View Applications
                </Button>
                <Button
                    onClick={() => navigate(routes.profile_deleteAccount)}
                    className={cx('btn', {
                        active: location.pathname === routes.profile_deleteAccount,
                    })}
                >
                    Delete Account
                </Button>
                {user.role === 'Tutor' && (
                    <Button
                        onClick={() => navigate(routes.profile_certificate)}
                        className={cx('btn', {
                            active: location.pathname === routes.profile_certificate,
                        })}
                    >
                        Certificates
                    </Button>
                )}
            </div>
        </div>
    );
}

export default Sidebar;
