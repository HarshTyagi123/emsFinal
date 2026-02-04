import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify'; 
const Signup = ({ handleLogin }) => { 
  const [firstname, setFirstname] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate(); 

  const submithandler = async (e) => {
    e.preventDefault();

    
    if (!firstname || !email || !password || !confirmPassword) {
      toast.error('All fields are required.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    

    try {
      const res = await axios.post('http://localhost:5000/api/auth/register', {
        firstname,
        email,
        password,
        
      });

      
      console.log('Registration successful:', res.data);
      toast.success("Registration successful:")
      setError(''); 

    
      if (handleLogin) {
          localStorage.setItem('token', res.data.token);
          localStorage.setItem('user', JSON.stringify(res.data.user));
          handleLogin(res.data.user); 
      }

      

    } catch (err) {
      toast.error('Registration failed:', err.response?.data?.message || err.message)
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      
      // setFirstname('');
      // setEmail('');
      // setPassword('');
      // setConfirmPassword('');
    }
  };

  return (
    <div className='flex h-screen w-screen items-center justify-center'>
      <div className='border-2 border-emerald-600 rounded-xl p-10'>
        <h2 className='text-2xl font-semibold mb-5'>Sign Up</h2>
        {error && <p className="text-red-500 mb-3">{error}</p>}
        <form onSubmit={submithandler} className='flex flex-col items-center justify-center'>
          <input
            value={firstname}
            onChange={(e) => setFirstname(e.target.value)}
            required
            className='outline-none bg-transparent border-2 border-emerald-600 text-lg py-2 px-4 rounded-full placeholder:text-gray-400 mb-3 w-full max-w-xs' // Added width and margin
            type='text'
            placeholder='Enter your first name'
          />
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className='outline-none bg-transparent border-2 border-emerald-600 text-lg py-2 px-4 rounded-full placeholder:text-gray-400 mb-3 w-full max-w-xs' // Added width and margin
            type='email'
            placeholder='Enter your email'
          />
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className='outline-none bg-transparent border-2 border-emerald-600 text-lg py-2 px-4 rounded-full placeholder:text-gray-400 mb-3 w-full max-w-xs' // Added width and margin
            type='password'
            placeholder='Enter your password'
          />
          <input
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
            className='outline-none bg-transparent border-2 border-emerald-600 text-lg py-2 px-4 rounded-full placeholder:text-gray-400 mb-3 w-full max-w-xs' // Added width and margin
            type='password'
            placeholder='Confirm your password'
          />
          <button
            type='submit'
            className='border-none outline-none hover:bg-emerald-700 font-semibold mt-2 bg-emerald-600 text-lg py-2 px-6 rounded-full text-white w-full max-w-xs' // Added width
          >
            Sign Up
          </button>
        </form>
        <p className="mt-4 text-center">
          Already have an account? <a href="/login" className="text-emerald-500 hover:underline">Log in</a>
        </p>
      </div>
    </div>
  );
};

export default Signup;