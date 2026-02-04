
import React from 'react';
import AcceptTask from './AcceptTask';
import NewTask from './NewTask';
import CompleteTask from './CompleteTask';
import FailedTask from './FailedTask';
import axios from 'axios';

const TaskList = ({ data }) => {
  const handleUpdateTask = async (taskId, status) => {
    try {
      const token = localStorage.getItem('token');
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };

      const res = await axios.put(
        `http://localhost:5000/api/tasks/${taskId}`,
        { status },
        config
      );

      
      console.log('Task updated:', res.data);

    } catch (err) {
      console.error('Error updating task:', err);
      alert('Failed to update task status.');
    }
  };



  return (
    <div
      id='tasklist'
      className='h-[45%] overflow-x-auto flex items-center justify-start gap-5 flex-nowrap w-full py-5 mt-12'
    >
      {data.tasks.map((elem, idx) => {
        if (elem.active) {
          return (
            <AcceptTask
              key={idx}
              data={elem}
              onUpdateTask={(status) => handleUpdateTask(elem._id, status)}
            />
          );
        }
        if (elem.newTask) {
          return (
            <NewTask
              key={idx}
              data={elem}
              onUpdateTask={(status) => handleUpdateTask(elem._id, status)}
            />
          );
        }
        if (elem.completed) {
          return (
            <CompleteTask
              key={idx}
              data={elem}
              onUpdateTask={(status) => handleUpdateTask(elem._id, status)}
            />
          );
        }
        if (elem.failed) {
          return (
            <FailedTask
              key={idx}
              data={elem}
              onUpdateTask={(status) => handleUpdateTask(elem._id, status)}
            />
          );
        }
      })}
    </div>
  );
};

export default TaskList;