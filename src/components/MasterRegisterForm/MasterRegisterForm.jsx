import React, { useState } from 'react';
import ReactDOM from 'react-dom';
import axios from 'axios';
import './MasterRegisterForm.css';

export default function MasterRegisterForm({ onClose }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleRegister = async () => {
    setErrorMessage('');

    if (!email || !password || !firstName || !lastName || !phone) {
      setErrorMessage('Please fill in all fields');
      return;
    }

    try {
      const response = await axios.post('http://localhost:8080/api/auth/register/master', {
        email,
        password,
        firstName,
        lastName,
        phone
      }, {
        headers: {
          'Content-Type': 'application/json'
        }
      });

      const token = response.data.token;
      if (!token) throw new Error('Token not received');

      localStorage.setItem('token', token);
      onClose();
    } catch (error) {
      if (error.response?.status === 409) {
        setErrorMessage('This email is already registered');
      } else {
        setErrorMessage(error.response?.data?.message || 'Registration error');
      }
    }
  };

  return ReactDOM.createPortal(
    <div className="auth-modal">
      <div className="auth-form">
        <h3 className='service-h'>Master Registration</h3>
        <input className='input-register' type="text" placeholder="First Name" value={firstName} onChange={e => setFirstName(e.target.value)} />
        <input className='input-register' type="text" placeholder="Last Name" value={lastName} onChange={e => setLastName(e.target.value)} />
        <input className='input-register' type="text" placeholder="Phone" value={phone} onChange={e => setPhone(e.target.value)} />
        <input className='input-register' type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
        <input className='input-register' type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />

        {errorMessage && <div className="auth-error">{errorMessage}</div>}

        <button onClick={handleRegister}>Sign Up</button>
        <button onClick={onClose}>Close</button>
      </div>
    </div>,
    document.getElementById('modal-root')
  );
}
