import classNames from 'classnames/bind';
import style from './MyCertificate.module.scss';
import TextareaAutosize from 'react-textarea-autosize';

import Button from '~/components/Button';
import { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPenToSquare } from '@fortawesome/free-solid-svg-icons';
import SuccessModal from '~/components/Modal/successModal';

const cx = classNames.bind(style);
function Certificate() {
    const [form, setForm] = useState({
        header: '',
        descriptions: '',
    });

    const [certificates, SetCertificates] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isOpen, setIsOpen] = useState(false);
    const [editingIndex, setEditingIndex] = useState(null);
    const [editedData, setEditedData] = useState({});

    const getCertificates = async () => {
        setIsLoading(true);
        const datas = await fetch('https://localhost:7069/api/profile/certificates', {
            method: 'GET',
            headers: {
                Accept: '*/*',
            },
            credentials: 'include',
        })
            .then((res) => res.json())
            .then((data) => data);

        SetCertificates(datas);
        setIsLoading(false);
    };

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleEditClick = (index) => {
        if (editingIndex === index) {
            // Toggle off
            setEditingIndex(null);
            setEditedData({});
        } else {
            setEditingIndex(index);
            setEditedData({
                header: certificates[index].header,
                descriptions: certificates[index].descriptions,
            });
        }
    };
    const handleInputEditChange = (e, field) => {
        setEditedData({ ...editedData, [field]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!form.header || !form.descriptions) {
            alert('You have to fill all fields');
            return;
        }
        // Call API HERE

        try {
            const response = await fetch('https://localhost:7069/api/profile/certificate', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: '*/*',
                },
                credentials: 'include',
                body: JSON.stringify({
                    header: form.header,
                    descriptions: form.descriptions,
                }),
            });

            if (response.ok) {
                alert('Certificate created successfully!');

                await getCertificates();
                setForm({ header: '', descriptions: '' });
            } else {
                const error = await response.text();
                console.error('Error creating certificate:', error);
                alert('Failed to create certificate.');
            }
        } catch (error) {
            console.error('Error:', error);
            alert('An error occurred while sending the form.');
        }
    };

    // Call API Update Certificate
    const handleEditSave = async (id) => {
        try {
            const response = await fetch(`https://localhost:7069/api/profile/certificate/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: '*/*',
                },
                credentials: 'include',
                body: JSON.stringify(editedData),
            });

            if (response.ok) {
                await getCertificates();
                setEditingIndex(null);
                setEditedData({});
            } else {
                const error = await response.text();
                console.error('Update failed:', error);
            }
        } catch (error) {
            console.error('Error updating certificate:', error);
        }
    };

    useEffect(() => {
        getCertificates();
    }, []);

    return (
        <>
            <div className={cx('wrapper')}>
                <h1 className={cx('header')}>Certificate</h1>
                <div className={cx('formContainer')}>
                    <form className={cx('create-form')} onSubmit={handleSubmit}>
                        <h2 className={cx('formHeader')}>New Certificate</h2>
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
                            Add certificate
                        </Button>
                    </form>
                </div>
                <div className={cx('certificateList')}>
                    {certificates.map((item, index) => {
                        const isItemEditing = editingIndex === index;
                        return (
                            <div
                                className={cx('certificate', {
                                    isEditCertificate: isItemEditing,
                                })}
                                key={index}
                            >
                                <input
                                    className={cx('certificateHeader', {
                                        isEditTextBox: isItemEditing,
                                    })}
                                    readOnly={!isItemEditing}
                                    value={isItemEditing ? editedData.header : item.header}
                                    onChange={(e) => handleInputEditChange(e, 'header')}
                                />
                                <input
                                    className={cx('certificateDescription', {
                                        isEditTextBox: isItemEditing,
                                    })}
                                    readOnly={!isItemEditing}
                                    value={isItemEditing ? editedData.descriptions : item.descriptions}
                                    onChange={(e) => handleInputEditChange(e, 'descriptions')}
                                />
                                <div
                                    className={cx('EditIcon', {
                                        isEditIcon: isItemEditing,
                                    })}
                                    onClick={() => handleEditClick(index)}
                                >
                                    <FontAwesomeIcon icon={faPenToSquare} />
                                </div>
                                {isItemEditing && (
                                    <p>
                                        <Button className={cx('saveButton')} onClick={() => handleEditSave(item.id)}>
                                            Save
                                        </Button>
                                        <Button className={cx('deleteButton')} onClick={() => handleEditSave(item.id)}>
                                            Delete
                                        </Button>
                                    </p>
                                )}
                            </div>
                        );
                    })}
                </div>
                <SuccessModal isOpen={isOpen} message={'Update Successfully'} onClose={() => setIsOpen(false)} />
            </div>
        </>
    );
}

export default Certificate;
