// src/components/Dashboard/TaskListNumbers.jsx
import React from 'react';

const TaskListNumbers = ({data}) => {
    // Ensure data exists and has taskCounts before accessing
    if (!data || !data.taskCounts) {
        return <div>Loading task counts...</div>; // Or handle gracefully
    }

    const { taskCounts } = data; // Destructure taskCounts object

    return(
        <div className='flex justify-between mt-10 gap-5 screen'>
            <div className='rounded-xl w-[45%] py-6 px-9 bg-red-400'>
                <h2 className='text-3xl font-semibold'>{taskCounts.newTask}</h2> {/* Fixed: taskCounts.newTask */}
                <h3 className='text-xl font-medium'>New Task</h3>
            </div>
            <div className='rounded-xl w-[45%] py-6 px-9 bg-blue-400'>
                <h2 className='text-3xl font-semibold'>{taskCounts.completed}</h2> {/* Fixed: taskCounts.completed */}
                <h3 className='text-xl font-medium'>Completed Task</h3>
            </div>
            <div className='rounded-xl w-[45%] py-6 px-9 bg-green-400'>
                <h2 className='text-3xl font-semibold'>{taskCounts.active}</h2> {/* Fixed: taskCounts.active */}
                <h3 className='text-xl font-medium'>Accept Task</h3>
            </div>
            <div className='rounded-xl w-[45%] py-6 px-9 bg-yellow-400'>
                <h2 className='text-3xl font-semibold'>{taskCounts.failed}</h2> {/* Fixed: taskCounts.failed */}
                <h3 className='text-xl font-medium'>Failed Task</h3>
            </div>
        </div>
    )
}

export default TaskListNumbers;