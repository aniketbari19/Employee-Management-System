import React, { useContext } from 'react'
import { AuthContext, customHook } from '../context/AuthProvider'

const AllTask = ({newCount}) => {

    
    const [userData,setUserData] = customHook()
        
  return (
    <div id='alltask' className='h-[60%] bg-[#1c1c1c] mt-3 p-4 rounded'>
        <div className='flex justify-between items-center  bg-red-400 p-3 text-lg font-semibold mb-3 rounded-lg'>
            <h2 className='w-1/5 text-lg font-medium'>Employee Name </h2>
            <h4 className='w-1/5 text-lg font-medium'>NewTask</h4>
            <h4 className='w-1/5 text-lg font-medium'>Active</h4>
            <h4 className='w-1/5 text-lg font-medium'>Completed</h4>
            <h4 className='w-1/5 text-lg font-medium'>Failed</h4>
        </div>

        <div>
            {userData.map((elem , idx)=>{
                // console.log(elem.tasks.newTask);
                
                return<div key={idx} className='flex justify-between items-center border-2 border-emerald-500 p-3 text-lg font-semibold mb-3 rounded-lg'>
                        <h2 className='w-1/5 text-lg font-medium '>{elem.firstName}</h2>
                        <h4 className='w-1/5 text-lg font-medium text-blue-400'>{elem.taskStats.newTask}</h4>
                        <h4 className='w-1/5 text-lg font-medium text-yellow-400'>{elem.taskStats.active}</h4>
                        <h4 className='w-1/5 text-lg font-medium text-green-400'>{elem.taskStats.completed}</h4>
                        <h4 className='w-1/5 text-lg font-medium text-red-400'>{elem.taskStats.failed}</h4>
                    </div>
            })}
        </div>
        
        
    </div>
  )
}

export default AllTask