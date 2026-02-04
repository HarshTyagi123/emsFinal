// src/components/Dashboard/CreateTask.jsx
import React, { useState } from 'react';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthProvider';
import axios from 'axios';

const CreateTask = () => {
  const [userData, setUserData] = useContext(AuthContext);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [asignTo, setAsignTo] = useState('');
  const [category, setCategory] = useState('');

  const submitHandler = async (e) => {
    e.preventDefault();

    if (!title || !description || !date || !asignTo || !category) {
            toast.error('Please fill all fields'); 
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };

      const res = await axios.post(
        'http://localhost:5000/api/tasks',
        {
          title,
          description,
          date,
          asignTo,
          category,
        },
        config
      );
      const userRes = await axios.get('http://localhost:5000/api/me', config);
      setUserData(userRes.data);

           toast.success('Task created successfully!');
      setTitle('');
      setDescription('');
      setDate('');
      setAsignTo('');
      setCategory('');

    } catch (err) {
      console.error('Error creating task:', err.response?.data?.message || err.message);
     toast.error(err.response?.data?.message || 'Failed to create task. Please try again.'); 
    }
  };

  return (
    <div className='p-5 bg-[#1c1c1c] mt-5 rounded'>
      <form onSubmit={submitHandler} className='flex flex-wrap w-full items-start justify-between'>
        <div className='w-1/2'>
          <div>
            <h3 className='text-sm text-gray-300 mb-0.5'>Task Title</h3>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400'
              type='text'
              placeholder='Enter the task title'
            />
          </div>

          <div>
            <h3 className='text-sm text-gray-300 mb-0.5'>Date</h3>
            <input
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400'
              type='date'
            />
          </div>
          <div>
            <h3 className='text-sm text-gray-300 mb-0.5'>Assign To</h3>
            <input
              value={asignTo}
              onChange={(e) => setAsignTo(e.target.value)}
              className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400'
              type='text'
              placeholder='employee name'
            />
          </div>
          <div>
            <h3 className='text-sm text-gray-300 mb-0.5'>Category</h3>
            <input
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400'
              type='text'
              placeholder='design,dev,etc'
            />
          </div>
        </div>
        <div className='w-1/2 flex flex-col items-start'>
          <h3 className='text-sm text-gray-300 mb-0.5'>Description</h3>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className='h-44 text-sm py-2 px-4 w-full rounded outline-none bg-transparent border-[1px] border-gray-400'
            placeholder='Task description...'
          ></textarea>

          <button
            type='submit'
            className='bg-emerald-500 py-3 hover:bg-emerald-600 px-5 rounded text-sm mt-4 w-full'
          >
            Create Task
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateTask;