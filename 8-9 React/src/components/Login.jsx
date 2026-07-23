import { Button, PasswordInput, TextInput } from '@mantine/core'
import axios from 'axios'
import React, { useState } from 'react'

const Login = () => {
    const [email,setEmail] = useState("")
    const [password,setPassword] = useState("")

    const handleLogin = async()=> {

        const loginData = {
            email : email,
            password : password
        }
        try {

        const res = await axios.post('http://localhost:8000/auth/login',loginData)
        // const token = res.data.token
        localStorage.setItem("token", res.data.token)
    
        }
        catch (error) {
            console.error(error)
          
        }

    }

  return (
    <div className='mx-auto w-100'>

    <TextInput value={email} onChange={(e)=>setEmail(e.target.value)} label="email"/>
    <PasswordInput value={password} onChange={(e)=>setPassword(e.target.value)} label="password"/>
    <Button onClick={handleLogin}>Login</Button>
    </div>
  )
}

export default Login