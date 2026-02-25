import React, { useContext, useEffect, useState } from 'react'
import Login from './components/Auth/Login'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import { setLocalStorage } from './utils/LocalStorage'
import AuthProvider, { AuthContext } from './context/AuthProvider'



const App = () => {
const [user, setUser] = useState(null)
  const [loggedInUserData, setLoggedInUserData] = useState(null)
  const [userData,setUserData] = useContext(AuthContext)
  
  useEffect(()=>{
    const loggedInUser = localStorage.getItem('loggedInUser')
    // console.log(loggedInUser);
    if(loggedInUser){
      const userData = JSON.parse(loggedInUser)
      setUser(userData.role)
      setLoggedInUserData(userData.data)
      
    }

  },[])
  
  
  const handleLogin = (email,password)=>{

    if(email == 'admin@me.com' && password == '123'){
      setUser('admin')
      localStorage.setItem('loggedInUser',JSON.stringify({role:'admin'}))
      
    }else if(userData){
      const employee = userData.find((e)=>email == e.email && password == e.password)
      if(employee){
        setUser('employee')
        setLoggedInUserData(employee)
        localStorage.setItem('loggedInUser',JSON.stringify({role:'employee', data:employee}))
      }
      
    }
    else{
      alert("Invalid Credentials")
    }

  }

  
  

  return (
    <div className='bg-black h-screen w-full text-white'>
      {!user ? <Login handleLogin={handleLogin} />: ''}
      {user == 'admin' ? <AdminDashboard changeUser={setUser} data={[userData]} /> : ''}
      {user == 'employee' ? <EmployeeDashboard changeUser={setUser} data={loggedInUserData}/> : ''}

    </div>
  )
}

export default App