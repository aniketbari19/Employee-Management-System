import React, { useState } from 'react'

const Login = ({handleLogin}) => {

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const submitHandler = (e)=>{
        e.preventDefault()
        handleLogin(email,password)
        setEmail('')
        setPassword('')
        
    }

  return (
    <div className='w-screen h-screen flex justify-center items-center text-white  '>
        <div className='border-2 border-emerald-400 p-20 rounded-xl items-center'>
            <form 
            onSubmit={(e)=>{
                submitHandler(e)
            }}
            className='flex flex-col gap-5'>
                <input
                    value={email}
                    onChange={(e)=>{
                        setEmail(e.target.value)
                        
                    }} 
                    required
                    className='text-xl border-2 border-emerald-400 rounded-full px-10 py-5 font-semibold placeholder:text-gray-500' type="text" placeholder='Enter your email'
                
                />
                <input
                    value={password}
                    onChange={(e)=>{
                        setPassword(e.target.value)
                        
                    }} 
                    required
                    className='text-xl border-2 border-emerald-400 rounded-full px-10 py-5 font-semibold placeholder:text-gray-500' type="password" placeholder='Enter password' 
                />
                <button 
                    className='text-xl border-2 border-emerald-400 rounded-full px-10 py-3 font-semibold placeholder:text-gray-500'
                >
                Log In
                </button>
            </form>
        </div>
    </div>
  )
}

export default Login