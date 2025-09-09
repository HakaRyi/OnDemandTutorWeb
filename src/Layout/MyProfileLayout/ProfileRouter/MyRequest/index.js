import classNames from 'classnames/bind';
import style from './MyRequest.module.scss';
import Image from '~/Images/Image';
import Button from '~/components/Button';
import { useState, useEffect } from 'react';
import Pagination from '~/components/Pagination/Pagination';

const cx = classNames.bind(style);
function MyRequest() {
    const [isLoading, SetIsLoading] = useState(false);
    const [posts, setPosts] = useState([]);
    const [page, setPage] = useState(1);
    const [pagedRequest, setPagedRequest] = useState([]);

    useEffect(() => {
        const getinfor = async () => {
            SetIsLoading(true);
            let request = [];
            await fetch('https://localhost:7069/api/Request/myProfile', {
                method: 'GET',
                headers: {
                    Accept: '*/*',
                },
                credentials: 'include',
            })
                .then((res) => {
                    if (res) {
                        return res.json();
                    }
                })
                .then((data) => {
                    if (Array.isArray(data)) {
                        request = data.map((element) => ({
                            postId: element.postId,
                            requestStatus: element.requestStatus,
                        }));
                    } else {
                        console.error('data.array is undefined or not an array:', data);
                    }
                });

            const postWithStatus = await Promise.all(
                request.map((req) =>
                    fetch(`https://localhost:7069/api/Post/${req.postId}`, {
                        method: 'GET',
                        headers: {
                            Accept: '*/*',
                        },
                        credentials: 'include',
                    })
                        .then((res) => res.json())
                        .then((postData) => ({
                            post: postData,
                            requestStatus: req.requestStatus,
                        })),
                ),
            );
            postWithStatus.reverse();
            setPosts(postWithStatus);
            SetIsLoading(false);
        };

        getinfor();
    }, []);

    const perpage = 3;
    useEffect(() => {
        const startIndex = (page - 1) * perpage;
        const endIndex = startIndex + perpage;
        const requestOnPage = posts.slice(startIndex, endIndex);
        setPagedRequest(requestOnPage);
    }, [page, posts]);

    const renderSkeleton = () => {
        const placeholders = Array.from({ length: 3 });
        return placeholders.map((_, index) => (
            <div className={cx('wrap')} key={index}>
                <div className={cx('header')}>
                    <div className={cx('skeleton-box', 'skeleton-title')}></div>
                </div>
                <div className={cx('container')}>
                    <div className={cx('post-content')}>
                        <div className={cx('skeleton-box', 'skeleton-title')}></div>
                        <div className={cx('skeleton-box', 'skeleton-text')}></div>
                        <div className={cx('skeleton-box', 'skeleton-text')}></div>
                        <div className={cx('skeleton-box', 'skeleton-text')}></div>
                        <div className={cx('skeleton-box', 'skeleton-text')}></div>
                    </div>
                </div>
            </div>
        ));
    };

    const renderRequest = () => {
        return pagedRequest.length == 0 ? (
            <div className={cx('noinfor')}>You have no request at now</div>
        ) : (
            <>
                {pagedRequest.map((post) => {
                    return (
                        <div className={cx('wrap')} key={post.post.id}>
                            <h2 className={cx('header')}>
                                <span className={cx('subject')}>{post.post.subjectName}</span>
                                <span className={cx('grade')}>Grade: {post.post.grade}</span>
                            </h2>
                            <div className={cx('container')}>
                                <div className={cx('post-content')}>
                                    <h3 className={cx('title')}>{post.post.title}</h3>
                                    <div className={cx('content')}>{post.post.content}</div>
                                    <div className={cx('classInfor')}>
                                        <div className={cx('price')}>
                                            <b>Price: </b>
                                            {post.post.price}
                                        </div>
                                        <div className={cx('address')}>
                                            <b>Address: </b>
                                            {post.post.address}
                                        </div>
                                    </div>
                                    <h4>
                                        Status :{' '}
                                        {post.requestStatus === 'Accepted' ? (
                                            <Button className={cx('contact-btn')}>Contact</Button>
                                        ) : (
                                            // Route to tutor or student profile here
                                            <span className={cx('status')}>
                                                {post.requestStatus === 'Rejected' ? 'Rejected' : 'Pending'}
                                            </span>
                                        )}{' '}
                                    </h4>
                                    <h3 className={cx('name')}>{post.post.userName}</h3>
                                </div>
                            </div>
                        </div>
                    );
                })}
                {<Pagination current={page} total={posts.length} perPage={3} onPageChange={setPage} />}
            </>
        );
    };

    return <div className={cx('wrapper')}>{isLoading ? renderSkeleton() : renderRequest()}</div>;
}

export default MyRequest;
