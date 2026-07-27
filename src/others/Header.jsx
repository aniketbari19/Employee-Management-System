import React from 'react'

const Header = (props) => {
  // console.log(props.data);
  
  const logOutUser = ()=>{
    localStorage.setItem('loggedInUser','')
    props.changeUser('')
  }
  
  return (
    <div className=' flex justify-between items-center '>
        <h1 className='text-2xl font-medium '>Hello , <br /> <span className='text-3xl font-semibold'>{props.data.firstName}</span> </h1>
        <button onClick={logOutUser} className='bg-red-400 px-3 py-3 rounded-xl text-lg font-medium'>Log Out</button>
    </div>
  )
}

export default Header