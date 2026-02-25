import React from 'react'
import AcceptTask from './AcceptTask'
import CompleteTask from './CompleteTask'
import FailedTask from './FailedTask'
import NewTask from './NewTask'

const TaskList = ({data}) => {
  return (
    <div id='tasklist' className='mt-10 h-[55%] w-full p-3 flex justify-start items-center gap-5 overflow-x-auto'>
        {data.tasks.map((elem,idx)=>{
          if(elem.active){
            return <AcceptTask key={idx} data={elem}/>
          }
          if(elem.newTask){
            return <NewTask key={idx} data={elem}/>
          }
          if(elem.completed){
            return <CompleteTask key={idx} data ={elem}/>
          }
          if(elem.failed){
            return <FailedTask key={idx} data ={elem}/>
          }
        })}
    </div>
        
)
}

export default TaskList