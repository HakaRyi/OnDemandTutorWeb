import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import classNames from 'classnames/bind';
import styles from './Header.module.scss';
import HeadlessTippy from '@tippyjs/react/headless';
// import Tippy from '@tippyjs/react';
import 'tippy.js/dist/tippy.css';
import Button from '~/components/Button';
import { Logo } from '~/Images/logo';
import Popper from '~/components/Popper';
import { SupportIcon, LoveIcon, BellIcon } from '~/Icon';
import Image from '~/Images/Image';
import { Link } from 'react-router-dom';
import 'tailwindcss';

import routes from '~/config/route';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faIdCardClip, faRightFromBracket } from '@fortawesome/free-solid-svg-icons';
import { useAuth } from '~/components/Authentication/AuthContext';
import Pagination from '~/components/Pagination/Pagination';

//import signalR
import * as signalR from '@microsoft/signalr';

const cx = classNames.bind(styles);

function Header() {
    const navigate = useNavigate();
    const [menuVisible, setMenuVisible] = useState(false);
    const [notification, setNotification] = useState([]);
    const [hasNew, setHasNew] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const [pagedNotice, setPagedNotice] = useState([]);
    //User information
    const { user, logout } = useAuth();

    const [language, setLanguage] = useState('English');
    const LanguageMenu = [
        {
            title: 'English',
            code: 'en',
        },
        {
            title: 'Vietnamese',
            code: 'vi',
        },
    ];

    //SigalR Connection:
    const [connection, setConnection] = useState(null);
    const [page, setPage] = useState(1);

    useEffect(() => {
        if (!user) return;

        const newConnection = new signalR.HubConnectionBuilder()
            .withUrl(`https://localhost:7069/hub?userId=${user.id}`, {
                withCredentials: true,
            })
            .withAutomaticReconnect()
            .build();

        newConnection.on('ReceiveNotification', (notification) => {
            setNotification((prev) => [notification, ...prev]);
        });

        newConnection
            .start()
            .then(() => console.log(' SignalR connected'))
            .catch((err) => console.error(' SignalR Error:', err));

        setConnection(newConnection);

        return () => {
            newConnection.stop();
        };
    }, [user]);

    const renderLanguageList = () => {
        return LanguageMenu.map((item) => {
            return (
                <Button key={item.code} className={cx('languageItem')} onClick={() => setLanguage(item.title)}>
                    {item.title}
                </Button>
            );
        });
    };

    const fetchNotifications = async () => {
        const res = await fetch(`https://localhost:7069/${user.id}`, {
            method: 'GET',
            headers: { Accept: '*/*' },
            credentials: 'include',
        });
        const data = await res.json();
        data.reverse();
        setNotification(data);
        setIsOpen(true);
    };

    const perpage = 3;
    useEffect(() => {
        const startIndex = (page - 1) * perpage;
        const endIndex = startIndex + perpage;
        const postsOnPage = notification.slice(startIndex, endIndex);
        setPagedNotice(postsOnPage);
    }, [page, notification]);

    const renderNotificationList = () => {
        //When the pop-up is open, the has new is set to false
        setHasNew(false);
        if (pagedNotice.length > 0) {
            return (
                <>
                    {pagedNotice.map((item) => (
                        <div key={item.id} className={cx('notification')}>
                            <h3 className={cx('title')}>{item.title}</h3>
                            <p className={cx('content')}>{item.content}</p>
                        </div>
                    ))}

                    {/* Pagination đặt ngoài map */}
                    <Pagination current={page} total={notification.length} perPage={3} onPageChange={setPage} />
                </>
            );
        } else {
            return (
                <div className={cx('notification')}>
                    <p>You do not have any notification at now</p>
                </div>
            );
        }
    };

    const renderMenuItems = () => {
        return (
            <>
                <Button className={cx('profileNav', 'navBtn')} onClick={() => navigate(routes.profile_account)}>
                    <FontAwesomeIcon icon={faIdCardClip} /> Profile
                </Button>
                {user && (
                    <Button
                        className={cx('logOut', 'navBtn')}
                        onClick={() => {
                            logout();
                            navigate(routes.login);
                        }}
                    >
                        <FontAwesomeIcon icon={faRightFromBracket} /> Log out
                    </Button>
                )}
            </>
        );
    };

    const [avt, setAvt] = useState('');
    useEffect(() => {
        if (user) {
            setAvt(user.avatarUrl);
        }
    }, [user]);

    return (
        <div className={cx('wrapper')}>
            <div className={cx('container')}>
                <div className={cx('leftSide')}>
                    <div className={cx('logo')} onClick={() => navigate(routes.home)} style={{ cursor: 'pointer' }}>
                        <h2>On-Demand Tutors</h2>
                    </div>
                </div>
                <div className={cx('rightSide')}>
                    <HeadlessTippy
                        interactive
                        offset={[2, -2]}
                        trigger="click"
                        placement="bottom-end"
                        render={(attrs) => (
                            <div className={cx('languageList')} tabIndex="-1" {...attrs}>
                                <Popper>
                                    <div className={cx('languageItems')}>{renderLanguageList()}</div>
                                </Popper>
                            </div>
                        )}
                    >
                        <Button className={cx('languageBtn')}>{language}</Button>
                    </HeadlessTippy>
                    {/* Actions */}
                    <div className={cx('icon')}>
                        <SupportIcon />
                    </div>
                    <div className={cx('icon')}>
                        <LoveIcon />
                    </div>
                    <HeadlessTippy
                        interactive
                        offset={[2, -2]}
                        placement="bottom-end"
                        trigger="click"
                        onShow={fetchNotifications}
                        onClickOutside={() => setIsOpen(false)}
                        render={(attrs) => (
                            <div className={cx('notificationList')} tabIndex="-1" {...attrs}>
                                <Popper>
                                    <div className={cx('notificationItems')}>{renderNotificationList()}</div>
                                </Popper>
                            </div>
                        )}
                    >
                        <div className={cx('icon', { hasNew: hasNew })}>
                            <BellIcon />
                        </div>
                    </HeadlessTippy>

                    <div>
                        <HeadlessTippy
                            interactive
                            visible={menuVisible}
                            onClickOutside={() => setMenuVisible(false)}
                            offset={[21, 4]}
                            placement="bottom-end"
                            render={(attrs) => (
                                <div className={cx('Menu')} tabIndex="-1" {...attrs}>
                                    <Popper className={cx('popper')}>
                                        <div className={cx('MenuItems')}>{renderMenuItems()}</div>
                                    </Popper>
                                </div>
                            )}
                        >
                            <div className={cx('img-container')} onClick={() => setMenuVisible((prev) => !prev)}>
                                <Image src={avt} alt="avatar" className={cx('avatar')} />
                            </div>
                        </HeadlessTippy>
                    </div>
                    {user ? (
                        <div></div>
                    ) : (
                        <>
                            <Link
                                to={routes.login}
                                className="btn btn-outline-dark d-flex align-items-center gap-2 fw-semibold border-2 rounded-3 px-3"
                            >
                                <FontAwesomeIcon icon={faRightFromBracket} />
                                Log In
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Header;
