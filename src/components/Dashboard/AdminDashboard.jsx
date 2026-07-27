import React, { useState } from 'react'
import Header from '../../others/Header'
import CreateTask from '../../others/CreateTask'
import AllTask from '../../others/AllTask'

const AdminDashboard = (props) => {
  
  const [newCount, setNewCount] = useState(false)
  
  return (
    <div className='h-screen w-full p-10 '>
        <Header changeUser={props.changeUser} data={props.data}/>
        <CreateTask setNewCount = {setNewCount} />
        <AllTask newCount={newCount}/>
    </div>
  )
}

export default AdminDashboard