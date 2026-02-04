// src/components/Dashboard/AllTask.jsx
import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthProvider';
import axios from 'axios';

const AllTask = () => {
  const [userData, setUserData] = useContext(AuthContext);
  const [allUsers, setAllUsers] = useState([]);

  useEffect(() => {
    const fetchAllUsers = async () => {
      try {
        const token = localStorage.getItem('token');
        const config = {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        };

        const res = await axios.get('http://localhost:5000/api/users', config);
        // Filter to show only employees
        const employeesOnly = res.data.filter(user => user.role === 'employee');
        setAllUsers(employeesOnly);
      } catch (err) {
        console.error('Failed to fetch users:', err);
      }
    };

    if (userData?.role === 'admin') {
      fetchAllUsers();
    }
  }, [userData]);

  if (!userData) return <div>Loading...</div>;

  return (
    <div className='bg-black p-5 rounded mt-5'>
      <div className='bg-red-400 py-2 px-4 mb-2 flex justify-between rounded'>
        <h2 className='text-lg font-medium w-1/5'>Employee Name</h2>
        <h3 className='text-lg font-medium w-1/5'>New Task</h3>
        <h5 className='text-lg font-medium w-1/5'>Active Task</h5>
        <h5 className='text-lg font-medium w-1/5'>Completed</h5>
        <h5 className='text-lg font-medium w-1/5'>Failed</h5>
      </div>

      <div>
        {allUsers.map((elem, idx) => (
          <div
            key={idx}
            className='border-2 border-emerald-500 py-2 px-4 mb-2 flex justify-between rounded'
          >
            <h2 className='text-lg font-medium w-1/5'>{elem.firstname}</h2>
            <h3 className='text-lg font-medium w-1/5 text-blue-600'>
              {elem.taskCounts.active}
            </h3>
            <h5 className='text-lg font-medium w-1/5 text-yellow-600'>
              {elem.taskCounts.newTask}
            </h5>
            <h5 className='text-lg font-medium w-1/5 text-green-600'>
              {elem.taskCounts.completed}
            </h5>
            <h5 className='text-lg font-medium w-1/5 text-red-600'>
              {elem.taskCounts.failed}
            </h5>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllTask;