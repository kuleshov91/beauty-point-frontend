import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Logo from '../Logo/Logo.jsx';
import AuthForm from '../AuthForm/AuthForm.jsx';
import './SimpleHeader.css';

export default function SimpleHeader() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState('');
  const [userId, setUserId] = useState('');
  const [showAuth, setShowAuth] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    syncUserFromToken();
  }, []);

  const syncUserFromToken = () => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        setIsLoggedIn(true);
        setUserRole(payload.role || '');
        setUserId(payload.id || '');
      } catch (e) {
        console.error('Token parsing error:', e);
      }
    }
  };

  const openAuth = () => setShowAuth(true);

  const closeAuth = () => {
    setShowAuth(false);
    syncUserFromToken();
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsLoggedIn(false);
    setUserRole('');
    setUserId('');
    navigate('/'); // ✅ Переход на главную страницу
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
      <div id="simple-header">
        <Logo />
        <div id="simple-header-buttons">
          {isLoggedIn ? (
            <>
              <button id="profile-button" onClick={goToProfile}>Profile</button>
              <button id="log-out" onClick={handleLogout}>Log Out</button>
            </>
          ) : (
            <button id="log-in" onClick={openAuth}>Log In</button>
          )}
        </div>
      </div>

      {showAuth && <AuthForm onClose={closeAuth} />}
    </>
  );
}
