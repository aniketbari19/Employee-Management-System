import React from 'react'

const CompleteTask = ({data}) => {
  
  return (
    <div className='shrink-0 h-full bg-yellow-400 w-90 p-5 rounded-xl'>
            <div className=' flex justify-between items-center'>
                <h3 className='bg-red-500 px-3 py-2 rounded-xl font-semibold text-sm'>{data.category}</h3>
                <h4 className='font-semibold text-sm'>20 feb 2025</h4>
            </div>
            <h1 className='mt-5 text-2xl font-semibold '>{data.title}</h1>
            <p className='mt-4 text-lg font-medium'>{data.description}</p>
            <div className='mt-4'>
                <button className='w-full bg-blue-400 text-sm font-medium rounded'>Completed</button>
            </div>
    </div>
  )
}

export default CompleteTask