import React from 'react'
import { customHook } from '../../context/AuthProvider';

const NewTask = ({data}) => {
  console.log(data);

  const [userData , setUserData] = customHook()
  
  
  return (
    
    <div className='shrink-0 h-full bg-blue-400 w-90 p-6 rounded-xl'>
            <div className=' flex justify-between items-center'>
                <h3 className='bg-red-500 px-3 py-2 rounded-xl font-semibold text-sm'>{data.category}</h3>
                <h4 className='font-semibold text-sm'>20 feb 2025</h4>
            </div>
            <h1 className='mt-5 text-2xl font-semibold '>{data.title}</h1>
            <p className='mt-4 text-lg font-medium'>{data.description}</p>
            <div className='flex justify-between items-center mt-4'>
                <button className='bg-green-500 rounded px-1 py-1 text-sm font-medium '>Mark as Complete</button>
                <button className='bg-red-500 rounded px-1 py-1 text-sm font-medium'>Mark as Failed</button>
            </div>
    </div>
  )
}

export default NewTask  