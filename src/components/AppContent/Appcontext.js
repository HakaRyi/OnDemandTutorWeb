import { Fragment } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { publicRoutes } from '~/router/router';
import { useAuth } from '../Authentication/AuthContext';
import { useState, useEffect } from 'react';
import SessionExpiredModal from '~/components/Modal/SessionExpiredModal/index';

function AppContent() {
    const [showModal, setShowModal] = useState(false);
    const { user } = useAuth();

    const checkSession = async () => {
        const res = await fetch('https://localhost:7069/api/Auth/me', {
            credentials: 'include',
        });

        if (res.status === 401) {
            localStorage.removeItem('user');
            setShowModal(true);
        }
    };

    useEffect(() => {
        if (!user) return;

        checkSession();

        const interval = setInterval(() => {
            checkSession();
        }, 5 * 60 * 1000);

        return () => clearInterval(interval);
    }, [user]);

    return (
        <div className="App">
            <Routes>
                {publicRoutes.map((route, index) => {
                    let Layout = Fragment;
                    if (route.layout) {
                        Layout = route.layout;
                    }

                    const DefaultComponent = route.children?.[0]?.component;
                    const Page = route.component;

                    return (
                        <Route
                            path={route.path}
                            element={
                                <Layout>
                                    <Page />
                                </Layout>
                            }
                            key={index}
                        >
                            {DefaultComponent && <Route index element={<DefaultComponent />} />}
                            {route.children?.map((child, i) => {
                                const ChildPage = child.component;
                                return <Route path={child.path} element={<ChildPage />} key={i} />;
                            })}
                        </Route>
                    );
                })}
            </Routes>

            {showModal && <SessionExpiredModal onClose={() => setShowModal(false)} />}
        </div>
    );
}

export default AppContent;
