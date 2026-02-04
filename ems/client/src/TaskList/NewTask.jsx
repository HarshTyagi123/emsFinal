// src/components/TaskList/NewTask.jsx
import React from "react";

const NewTask = ({ data, onUpdateTask }) => {
  return (
    <div className='h-full flex-shrink-0 w-[300px] p-5 bg-blue-400 rounded-xl'>
      <div className='flex justify-between items-center'>
        <h3 className='bg-red-600 text-sm px-3 py-1 rounded'>{data.category}</h3>
        <h4>{new Date(data.date).toLocaleDateString()}</h4>
      </div>
      <h2 className='mt-5 text-xl font-semibold'>{data.title}</h2>
      <p className='text-xsm mt-2'>
        {data.description}
      </p>
      <div className="mt-4">
        <button
          onClick={() => onUpdateTask('accept')}
          className="bg-green-500 py-1 px-2 text-sm"
        >
          Accept Task
        </button>
      </div>
    </div>
  );
};

export default NewTask;