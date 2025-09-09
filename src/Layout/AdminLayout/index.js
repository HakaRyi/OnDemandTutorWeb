import AdminSidebar from '~/components/AdminSidebar';
import styles from './AdminLayout.module.scss';
import classNames from 'classnames/bind';
import { Outlet } from 'react-router-dom';
import Header from '~/Layout/index';

const cx = classNames.bind(styles);

function AdminLayout() {
    return (
        <>
            <Header />
            <div className={cx('header')}>Welcome to On Demand Tutor</div>
            <div className={cx('container')}>
                <div className={cx('sidebar')}>
                    <AdminSidebar />
                </div>
                <div className={cx('content')}>
                    <Outlet />
                </div>
            </div>
        </>
    );
}

export default AdminLayout;
