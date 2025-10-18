import React, { useState } from 'react';
import ReactDOM from 'react-dom';
import axios from 'axios';
import './AuthForm.css';

export default function AuthForm({ onClose }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleAuth = async (mode) => {
    setErrorMessage('');

    if (!email || !password) {
      setErrorMessage('Enter email and password');
      return;
    }

    try {
      const endpoint =
        mode === 'register'
          ? 'http://localhost:8080/api/auth/register/client'
          : 'http://localhost:8080/api/auth/login';

      const response = await axios.post(endpoint, {
        email,
        password
      }, {
        headers: {
          'Content-Type': 'application/json'
        }
      });

      const token = response.data.token;
      if (!token) throw new Error('Token is not received');

      localStorage.setItem('token', token);
      onClose();
    } catch (error) {
      if (error.response?.status === 409) {
        setErrorMessage('This email is already registered');
      } else if (error.response?.status === 401) {
        setErrorMessage('Wrong email or password');
      } else {
        setErrorMessage(error.response?.data?.message || 'Authorization error');
      }
    }
  };

  return ReactDOM.createPortal(
    <div className="auth-modal">
      <div className="auth-form">
        <h3 className='service-h'>Log In / Sign Up</h3>
        <input
          className='input-register'
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />
        <input
          className='input-register'
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />

        {errorMessage && <div className="auth-error">{errorMessage}</div>}

        <button onClick={() => handleAuth('login')}>Log In</button>
        <button onClick={() => handleAuth('register')}>Sign Up</button>
        <button onClick={onClose}>Close</button>
      </div>
    </div>,
    document.getElementById('modal-root')
  );
}