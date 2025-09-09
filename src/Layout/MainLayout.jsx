// src/components/layout/MainLayout.jsx
import { Outlet } from 'react-router-dom';
import Footer from './Footer';
import Header from '.';

function MainLayout() {
    return (
        <div className="app-container">
            <Header />
            <main className="main-content">
                <Outlet />
            </main>
            <Footer />
        </div>
    );
}

export default MainLayout;
