import styles from './AdminSidebar.module.scss';
import classNames from 'classnames/bind';
import Button from '../Button';
import { useLocation, useNavigate } from 'react-router-dom';
import routes from '~/config/route';

const cx = classNames.bind(styles);

function AdminSidebar() {
    const location = useLocation();
    const navigate = useNavigate();

    return (
        <div className={cx('wrapper')}>
            <div className={cx('header')}></div>
            <div className={cx('container')}>
                <Button
                    onClick={() => navigate(routes.admin_dashboard)}
                    className={cx('btn', {
                        active: location.pathname === routes.admin_dashboard,
                    })}
                >
                    Dashboard
                </Button>
                <Button
                    onClick={() => navigate(routes.admin_accountM)}
                    className={cx('btn', {
                        active: location.pathname === routes.admin_accountM,
                    })}
                >
                    Account Manager
                </Button>
                <Button
                    onClick={() => navigate(routes.admin_applicationM)}
                    className={cx('btn', {
                        active: location.pathname === routes.admin_applicationM,
                    })}
                >
                    Applications
                </Button>
            </div>
        </div>
    );
}

export default AdminSidebar;
