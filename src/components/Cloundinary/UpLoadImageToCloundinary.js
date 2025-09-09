import React, { useRef, useState } from 'react';
import classNames from 'classnames/bind';
import style from './UploadImageToCloudinary.module.scss';

const cx = classNames.bind(style);

function UploadImageToCloudinary({ onUpload, uploadPreset, cloudName, areaText = 'Drag & drop or click to upload' }) {
    const [loading, setLoading] = useState(false);
    const [imageUrl, setImageUrl] = useState('');
    const [dragActive, setDragActive] = useState(false);
    const fileInputRef = useRef();

    const handleFileChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        await uploadFile(file);
    };

    const handleDrop = async (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        const file = e.dataTransfer.files[0];
        if (file) {
            await uploadFile(file);
        }
    };

    const handleDragOver = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(true);
    };

    const handleDragLeave = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
    };

    const uploadFile = async (file) => {
        setLoading(true);
        try {
            const url = await uploadImageToCloudinary(file);
            setImageUrl(url);
            if (onUpload) onUpload(url);
        } catch (err) {
            alert('Upload failed!');
        }
        setLoading(false);
    };

    return (
        <div
            onClick={() => fileInputRef.current && fileInputRef.current.click()}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            className={cx('inputField')}
            style={{
                border: dragActive ? '2px solid #e75480' : '2px dashed #ccc',
                background: dragActive ? '#fff0f6' : '#fafbfc',
            }}
        >
            <input
                type="file"
                style={{ display: 'none' }}
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="image/*"
            />
            {loading ? (
                <div>Uploading...</div>
            ) : imageUrl ? (
                <img
                    src={imageUrl}
                    alt="Uploaded"
                    style={{ width: 120, height: 120, objectFit: 'cover', borderRadius: 8, margin: 'auto' }}
                />
            ) : (
                <div style={{ color: '#e75480', fontWeight: 500 }}>{areaText}</div> // <-- bạn đang hiển thị dòng này
            )}
        </div>
    );
}

// Utility function for uploading to Cloudinary
export async function uploadImageToCloudinary(file) {
    const url = `https://api.cloudinary.com/v1_1/dy58p7wcs/image/upload`;
    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', 'OnDemandTutor');

    const response = await fetch(url, {
        method: 'POST',
        body: formData,
    });
    const data = await response.json();
    if (!data.secure_url) throw new Error('Upload failed');
    return data.secure_url;
}

export default UploadImageToCloudinary;
