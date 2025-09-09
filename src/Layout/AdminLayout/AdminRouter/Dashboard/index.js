import classNames from 'classnames/bind';
import styles from './Dashboard.module.scss';
import { useEffect, useState } from 'react';
import Button from '~/components/Button';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { FaCaretDown } from 'react-icons/fa';
import { faCaretDown } from '@fortawesome/free-solid-svg-icons';

const cx = classNames.bind(styles);

function Dashboard() {
    const [student, setStudent] = useState([]);
    const [tutor, setTutor] = useState([]);
    const [post, setPost] = useState([]);
    const [application, setApplication] = useState([]);

    //Styles
    const [show, setShow] = useState(false);

    //Get Data
    var fetchPost = async () => {
        const res = await fetch('https://localhost:7069/api/Post', {
            method: 'GET',
            headers: {
                Accept: '*/*',
                'Content-Type': 'application/json',
            },
        });
        const data = await res.json(); // đây mới là mảng trả về từ API
        setPost(data);
    };

    var fetchApplication = async () => {
        const res = await fetch('https://localhost:7069/api/Application/all', {
            method: 'GET',
            headers: {
                Accept: '*/*',
                'Content-Type': 'application/json',
            },
            credentials: 'include',
        });
        const data = await res.json();
        setApplication(data);
    };

    var fetchStudent = async () => {
        const res = await fetch('https://localhost:7069/api/Auth/allStudents', {
            method: 'GET',
            headers: {
                Accept: '*/*',
                'Content-Type': 'application/json',
            },
        });
        const data = await res.json();
        setStudent(data);
    };

    var fetchTutor = async () => {
        const res = await fetch('https://localhost:7069/api/Auth/allTutors', {
            method: 'GET',
            headers: {
                Accept: '*/*',
                'Content-Type': 'application/json',
            },
        });
        const data = await res.json();
        setTutor(data);
    };

    useEffect(() => {
        fetchPost();
        fetchApplication();
        fetchStudent();
        fetchTutor();
    }, []);

    //MainFunction
    const [openIds, setOpenIds] = useState([]);
    const [requests, setRequests] = useState({});

    const toggleDropdown = async (id) => {
        if (openIds.includes(id)) {
            setOpenIds(openIds.filter((x) => x !== id));
        } else {
            setOpenIds([...openIds, id]);
        }
        setShow(!show);
        if (!requests[id]) {
            try {
                const res = await fetch(`https://localhost:7069/api/Request/post/${id}`, {
                    method: 'GET',
                    headers: {
                        Accept: '*/*',
                        'Content-Type': 'application/json',
                    },
                    credentials: 'include',
                });
                const data = await res.json();
                setRequests((prev) => ({ ...prev, [id]: data }));
                console.log(requests);
            } catch (err) {
                console.error('Fetch error:', err);
            }
        }
    };

    return (
        <div className={cx('wrapper')}>
            <div className={cx('pageHeader')}>Dashboard</div>
            <div className={cx('container')}>
                <div className={cx('dashboard', 'student')}>
                    <p className={cx('header')}>Student</p>
                    <p className={cx('content')}>{student.length}</p>
                </div>
                <div className={cx('dashboard', 'tutor')}>
                    <p className={cx('header')}>Tutor</p>
                    <p className={cx('content')}>{tutor.length}</p>
                </div>
                <div className={cx('dashboard', 'posts')}>
                    <p className={cx('header')}>Posts</p>
                    <p className={cx('content')}>{post.length}</p>
                </div>
                <div className={cx('dashboard', 'application')}>
                    <p className={cx('header')}>Applications</p>
                    <p className={cx('content')}>{application.length}</p>
                </div>
            </div>
            <div className={cx('postContainer')}>
                <h2 className={cx('postContainerHeader')}>Posts</h2>
                <div className={cx('postList')}>
                    {post.length > 0 &&
                        post.map((item) => {
                            return (
                                <>
                                    <div className={cx('post-container')} key={item.id}>
                                        <div className={cx('content')}>
                                            <h3 className={cx('title')}>{item.title}</h3>
                                            <h4 className={cx('post-subject')}>
                                                {item.subjectName} {item.grade}
                                            </h4>
                                            <div className={cx('owner')}>Owner: {item.userName}</div>
                                            <div className={cx('post-content')}>{item.content}</div>
                                            <div className={cx('post-address')}>
                                                <b>Address: </b>
                                                {item.address}
                                            </div>
                                            <div className={cx('post-date')}>
                                                <b>Create Day: </b>
                                                {item.createdAt}
                                            </div>
                                            <div
                                                className={cx('post-Status')}
                                                style={{
                                                    backgroundColor:
                                                        item.postStatus === 'Active' ? '#c8ffca' : '#ffb6b6',
                                                }}
                                            >
                                                {item.postStatus}
                                            </div>
                                            <Button
                                                className={cx('dropdownBtn')}
                                                onClick={() => toggleDropdown(item.id)}
                                            >
                                                <FontAwesomeIcon
                                                    style={{ color: openIds.includes(item.id) ? 'red' : 'black' }}
                                                    icon={faCaretDown}
                                                />
                                            </Button>
                                        </div>
                                    </div>
                                    <div className={cx('requestContainer')}></div>
                                </>
                            );
                        })}
                </div>
            </div>
        </div>
    );
}

export default Dashboard;
