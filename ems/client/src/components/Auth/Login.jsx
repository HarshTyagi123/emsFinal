import React, { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
const Login = ({ handleLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const submithandler = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', {
        email,
        password,
      });
      
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      handleLogin(res.data.user); 
       toast.success('Login successful!'); 
    } catch (err) {
    toast.error(err.response?.data?.message || 'Login failed. Please check your credentials.');
    } finally {
      setEmail('');
      setPassword('');
    }
  };

  return (
    <div className='flex h-screen w-screen items-center justify-center'>
      <div className='border-2 border-emerald-600 rounded-xl p-20'>
        <form onSubmit={submithandler} className='flex flex-col items-center justify-center'>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className='outline-none bg-transparent border-2 border-emerald-600 text-xl py-3 px-5 rounded-full placeholder:text-gray-400'
            type='email'
            placeholder='Enter your email'
          />
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className='outline-none bg-transparent border-2 mt-3 border-emerald-600 text-xl py-3 px-5 rounded-full placeholder:text-gray-400'
            type='password'
            placeholder='Enter your password'
          />
          <button
            type='submit'
            className='border-none outline-none hover:bg-emerald-700 font-semibold mt-3 bg-emerald-600 text-xl py-3 px-5 rounded-full text-white'
          >
            Log in
          </button>
          
          <Link
            to="/signup" 
            className="mt-4 text-emerald-500 hover:underline" 
          >
            Don't have an account? Sign up
          </Link>
        </form>
      </div>
    </div>
  );
};

export default Login;