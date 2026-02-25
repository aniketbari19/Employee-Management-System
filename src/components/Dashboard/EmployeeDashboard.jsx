import React from 'react'
import Header from '../../others/Header'
import TaskNumbers from '../../others/TaskNumbers'
import TaskList from '../Tasklist/TaskList'

const EmployeeDashboard = (props) => {

  
  return (
    <div className='h-screen w-full bg-[#1C1C1C] p-10'>
        <Header changeUser={props.changeUser} data={props.data}  />
        <TaskNumbers data={props.data} />
        <TaskList data={props.data} />
    </div>
  )
}

export default EmployeeDashboard