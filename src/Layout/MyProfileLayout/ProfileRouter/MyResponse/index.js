import classNames from 'classnames/bind';
import style from './MyResponse.module.scss';
import Button from '~/components/Button';
import { useEffect, useState } from 'react';
import TextareaAutosize from 'react-textarea-autosize';

import ModelPopup from '~/Layout/MyProfileLayout/Component/ModelPopup';
import SuccessModal from '~/components/Modal/successModal';
import SessionExpiredModal from '~/components/Modal/SessionExpiredModal';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPenToSquare } from '@fortawesome/free-solid-svg-icons';
import Pagination from '~/components/Pagination/Pagination';

const cx = classNames.bind(style);

function MyResponse() {
    const [posts, setPosts] = useState([]);
    const [grades, setGrades] = useState([]);
    const [subjects, setSubjects] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isOpen, setIsOpen] = useState(false);
    const [isOpenUpdate, setIsOpenUpdate] = useState(false);
    const [postsOnPage, setPostsOnPage] = useState([]);
    const [page, setPage] = useState(1);
    const [showModal, setShowModal] = useState(false);

    const getPost = async () => {
        setIsLoading(true);
        const datas = await fetch('https://localhost:7069/api/Post/token', {
            method: 'GET',
            headers: {
                Accept: '*/*',
            },
            credentials: 'include',
        })
            .then((res) => res.json())
            .then((data) => data);
        datas.reverse();
        setPosts(datas);
        setIsLoading(false);
    };

    const perpage = 3;
    useEffect(() => {
        const startIndex = (page - 1) * perpage;
        const endIndex = startIndex + perpage;
        const postsOnPage = posts.slice(startIndex, endIndex);
        setPostsOnPage(postsOnPage);
    }, [page, posts]);

    useEffect(() => {
        const getFormData = async () => {
            setIsLoading(true);
            try {
                const [subjectData, gradeData] = await Promise.all([
                    fetch('https://localhost:7069/api/Subject', {
                        method: 'GET',
                        headers: { Accept: '*/*' },
                        credentials: 'include',
                    }).then((res) => res.json()),

                    fetch('https://localhost:7069/api/Grade', {
                        method: 'GET',
                        headers: { Accept: '*/*' },
                        credentials: 'include',
                    }).then((res) => res.json()),
                ]);

                return { subjectData, gradeData }; // trả về object nếu muốn
            } catch (err) {
                console.error('Lỗi khi fetch form data:', err);
                return { subjectData: [], gradeData: [] }; // fallback
            }
        };

        const fetchFormData = async () => {
            const { subjectData, gradeData } = await getFormData();
            setSubjects(subjectData);
            setGrades(gradeData);
            setIsLoading(false);
        };

        getPost();
        fetchFormData();
    }, []);

    const [selectedPost, setSelectedPost] = useState(null);
    const [selectedId, setSelectedId] = useState(null);

    const [form, setForm] = useState({
        title: '',
        content: '',
        grade: '',
        subject: '',
        address: '',
        price: 0,
    });

    const [isEditing, setIsEditing] = useState(false);
    const [editingPostId, setEditingPostId] = useState(null);

    const fetchCourse = async (id) => {
        await fetch(`https://localhost:7069/api/Request/post/${id}`, {
            method: 'GET',
            headers: { Accept: '*/*' },
            credentials: 'include',
        })
            .then((res) => res.json())
            .then((data) => {
                setSelectedPost(Array.isArray(data) ? data : []);
                setSelectedId(id);
            });
    };

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log('Form data:', form);
        if (!form.title || !form.content || !form.price || !form.subject || !form.address || !form.grade) {
            // setForm({ title: '', content: '', date: '', subject: '', price: 0, address: '' });
            alert('You have to fill all fields');
            return;
        }
        // Call API HERE

        try {
            if (isEditing) {
                // Gửi yêu cầu PUT để chỉnh sửa post
                const reponse = await fetch(`https://localhost:7069/api/Post/update/${editingPostId}`, {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        title: form.title,
                        content: form.content,
                        gradeId: form.grade,
                        subjectId: form.subject,
                        address: form.address,
                        price: parseFloat(form.price),
                    }),
                    credentials: 'include',
                });
                if (reponse.ok) {
                    setIsOpenUpdate(true);

                    await getPost();
                    setForm({ title: '', content: '', price: 0, subject: '', address: '', grade: '' });
                } else {
                    const error = await reponse.text();
                    console.error('Error creating post:', error);
                    alert('Failed to create post.');
                }
                setIsEditing(false);
                setEditingPostId(null);
            } else {
                const response = await fetch('https://localhost:7069/api/Post/create', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        Accept: '*/*',
                    },
                    credentials: 'include',
                    body: JSON.stringify({
                        title: form.title,
                        content: form.content,
                        gradeId: form.grade,
                        subjectId: form.subject,
                        address: form.address,
                        price: parseFloat(form.price),
                    }),
                });

                if (response.ok) {
                    const data = await response.json();
                    console.log('Post created:', data);
                    setIsOpen(true);

                    await getPost();
                    setForm({ title: '', content: '', price: 0, subject: '', address: '', grade: '' });
                } else {
                    const error = await response.text();
                    console.error('Error creating post:', error);
                    alert('Failed to create post.');
                }
            }
        } catch (error) {
            console.error('Error:', error);
            alert('An error occurred while sending the form.');
        }
    };

    const handleEditClick = (item) => {
        const subjectObj = subjects.find((s) => s.name === item.subjectName);
        const gradeObj = grades.find((g) => g.name === item.grade);

        setForm({
            title: item.title,
            price: item.price,
            content: item.content,
            grade: gradeObj?.id || '',
            subject: subjectObj?.id || '',
            address: item.address,
        });
        setIsEditing(true);
        setEditingPostId(item.id);
    };

    useEffect(() => {
        if (selectedPost) {
            document.body.classList.add('no-scroll');
        } else {
            document.body.classList.remove('no-scroll');
        }

        // Clean up khi component unmount
        return () => {
            document.body.classList.remove('no-scroll');
        };
    }, [selectedPost]);

    const renderSkeletonPosts = () => {
        return Array.from({ length: 3 }).map((_, index) => (
            <div className={cx('post-container')} key={index}>
                <div className={cx('content')}>
                    <div className={cx('skeleton-box', 'skeleton-title')} />
                    <div className={cx('skeleton-box', 'skeleton-subtitle')} />
                    <div className={cx('skeleton-box', 'skeleton-content')} />
                    <div className={cx('skeleton-box', 'skeleton-subtitle')} />
                    <div className={cx('skeleton-box', 'skeleton-subtitle')} />
                </div>
                <div className={cx('skeleton-box', 'skeleton-button')} />
            </div>
        ));
    };

    return (
        <>
            {/* Form */}
            <form className={cx('create-form')} onSubmit={handleSubmit}>
                <h2 className={cx('formHeader')}>New Post</h2>
                <input
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    placeholder="Title"
                    className={cx('input')}
                    required
                />
                <input
                    name="price"
                    value={form.price}
                    onChange={handleChange}
                    placeholder="Price"
                    className={cx('input')}
                    required
                />
                <TextareaAutosize
                    name="content"
                    value={form.content}
                    onChange={handleChange}
                    minRows={3}
                    maxRows={10}
                    placeholder="Type something..."
                    className={cx('input')}
                    required
                />

                {/* Select Grade */}
                <select name="grade" value={form.grade} onChange={handleChange} className={cx('input')} required>
                    <option value="">Select Grade</option>
                    {grades.map((grade, index) => (
                        <option key={index} value={grade.id}>
                            {grade.name}
                        </option>
                    ))}
                </select>

                {/* Select Subject */}
                <select name="subject" value={form.subject} onChange={handleChange} className={cx('input')} required>
                    <option value="">Select Subject</option>
                    {subjects.map((subject, index) => (
                        <option key={index} value={subject.id}>
                            {subject.name}
                        </option>
                    ))}
                </select>

                <input
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    placeholder="Teaching Address"
                    className={cx('input')}
                    required
                />

                <Button type="submit" className={cx('btn')}>
                    Publish Post
                </Button>
            </form>
            <div className={cx('wrapper')}>
                {isLoading ? (
                    renderSkeletonPosts()
                ) : (
                    <>
                        {postsOnPage.map((item, index) => {
                            return (
                                <div className={cx('post-container')} key={index}>
                                    <div className={cx('content')}>
                                        <h3 className={cx('title')}>{item.title}</h3>
                                        <h4 className={cx('post-subject')}>
                                            {item.subjectName} {item.grade}
                                        </h4>
                                        <div className={cx('post-content')}>{item.content}</div>
                                        <div className={cx('post-address')}>
                                            <b>Address: </b>
                                            {item.address}
                                        </div>
                                        <div className={cx('post-date')}>
                                            <b>Create Day: </b>
                                            {item.createdAt}
                                        </div>
                                    </div>
                                    <Button className={cx('EditBtn')} onClick={() => handleEditClick(item)}>
                                        <FontAwesomeIcon icon={faPenToSquare} />
                                    </Button>
                                    <Button className={cx('btn')} onClick={() => fetchCourse(item.id)}>
                                        Detail
                                    </Button>
                                </div>
                            );
                        })}
                        {<Pagination current={page} total={posts.length} perPage={3} onPageChange={setPage} />}
                    </>
                )}
            </div>
            {selectedPost && (
                <ModelPopup
                    course={selectedPost}
                    onClose={() => setSelectedPost(null)}
                    postId={selectedId}
                    onPostDeleted={getPost}
                />
            )}
            <SuccessModal isOpen={isOpen} message={'Create Successfully'} onClose={() => setIsOpen(false)} />
            <SuccessModal
                isOpen={isOpenUpdate}
                message={'Update Successfully'}
                onClose={() => setIsOpenUpdate(false)}
            />

            {showModal && <SessionExpiredModal onClose={() => setShowModal(false)} />}
        </>
    );
}

export default MyResponse;
