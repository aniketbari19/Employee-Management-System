import React from 'react'

const TaskNumbers = ({data}) => {
  return (
    <div className='flex justify-start items-center mt-10 gap-5'>
        <div className='w-[45%] bg-green-400 rounded-xl p-8'>
            <h1 className='text-3xl font-bold '>{data.taskStats.newTask}</h1>
            <h3 className='text-2xl font-medium'>New Task</h3>
        </div>
        <div className='w-[45%] bg-blue-400 rounded-xl p-8'>
            <h1 className='text-3xl font-bold '>{data.taskStats.active}</h1>
            <h3 className='text-2xl font-medium'>Active</h3>
        </div>
        <div className='w-[45%] bg-yellow-400 rounded-xl p-8'>
            <h1 className='text-3xl font-bold '>{data.taskStats.completed}</h1>
            <h3 className='text-2xl font-medium'>Complete</h3>
        </div>
        <div className='w-[45%] bg-red-400 rounded-xl p-8'>
            <h1 className='text-3xl font-bold '>{data.taskStats.failed}</h1>
            <h3 className='text-2xl font-medium'>Failed</h3>
        </div>
        
        
    </div>
  )
}

export default TaskNumbers