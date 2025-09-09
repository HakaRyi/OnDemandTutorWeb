import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { publicRoutes } from '~/router/router';
import { AuthProvider, useAuth } from './components/Authentication/AuthContext';
import { useState, useEffect } from 'react';
import SessionExpiredModal from '~/components/Modal/SessionExpiredModal/index';
import AppContent from './components/AppContent/Appcontext';

function App() {
    return (
        <Router>
            <AuthProvider>
                <AppContent />
            </AuthProvider>
        </Router>
    );
}

export default App;
