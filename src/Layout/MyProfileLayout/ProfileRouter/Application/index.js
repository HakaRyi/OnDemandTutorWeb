import classNames from 'classnames/bind';
import style from './Apllication.module.scss';
import { useState, useEffect } from 'react';
import TextareaAutosize from 'react-textarea-autosize';

import Image from '~/Images/Image';
import comingSoon from '~/assets/images/comingsoon.png';
import Button from '~/components/Button';
import SuccessModal from '~/components/Modal/successModal';
import { useAuth } from '~/components/Authentication/AuthContext';

const cx = classNames.bind(style);

function Applications() {
    const [form, setForm] = useState({
        header: '',
        descriptions: '',
    });
    const [applications, setApplications] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isOpen, setIsOpen] = useState(false);
    const { user } = useAuth();

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const getApplications = async () => {
        setIsLoading(true);
        const datas = await fetch('https://localhost:7069/api/Application/my', {
            method: 'GET',
            headers: {
                Accept: '*/*',
            },
            credentials: 'include',
        })
            .then((res) => res.json())
            .then((data) => data);
        console.log(datas);
        setApplications(datas);
        setIsLoading(false);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!form.header || !form.descriptions) {
            alert('You have to fill all fields');
            return;
        }
        // Call API HERE

        try {
            const response = await fetch('https://localhost:7069/api/Application/create', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: '*/*',
                },
                credentials: 'include',
                body: JSON.stringify({
                    userId: user.Id,
                    title: form.header,
                    content: form.descriptions,
                }),
            });

            if (response.ok) {
                setIsOpen(true);
                await getApplications();
                setForm({ header: '', descriptions: '' });
            } else {
                const error = await response.text();
                console.error('Error creating application:', error);
            }
        } catch (error) {
            console.error('Error:', error);
            alert('An error occurred while sending the form.');
        }
    };
    useEffect(() => {
        getApplications();
    }, []);

    return (
        <>
            <div className={cx('wrapper')}>
                <h1 className={cx('header')}>Applications</h1>
                <div className={cx('formContainer')}>
                    <form className={cx('create-form')} onSubmit={handleSubmit}>
                        <h2 className={cx('formHeader')}>New Apllication</h2>
                        <input
                            name="header"
                            value={form.header}
                            onChange={handleChange}
                            placeholder="Header"
                            className={cx('input')}
                            required
                        />
                        <TextareaAutosize
                            name="descriptions"
                            value={form.descriptions}
                            onChange={handleChange}
                            minRows={3}
                            maxRows={10}
                            placeholder="Type something..."
                            className={cx('input')}
                            required
                        />

                        <Button type="submit" className={cx('btn')}>
                            Send Application
                        </Button>
                    </form>
                </div>
                <div className={cx('certificateList')}>
                    {applications.map((item, index) => {
                        return (
                            <div className={cx('certificate')} key={index}>
                                <input className={cx('certificateHeader')} readOnly value={item.title} />
                                <input className={cx('certificateDescription')} readOnly value={item.content} />
                                <div className={cx('status')}>{item.status}</div>
                            </div>
                        );
                    })}
                </div>
                <SuccessModal isOpen={isOpen} message={'Create Successfully'} onClose={() => setIsOpen(false)} />
            </div>
        </>
    );
}

export default Applications;
