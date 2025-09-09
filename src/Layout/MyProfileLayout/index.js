import classNames from 'classnames/bind';
import styles from './MyProfileLayout.module.scss';
import Sidebar from './SideBar';
import { Outlet, useNavigate } from 'react-router-dom';
import routes from '~/config/route';
import { useAuth } from '~/components/Authentication/AuthContext';
import Button from '~/components/Button';
import Header from '..';

const cx = classNames.bind(styles);

function ProfileLayout() {
    const navigate = useNavigate();
    const { user } = useAuth();

    const renderLoginUi = () => {
        return (
            <div className={cx('loginRequired')}>
                <h2 className={cx('infor-header')}>You need to login to continue!</h2>
                <Button className={cx('infor-button')} onClick={() => navigate(routes.login)}>
                    Login
                </Button>
            </div>
        );
    };

    return (
        <div className={cx('wrapper')}>
            <Header />
            <div className={cx('container')}>
                {user ? (
                    <>
                        <Sidebar />
                        <div className={cx('content')}>
                            <Outlet />
                        </div>
                    </>
                ) : (
                    renderLoginUi()
                )}
            </div>
        </div>
    );
}

export default ProfileLayout;
