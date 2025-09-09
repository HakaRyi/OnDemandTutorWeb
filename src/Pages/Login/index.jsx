import React, { useState } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './Login.css';
import { Link, useNavigate } from 'react-router-dom';
import { Modal, Button } from 'react-bootstrap';
import { useAuth } from '~/components/Authentication/AuthContext';
import Header from '~/Layout';
import Footer from '~/Layout/Footer';
import routes from '~/config/route';

export default function Login() {
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState({ username: '', password: '' });
    const [showSuccessModal, setShowSuccessModal] = useState(false);
    const [showErrorModal, setShowErrorModal] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');

    const { setUser } = useAuth();

    const togglePasswordVisibility = () => {
        setShowPassword((prev) => !prev);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.username.trim()) {
            setErrorMessage('Username is required.');
            setShowErrorModal(true);
            return;
        }
        if (!formData.password) {
            setErrorMessage('Password is required.');
            setShowErrorModal(true);
            return;
        }

        try {
            const res = await axios.post('https://localhost:7069/api/Auth/login', formData, {
                withCredentials: true,
                headers: {
                    'Content-Type': 'application/json',
                    Accept: '*/*',
                },
            });
            const token = res.data.token; // token backend trả về

            // Tách phần payload (phần giữa của JWT)
            const base64Payload = token.split('.')[1];
            const payload = JSON.parse(atob(base64Payload)); // giải mã base64 sang JSON

            var role = payload.Role; // lấy role theo key bạn tạo
            if (role === 'Admin') {
                navigate(routes.admin);
                return;
            }

            setShowSuccessModal(true); // phản hồi ngay

            // Chạy API lấy user song song, không block UI
            (async () => {
                try {
                    const meRes = await axios.get('https://localhost:7069/api/Auth/me', {
                        withCredentials: true,
                    });
                    if (meRes.data) {
                        sessionStorage.setItem('user', JSON.stringify(meRes.data));
                        sessionStorage.setItem('role', meRes.data.role || 'Unknown');
                        sessionStorage.setItem('userId', meRes.data.id);
                        setUser(meRes.data);
                    }
                } catch (err) {
                    sessionStorage.removeItem('user');
                    sessionStorage.removeItem('role');
                    sessionStorage.removeItem('userId');
                    setShowErrorModal(true);
                    navigate(routes.login);
                }
            })();
        } catch (err) {
            console.error('Axios error:', err);
            const msg =
                err.response?.data?.message ||
                (typeof err.response?.data === 'string' ? err.response.data : 'Login failed.');
            setErrorMessage(msg);
            setShowErrorModal(true);
        }
    };

    const handleSuccessClose = () => {
        setShowSuccessModal(false);
        navigate('/');
        window.location.reload();
    };

    return (
        <>
            <Header />
            <div className="login-container">
                <div className="login-box">
                    <h2 className="text-center fw-bold mb-3">Log in</h2>
                    <div className="text-center mb-3">
                        <Link to="/register?role=1" className="me-2 student text-decoration-none">
                            Sign up as a student
                        </Link>
                        or
                        <Link to="/register?role=2" className="ms-2 tutor text-decoration-none">
                            Sign up as a tutor
                        </Link>
                    </div>
                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label htmlFor="username" className="form-label">
                                Username
                            </label>
                            <input
                                type="text"
                                id="username"
                                name="username"
                                className="form-control"
                                placeholder="Your username"
                                value={formData.username}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="mb-3 position-relative">
                            <label htmlFor="password" className="form-label">
                                Password
                            </label>
                            <input
                                type={showPassword ? 'text' : 'password'}
                                id="password"
                                name="password"
                                className="form-control password-input"
                                placeholder="Your password"
                                value={formData.password}
                                onChange={handleChange}
                            />
                            <i
                                className={`bi ${showPassword ? 'bi-eye-slash' : 'bi-eye'} toggle-password-icon`}
                                onClick={togglePasswordVisibility}
                            ></i>
                        </div>

                        <div className="d-flex justify-content-between align-items-center mb-3">
                            <div className="form-check">
                                <input className="form-check-input" type="checkbox" id="remember" defaultChecked />
                                <label className="form-check-label" htmlFor="remember">
                                    Remember me
                                </label>
                            </div>
                            <a href="#" className="text-decoration-none small">
                                Forgot your password?
                            </a>
                        </div>

                        <button type="submit" className="btn btn-login">
                            Log in
                        </button>
                    </form>
                </div>
            </div>

            {/* Modals */}
            <Modal show={showSuccessModal} centered onHide={handleSuccessClose} dialogClassName="custom-modal">
                <Modal.Header closeButton>
                    <Modal.Title className="w-100 text-center">
                        <div className="success-icon text-pink">
                            <i className="bi bi-check-circle-fill"></i>
                        </div>
                        <h4 className="fw-bold">Login Successful!</h4>
                    </Modal.Title>
                </Modal.Header>
                <Modal.Body className="text-center">Welcome back! You have successfully logged in.</Modal.Body>
                <Modal.Footer className="justify-content-center">
                    <Button className="btn-pink" onClick={handleSuccessClose}>
                        Go to Homepage
                    </Button>
                </Modal.Footer>
            </Modal>

            <Modal
                show={showErrorModal}
                centered
                onHide={() => setShowErrorModal(false)}
                dialogClassName="custom-modal"
            >
                <Modal.Header closeButton>
                    <Modal.Title className="w-100 text-center">
                        <div className="error-icon text-danger">
                            <i className="bi bi-x-circle-fill"></i>
                        </div>
                        <h4 className="fw-bold">Login Failed</h4>
                    </Modal.Title>
                </Modal.Header>
                <Modal.Body className="text-center">{errorMessage}</Modal.Body>
                <Modal.Footer className="justify-content-center">
                    <Button variant="secondary" onClick={() => setShowErrorModal(false)}>
                        Try Again
                    </Button>
                </Modal.Footer>
            </Modal>

            <Footer />
        </>
    );
}
