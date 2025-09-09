import React, { useState, useEffect } from 'react';
import './RegisterPage.css';
import axios from 'axios';
import { useNavigate, Link, useLocation } from 'react-router-dom';

const RegisterPage = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [showPassword, setShowPassword] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [modalMessage, setModalMessage] = useState('');

    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        confirmPassword: '',
        phoneNumber: '',
        age: '',
        sex: '',
        role: '',
        fullname: '',
        address: '',
    });

    const [errors, setErrors] = useState({});

    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const roleFromQuery = params.get('role');
        if (roleFromQuery === '1' || roleFromQuery === '2') {
            setFormData((prev) => ({
                ...prev,
                role: roleFromQuery,
            }));
        }
    }, [location.search]);

    const togglePasswordVisibility = () => {
        setShowPassword((prev) => !prev);
    };

    const validateField = (name, value) => {
        let message = '';

        switch (name) {
            case 'username':
                if (!value.trim()) message = 'Username is required.';
                else if (value.trim().length < 3) message = 'Must be at least 3 characters.';
                break;
            case 'fullname':
                if (!value.trim()) message = 'Full name is required.';
                break;
            case 'age':
                if (!value.trim()) message = 'Full name is required.';
                else {
                    if (value <= 0) message = 'age must be > 0';
                }
                break;
            case 'email':
                if (!value.trim()) message = 'Email is required.';
                else {
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailRegex.test(value))
                        message = 'Invalid email format. Please enter a valid email (Ex. abc@gmail.com)';
                }
                break;
            case 'password':
                if (!value) message = 'Password is required.';
                else if (value.length < 3) message = 'Must be at least 3 characters.';
                break;
            case 'confirmPassword':
                if (value !== formData.password) message = 'Passwords do not match.';
                break;
            case 'phoneNumber':
                if (!value.trim()) message = 'Phone number is required.';
                else {
                    const phoneRegex = /^(0|\+84)(3|5|7|8|9)([0-9]{8})$/; // Bắt đầu bằng 0, đủ 10 số
                    if (!phoneRegex.test(value))
                        message =
                            'Invalid phone number format. Phone number must start with 03 or 05 or 07 or 08 or 09 and have 10 digits.';
                }
                break;
            case 'address':
                if (!value.trim()) message = 'Address is required.';
                break;
            case 'sex':
                if (value === '') message = 'Please select gender.';
                break;
            case 'role':
                if (value === '') message = 'Please select role.';
                break;
            default:
                break;
        }

        setErrors((prev) => ({ ...prev, [name]: message }));
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
        validateField(name, value);
    };

    const showModalMessage = (msg) => {
        setModalMessage(msg);
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Validate tất cả fields
        let hasError = false;
        Object.entries(formData).forEach(([name, value]) => {
            validateField(name, value);
            if (!value || errors[name]) hasError = true;
        });
        if (hasError) return;

        const payload = {
            ...formData,
            age: formData.age ? parseInt(formData.age, 10) : null,
            sex: parseInt(formData.sex, 10),
            role: parseInt(formData.role, 10),
        };

        try {
            await axios.post('https://localhost:7069/api/Auth/register', payload);
            showModalMessage('Register successful! Redirecting to login...');
            setTimeout(() => navigate('/login'), 2000);
        } catch (err) {
            if (err.response && err.response.data) {
                if (typeof err.response.data === 'object') {
                    let messages = '';
                    for (const key in err.response.data) {
                        const val = err.response.data[key];
                        messages += `${key}: ${Array.isArray(val) ? val.join(', ') : val}\n`;
                    }
                    showModalMessage(messages || 'Registration failed!');
                } else {
                    showModalMessage('Error: ' + JSON.stringify(err.response.data));
                }
            } else {
                showModalMessage('Registration failed!');
            }
        }
    };

    const renderInput = (label, name, type = 'text', placeholder = '') => (
        <div className="mb-3">
            <label className="form-label fw-semibold">{label}</label>
            <input
                type={type}
                name={name}
                value={formData[name]}
                onChange={handleChange}
                className={`form-control form-control-lg ${errors[name] ? 'is-invalid' : ''}`}
                placeholder={placeholder}
            />
            {errors[name] && <div className="invalid-feedback">{errors[name]}</div>}
        </div>
    );

    return (
        <div className="content-container">
            <div className="container-fluid min-vh-100 d-flex flex-column align-items-center justify-content-start bg-white pt-5 wrap">
                <div className="register-box mt-4 px-4 px-sm-5 py-4 text-center">
                    <h2 className="fw-bold mb-2">SIGN UP</h2>
                    <p className="text-muted mb-3">
                        Already have an account?{' '}
                        <Link to="/login" className="text-dark fw-semibold text-decoration-none">
                            Log in
                        </Link>
                    </p>

                    <form className="text-start" onSubmit={handleSubmit}>
                        {renderInput('Username', 'username')}
                        {renderInput('Full Name', 'fullname')}
                        {renderInput('Email', 'email', 'email')}
                        {renderInput('Phone Number', 'phoneNumber')}
                        {renderInput('Address', 'address')}
                        {/* Password */}
                        <div className="mb-3">
                            <label className="form-label fw-semibold">Password</label>
                            <div className="input-group">
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    className={`form-control form-control-lg ${errors.password ? 'is-invalid' : ''}`}
                                    placeholder="Password"
                                />
                                <span
                                    className="input-group-text bg-white border-start-0"
                                    style={{ cursor: 'pointer' }}
                                    onClick={togglePasswordVisibility}
                                >
                                    <i className={`bi ${showPassword ? 'bi-eye-slash' : 'bi-eye'}`}></i>
                                </span>
                                {errors.password && <div className="invalid-feedback d-block">{errors.password}</div>}
                            </div>
                        </div>

                        {renderInput('Confirm Password', 'confirmPassword', 'password')}
                        {renderInput('Age', 'age', 'number')}

                        {/* Sex */}
                        <div className="mb-3">
                            <label className="form-label fw-semibold">Sex</label>
                            <select
                                name="sex"
                                value={formData.sex}
                                onChange={handleChange}
                                className={`form-select form-select-lg ${errors.sex ? 'is-invalid' : ''}`}
                            >
                                <option value="">Select</option>
                                <option value="0">Male</option>
                                <option value="1">Female</option>
                                <option value="2">Other</option>
                            </select>
                            {errors.sex && <div className="invalid-feedback">{errors.sex}</div>}
                        </div>

                        {/* Role */}
                        <div className="mb-3">
                            <label className="form-label fw-semibold">Role</label>
                            <select
                                name="role"
                                value={formData.role}
                                onChange={handleChange}
                                className={`form-select form-select-lg ${errors.role ? 'is-invalid' : ''}`}
                                disabled
                            >
                                <option value="">Select</option>
                                <option value="1">Student</option>
                                <option value="2">Tutor</option>
                            </select>
                            {errors.role && <div className="invalid-feedback">{errors.role}</div>}
                        </div>

                        <button type="submit" className="btn-pink">
                            Sign up
                        </button>
                    </form>
                </div>
            </div>

            {/* Modal */}
            {showModal && (
                <div className="modal-backdrop-custom" onClick={closeModal}>
                    <div
                        className={`modal-content-custom ${modalMessage.includes('successful') ? 'success' : 'error'}`}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <h4 className="modal-title-custom">Notification</h4>
                        <p className="modal-message">{modalMessage}</p>
                        <button className="modal-btn" onClick={closeModal}>
                            Close
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default RegisterPage;
