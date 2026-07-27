import React, { useContext, useState , useEffect } from 'react'
import { AuthContext } from '../context/AuthProvider'

const CreateTask = ({setNewCount}) => {
// localStorage.clear()
    const [userData,setUserData] = useContext(AuthContext)

    const [title, setTaskTitle] = useState('')
    const [description, setTaskDesc] = useState('')
    const [asignTo, setAsignTo] = useState('')
    const [date, setTaskDate] = useState('')
    const [category, setCategory] = useState('')

    const [newTask, setNewTask] = useState(null)


    useEffect(() => {
      if(newTask !== null){
        userData.forEach((elem)=>{

            if(newTask.asignTo == elem.firstName){
                elem.tasks.push(newTask);
               
                elem.taskStats.newTask=elem.taskStats.newTask + 1 ;
                if(newTask.newTask){
                    setNewCount((prev)=>!prev)

                }
                
            }
        })
        localStorage.setItem('employees',JSON.stringify(userData))
        


      }
        
    }, [newTask])
    

    const submitHandler = (e)=>{
        e.preventDefault()

        setNewTask({asignTo , title,date,description,category,active:false,newTask:true,complete:false,failed:false})
        
        
        
        setAsignTo('')
        setCategory('')
        setTaskDate('')
        setTaskDesc('')
        setTaskTitle('')
        

    }

  return (
      <div className='bg-[#1c1c1c] p-4 mt-4 rounded'>
            <form 
            onSubmit={(e)=>{
                submitHandler(e)
            }}
            className='w-full h-full flex justify-between gap-5'>
                <div className='w-1/2 h-full'>
                    <h3 className='mt-3 text-lg font-semibold'>Task title</h3>
                    <input 
                    value={title}
                    onChange={(e)=>{
                        setTaskTitle(e.target.value)
                    }}
                    className='text-lg mt-1   outline-none w-full border-2 border-gray-400 rounded px-3 py-1  font-medium placeholder:text-gray-300' type="text" placeholder='enter your task'/>
                    <h3 className='mt-3 text-lg font-semibold' >Date</h3>
                    <input
                    value={date}
                    onChange={(e)=>{
                        setTaskDate(e.target.value)
                    }}
                    className='text-lg mt-1  outline-none  w-full border-2 border-gray-400 rounded px-3 py-1  font-medium placeholder:text-gray-300' type="date" />
                    <h3 className='mt-3 text-lg font-semibold' >Asign to</h3>
                    <input 
                    value={asignTo}
                    onChange={(e)=>{
                        setAsignTo(e.target.value)
                    }}
                    className='text-lg  mt-1 outline-none  w-full border-2 border-gray-400 rounded px-3 py-1  font-medium placeholder:text-gray-300' type="text" placeholder='Employee name'/>
                    <h3 className='mt-3 text-lg font-semibold' >Category</h3>
                    <input 
                    value={category}
                    onChange={(e)=>{
                        setCategory(e.target.value)
                    }}
                    className='text-lg  mt-1 outline-none  w-full border-2 border-gray-400 rounded px-3 py-1  font-medium placeholder:text-gray-300' type="text"  placeholder='design,dev,etc'/>
                </div>
                <div className='flex flex-col items-start h-full w-1/2 '>
                    <h3 className='text-lg font-semibold'>Description</h3>
                    <textarea 
                    value={description}
                    onChange={(e)=>{
                        setTaskDesc(e.target.value)
                    }}
                    className='text-lg mt-2  outline-none  w-full border-2 border-gray-400 rounded px-3 py-1  font-medium placeholder:text-gray-300' cols={30} rows={8}></textarea>
                    <button className=' hover:bg-emerald-700 active:scale-95 mt-5 w-full bg-emerald-800 py-3 rounded-lg text-black font-semibold text-lg'>Create Task</button>
                </div>
            </form>
        </div>      

  )
}

export default CreateTask