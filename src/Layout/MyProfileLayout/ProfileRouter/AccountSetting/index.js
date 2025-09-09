import { useState, useEffect } from 'react';
import defaultAvt from '~/assets/images/defaultAvt.png';
import classNames from 'classnames/bind';
import style from './AccountSetting.module.scss';
import Image from '~/Images/Image';
import { CameraIcon } from '~/Icon';
import UploadImageToCloudinary from '~/components/Cloundinary/UpLoadImageToCloundinary';
import { useAuth } from '~/components/Authentication/AuthContext';
import TextareaAutosize from 'react-textarea-autosize';
import SuccessModal from '~/components/Modal/successModal';

const cx = classNames.bind(style);

function AccountSetting() {
    const { user, setUser } = useAuth();
    const [grades, setGrades] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const getInfor = async () => {
        try {
            const fetchGrade = await fetch('https://localhost:7069/api/Grade', {
                method: 'GET',
                headers: { Accept: '*/*' },
                credentials: 'include',
            }).then((res) => res.json());

            const meRes = await fetch('https://localhost:7069/api/Auth/profile', {
                method: 'GET',
                headers: { Accept: '*/*' },
                credentials: 'include',
            });

            if (!meRes.ok) {
                const err = await meRes.json();
                throw new Error(err.message || 'Fetch user failed');
            }

            if (!fetchGrade) {
                throw new Error('Fetch grade failed');
            }

            setGrades(fetchGrade);
            const userData = await meRes.json();
            setUser(userData);
            localStorage.setItem('user', JSON.stringify(userData));
        } catch (err) {
            console.error('Error:', err.message);
        }
    };

    const locations = [
        { name: 'An Giang', value: 'AnGiang' },
        { name: 'Ba Ria Vung Tau', value: 'BaRiaVungTau' },
        { name: 'Bac Giang', value: 'BacGiang' },
        { name: 'Bac Kan', value: 'BacKan' },
        { name: 'Bac Lieu', value: 'BacLieu' },
        { name: 'Bac Ninh', value: 'BacNinh' },
        { name: 'Ben Tre', value: 'BenTre' },
        { name: 'Binh Dinh', value: 'BinhDinh' },
        { name: 'Binh Duong', value: 'BinhDuong' },
        { name: 'Binh Phuoc', value: 'BinhPhuoc' },
        { name: 'Binh Thuan', value: 'BinhThuan' },
        { name: 'Ca Mau', value: 'CaMau' },
        { name: 'Can Tho', value: 'CanTho' },
        { name: 'Cao Bang', value: 'CaoBang' },
        { name: 'Da Nang', value: 'DaNang' },
        { name: 'DakLak', value: 'DakLak' },
        { name: 'DakNong', value: 'DakNong' },
        { name: 'Dien Bien', value: 'DienBien' },
        { name: 'Dong Nai', value: 'DongNai' },
        { name: 'Dong Thap', value: 'DongThap' },
        { name: 'Gia Lai', value: 'GiaLai' },
        { name: 'Ha Giang', value: 'HaGiang' },
        { name: 'Ha Nam', value: 'HaNam' },
        { name: 'Ha Noi', value: 'HaNoi' },
        { name: 'Ha Tinh', value: 'HaTinh' },
        { name: 'Hai Duong', value: 'HaiDuong' },
        { name: 'Hai Phong', value: 'HaiPhong' },
        { name: 'Hau Giang', value: 'HauGiang' },
        { name: 'Hoa Binh', value: 'HoaBinh' },
        { name: 'Hung Yen', value: 'HungYen' },
        { name: 'Khanh Hoa', value: 'KhanhHoa' },
        { name: 'Kien Giang', value: 'KienGiang' },
        { name: 'KonTum', value: 'KonTum' },
        { name: 'Lai Chau', value: 'LaiChau' },
        { name: 'Lam Dong', value: 'LamDong' },
        { name: 'Lang Son', value: 'LangSon' },
        { name: 'Lao Cai', value: 'LaoCai' },
        { name: 'Long An', value: 'LongAn' },
        { name: 'Nam Dinh', value: 'NamDinh' },
        { name: 'Nghe An', value: 'NgheAn' },
        { name: 'Ninh Binh', value: 'NinhBinh' },
        { name: 'Ninh Thuan', value: 'NinhThuan' },
        { name: 'Phu Tho', value: 'PhuTho' },
        { name: 'Phu Yen', value: 'PhuYen' },
        { name: 'Quang Binh', value: 'QuangBinh' },
        { name: 'Quang Nam', value: 'QuangNam' },
        { name: 'Quang Ngai', value: 'QuangNgai' },
        { name: 'Quang Ninh', value: 'QuangNinh' },
        { name: 'Quang Tri', value: 'QuangTri' },
        { name: 'Soc Trang', value: 'SocTrang' },
        { name: 'Son La', value: 'SonLa' },
        { name: 'Tay Ninh', value: 'TayNinh' },
        { name: 'Thai Binh', value: 'ThaiBinh' },
        { name: 'Thai Nguyen', value: 'ThaiNguyen' },
        { name: 'Thanh Hoa', value: 'ThanhHoa' },
        { name: 'Thua Thien Hue', value: 'ThuaThienHue' },
        { name: 'Tien Giang', value: 'TienGiang' },
        { name: 'Tra Vinh', value: 'TraVinh' },
        { name: 'Tuyen Quang', value: 'TuyenQuang' },
        { name: 'Vinh Long', value: 'VinhLong' },
        { name: 'Vinh Phuc', value: 'VinhPhuc' },
        { name: 'Yen Bai', value: 'YenBai' },
        { name: 'Ho Chi Minh', value: 'HoChiMinh' },
    ];

    const [fullname, setFullname] = useState('');
    const [phone, setPhone] = useState('');
    const [email, setEmail] = useState('');
    const [address, setAddress] = useState('');
    const [description, setDescription] = useState('');
    const [location, setLocation] = useState('');
    const [grade, setGrade] = useState(0);
    const [selectedYear, setSelectedYear] = useState('');
    const [showUpload, setShowUpload] = useState(false);
    const [avatarUrl, setAvatarUrl] = useState(defaultAvt);

    const currentYear = new Date().getFullYear();
    const years = Array.from({ length: currentYear - 1900 + 1 }, (_, i) => currentYear - i);

    useEffect(() => {
        (async () => {
            await getInfor();
        })();
    }, []);

    useEffect(() => {
        if (user) {
            const profile = user.pRofileResponse || {};
            console.log(profile);
            setFullname(user.fullname || '');
            setPhone(user.phoneNumber || '');
            setEmail(user.email || '');
            setAddress(user.address || '');
            setAvatarUrl(user.avatarUrl?.trim() !== '' ? user.avatarUrl : defaultAvt);
            setDescription(profile.description || '');
            setLocation(profile.location || '');
            setGrade(user.pRofileResponse?.grade || '');
            if (user.age) {
                const birthYear = currentYear - user.age;
                setSelectedYear(birthYear.toString());
            }
        }
    }, [user]);

    useEffect(() => {
        if (user && selectedYear) {
            user.age = currentYear - parseInt(selectedYear);
        }
    }, [selectedYear]);

    const handleImageUpload = (url) => {
        setAvatarUrl(url);
        setShowUpload(false);
    };

    const handleOnClick = () => {
        const sex = user.sex === 'Male' ? 1 : 2;
        const role = user.role === 'Student' ? 1 : 2;

        fetch('https://localhost:7069/api/Auth/me', {
            method: 'PUT',
            headers: {
                Accept: '*/*',
                'Content-Type': 'application/json',
            },
            credentials: 'include',
            body: JSON.stringify({
                username: user.username,
                email: email || user.email,
                phoneNumber: phone || user.phoneNumber || null,
                age: user.age || null,
                sex: sex,
                role: role,
                fullname: fullname || user.fullname,
                address: address || user.address,
                avatarUrl: avatarUrl || user.avatarUrl || null,
                certificate: user.certificate || null,
                description: description || null,
                location: location || null,
                gradeId: grade || user.grade || null,
            }),
        })
            .then((res) => res.text())
            .then((data) => {
                const updatedUser = {
                    ...user,
                    username: user.username,
                    email,
                    phoneNumber: phone,
                    age: user.age,
                    sex,
                    role,
                    fullname,
                    address,
                    avatarUrl,
                    certificate: user.certificate,
                    description,
                    location,
                    gradeId: grade,
                };
                setUser(updatedUser);
                localStorage.setItem('user', JSON.stringify(updatedUser));
                setIsModalOpen(true);
            });
    };

    return (
        <div className={cx('wrapper')}>
            <h1 className={cx('header')}>Account Setting</h1>
            <span>Profile image</span>
            <div className={cx('image-container')}>
                <Image src={avatarUrl} alt="avatar" className={cx('avartar')} />
                <button className={cx('upload-avartar-btn')} onClick={() => setShowUpload((prev) => !prev)}>
                    <CameraIcon /> Upload Image
                </button>
            </div>
            {showUpload && (
                <div className={cx('upload_image')}>
                    <UploadImageToCloudinary onUpload={handleImageUpload} />
                </div>
            )}
            <div className={cx('information')}>
                <div className={cx('container')}>
                    <span>Full Name</span>
                    <input value={fullname} onChange={(e) => setFullname(e.target.value)} className={cx('input')} />
                </div>
                <div className={cx('container')}>
                    <span>Phone Number</span>
                    <input value={phone} onChange={(e) => setPhone(e.target.value)} className={cx('input')} />
                </div>
                <div className={cx('container')}>
                    <span>Email Address</span>
                    <input value={email} onChange={(e) => setEmail(e.target.value)} className={cx('input')} />
                </div>
                <div className={cx('container')}>
                    <span>Location</span>
                    <select
                        value={location}
                        onChange={(e) => setLocation(Number(e.target.value))}
                        className={cx('input')}
                    >
                        <option value="">-- Select Location --</option>
                        {locations.map((loc) => (
                            <option key={loc.value} value={loc.value}>
                                {loc.name}
                            </option>
                        ))}
                    </select>
                </div>
                <div className={cx('container')}>
                    <span>Address</span>
                    <input value={address} onChange={(e) => setAddress(e.target.value)} className={cx('input')} />
                </div>
                <div className={cx('container')}>
                    <span>Description</span>
                    <TextareaAutosize
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        minRows={3}
                        maxRows={10}
                        placeholder="Type something..."
                        className={cx('input')}
                        required
                    />
                </div>
                <div className={cx('container')}>
                    <span>Age</span>
                    <select
                        value={selectedYear}
                        onChange={(e) => setSelectedYear(e.target.value)}
                        className={cx('input')}
                    >
                        <option value="">--Choose Your Birth Year--</option>
                        {years.map((year, index) => (
                            <option key={index} value={year}>
                                {year}
                            </option>
                        ))}
                    </select>
                </div>
                <div className={cx('container')}>
                    <span>Grade</span>
                    <select value={grade} onChange={(e) => setGrade(Number(e.target.value))} className={cx('input')}>
                        <option value="">Select Grade</option>
                        {grades.map((gradeItem, index) => (
                            <option key={index} value={gradeItem.id}>
                                {gradeItem.name}
                            </option>
                        ))}
                    </select>
                </div>
                <button className={cx('saveChange')} onClick={handleOnClick}>
                    Save Changes
                </button>
            </div>
            <SuccessModal isOpen={isModalOpen} message="Update Successfully" onClose={() => setIsModalOpen(false)} />
        </div>
    );
}

export default AccountSetting;
