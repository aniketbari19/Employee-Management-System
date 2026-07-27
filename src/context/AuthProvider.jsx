import React, {createContext, useEffect, useState , useContext } from 'react'
import { getLocalStorage, setLocalStorage } from '../utils/LocalStorage'



export const AuthContext = createContext()

const AuthProvider = ({children}) => {
  setLocalStorage()

  const [userData, setUserData] = useState([])
  useEffect(() => {
    const {employees} = getLocalStorage()
    // console.log(admin)
    
    setUserData(employees)
    
    
  },[])
  
    
  return (
    <div>
      <AuthContext.Provider value={[userData,setUserData]}>
       {children}
      </AuthContext.Provider>
           
        
    </div>
  )
}


export const customHook = ()=>{
  return useContext(AuthContext);
}

export default AuthProvider