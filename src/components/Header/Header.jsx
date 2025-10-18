import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Logo from '../Logo/Logo';
import AuthForm from '../AuthForm/AuthForm';
import MasterRegisterForm from '../MasterRegisterForm/MasterRegisterForm';
import './Header.css';

export default function Header() {
  const [showAuth, setShowAuth] = useState(false);
  const [showMasterRegister, setShowMasterRegister] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userEmail, setUserEmail] = useState('');
  const [userRole, setUserRole] = useState('');
  const [userId, setUserId] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    syncUserFromToken();
  }, []);

  useEffect(() => {
    document.body.style.overflow = showAuth || showMasterRegister ? 'hidden' : 'auto';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [showAuth, showMasterRegister]);

  const syncUserFromToken = () => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        setIsLoggedIn(true);
        setUserEmail(payload.email || '');
        setUserRole(payload.role || '');
        setUserId(payload.id || '');
      } catch (e) {
        console.error('Token parsing error:', e);
      }
    }
  };

  const openAuth = () => setShowAuth(true);
  const openMasterRegister = () => setShowMasterRegister(true);
  const closeAuth = () => { setShowAuth(false); syncUserFromToken(); };
  const closeMasterRegister = () => { setShowMasterRegister(false); syncUserFromToken(); };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsLoggedIn(false);
    setUserEmail('');
    setUserRole('');
    setUserId('');
  };

  const goToProfile = () => {
    if (userRole === 'MASTER') {
      navigate('/master/profile', { state: { masterId: userId } });
    } else {
      navigate('/client/profile', { state: { clientId: userId } });
    }
  };

  return (
    <>
      <div id="header">
        <Logo />
        <div id="header-menu">
          <a href="#" draggable="false" onClick={openMasterRegister}>For private masters</a>

          {isLoggedIn ? (
            <>
              <span className="user-email">{userEmail}</span>
              <button id="profile-button" onClick={goToProfile}>Profile</button>
              <button id="log-out" onClick={handleLogout}>Log Out</button>
            </>
          ) : (
            <button id="log-in" onClick={openAuth}>Log In</button>
          )}
        </div>
      </div>

      {showAuth && <AuthForm onClose={closeAuth} />}
      {showMasterRegister && <MasterRegisterForm onClose={closeMasterRegister} />}
    </>
  );
}


