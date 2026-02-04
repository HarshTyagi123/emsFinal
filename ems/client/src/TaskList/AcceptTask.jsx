
import React from "react";

const AcceptTask = ({ data, onUpdateTask }) => {
  return (
    <div className='h-full flex-shrink-0 w-[300px] p-5 bg-red-400 rounded-xl'>
      <div className='flex justify-between items-center'>
        <h3 className='bg-red-600 text-sm px-3 py-1 rounded'>{data.category}</h3>
        <h4>{new Date(data.date).toLocaleDateString()}</h4>
      </div>
      <h2 className='mt-5 text-xl font-semibold'>{data.title}</h2>
      <p className='text-sm mt-2'>
        {data.description}
      </p>
      <div className="flex justify-between mt-4">
        <button
          onClick={() => onUpdateTask('complete')}
          className="bg-green-500 py-1 px-2 text-sm"
        >
          Mark as Completed
        </button>
        <button
          onClick={() => onUpdateTask('fail')}
          className="bg-red-500 py-1 px-2 text-sm"
        >
          Mark as Failed
        </button>
      </div>
    </div>
  );
};

export default AcceptTask;