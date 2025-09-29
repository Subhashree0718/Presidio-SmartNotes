import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API, { setToken } from '../services/api';
import AuthForm from './AuthForm'; 
import toast from 'react-hot-toast';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const handleSubmit = async e => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    try {
      const res = await API.post('/auth/login', { email, password });
      const token = res.data.token;
      setToken(token);
      localStorage.setItem('jwtToken', token);
      toast.success('Login successful!');
      navigate('/notes');
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Invalid credentials.';
      setError(errorMsg);
    } finally {
      setIsLoading(false);
    }
  };
  const fields = [
    { name: 'email', label: 'Email', type: 'email', value: email, onChange: e => setEmail(e.target.value) },
    { name: 'password', label: 'Password', type: 'password', value: password, onChange: e => setPassword(e.target.value) }
  ];
  return (
    <AuthForm
      title="Welcome Back"
      fields={fields}
      onSubmit={handleSubmit}
      buttonText="Log In"
      isLoading={isLoading}
      error={error}
      subtext="Don't have an account?"
      linkText="Create new account"
      linkTo="/signup"
    />
  );
}

export default Login;