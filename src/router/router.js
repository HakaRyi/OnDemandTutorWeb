import MyProfileLayout from '~/Layout/MyProfileLayout';

import HomePage from '~/Pages/Home/Homepage';
import RegisterPage from '~/Pages/Register';
import Login from '~/Pages/Login';

import AccountSetting from '~/Layout/MyProfileLayout/ProfileRouter/AccountSetting';
import MyRequest from '~/Layout/MyProfileLayout/ProfileRouter/MyRequest';
import MyResponse from '~/Layout/MyProfileLayout/ProfileRouter/MyResponse';
import Applications from '~/Layout/MyProfileLayout/ProfileRouter/Application';
import DeleteAccount from '~/Layout/MyProfileLayout/ProfileRouter/DeleteAccount';
import Certificate from '~/Layout/MyProfileLayout/ProfileRouter/MyCertificate';

import AdminLayout from '~/Layout/AdminLayout';
import Dashboard from '~/Layout/AdminLayout/AdminRouter/Dashboard';
import Accounts from '~/Layout/AdminLayout/AdminRouter/Users';
import ApplicationsM from '~/Layout/AdminLayout/AdminRouter/Applications';

import routes from '~/config/route';
import MainLayout from '~/Layout/MainLayout';
import TutorSearchPage from '~/Pages/FindTutor/TutorSearchPage';
import TutorRequestsPage from '~/Pages/Tutor/TutorRequestPage';
import AllUsersPage from '~/Pages/List/AllUserPage';
import { User } from 'lucide-react';
import UserDetailPage from '~/Pages/Detail/UserDetailPage';

export const publicRoutes = [
    // Trang chính (Home, Tìm gia sư)
    {
        path: '/',
        component: MainLayout,
        children: [
            {
                index: true,
                component: HomePage,
            },
            {
                path: 'tim-gia-su',
                component: TutorSearchPage,
            },
            {
                path: 'tim-kiem',
                component: TutorRequestsPage,
            },
            {
                path: 'danh-sach',
                component: AllUsersPage,
            },
            {
                path: '/users/:id',
                component: UserDetailPage,
            },
        ],
    },

    // Hồ sơ cá nhân
    {
        path: routes.profile, // '/profile'
        component: MyProfileLayout,
        children: [
            { path: 'account', component: AccountSetting },
            { path: 'myrequest', component: MyRequest },
            { path: 'myresponse', component: MyResponse },
            { path: 'application', component: Applications },
            { path: 'delAcc', component: DeleteAccount },
            { path: 'certificates', component: Certificate },
        ],
    },

    // Các trang không cần layout
    { path: routes.register, component: RegisterPage },
    { path: routes.login, component: Login },
    {
        path: routes.admin,
        component: AdminLayout,
        children: [
            { path: 'dashboard', component: Dashboard },
            { path: 'accountM', component: Accounts },
            { path: 'applicationM', component: ApplicationsM },
        ],
    },
];
