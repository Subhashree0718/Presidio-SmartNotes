import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';
import AuthForm from './AuthForm'; 
import toast from 'react-hot-toast';
function Signup() {
  const [name, setName] = useState('');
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
      await API.post('/auth/signup', { name, email, password });
      toast.success('Signup successful! Please log in.');
      navigate('/login');
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Signup failed. Please try again.';
      setError(errorMsg);
      toast.error(errorMsg);
    } finally {
      setIsLoading(false);
    }
  };
  const fields = [
    { name: 'name', label: 'Name', value: name, onChange: e => setName(e.target.value) },
    { name: 'email', label: 'Email', type: 'email', value: email, onChange: e => setEmail(e.target.value) },
    { name: 'password', label: 'Password', type: 'password', value: password, onChange: e => setPassword(e.target.value) }
  ];
  return (
    <AuthForm
      title="Create an Account"
      fields={fields}
      onSubmit={handleSubmit}
      buttonText="Sign Up"
      isLoading={isLoading}
      error={error}
    />
  );
}
export default Signup;