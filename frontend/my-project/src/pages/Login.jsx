import React from 'react'
import { useNavigate } from 'react-router-dom'
import { FaArrowLeftLong } from "react-icons/fa6";
import { useContext } from 'react';
import { AuthDataContext } from '../Context/AuthContext';
import { useState } from 'react';
import axios from 'axios';
import { userDataContext } from '../Context/UserContext';

const Login = () => {

    let navigate = useNavigate()
    let {serverUrl} = useContext(AuthDataContext)
    let {userData, setUserData} = useContext(userDataContext)
    let[email, setEmail] =useState("")
    let[password, setPassword] =useState("")


    const handleLogin = async (e) =>{
            e.preventDefault()
    
            try {
                let result =await axios.post(serverUrl + "/api/auth/login",{
                    email,
                    password
                },{withCredentials:true})
                setUserData(result.data)
                navigate("/")
                console.log(result)
            } catch (error) {
                console.log(error.response?.data)
            }
        }

  return (
    <div className='w-screen h-screen flex items-center justify-center relative'>

        <div className='w-[50px] h-[50px] bg-[red] absolute cursor-pointer top-[10%] left-[20px] rounded-[50%] flex items-center  justify-center'
            onClick={() => navigate("/home")}>
            <FaArrowLeftLong className='w-[25px] h-[25px] text-[white]' />
        </div>

            <form className='max-w-[900px] w-[90%] h-[600px] flex flex-col items-center justify-center
             md:items-start gap-2.5'onSubmit={handleLogin}>

                <h1 className='text-[30px] text-[black]'>Welcome to Airbnb</h1>

                <div className='w-[90%] flex items-start justify-start flex-col gap-2.5 '>
                    <label htmlFor="email" className='tex-[20px]'>Email</label>
                    <input type="text" id="email" className='w-[90%] h-10 border-2 border-[#555656] rounded-lg text-[18px] px-5'
                    required onChange={(e)=>setEmail(e.target.value)} value={email}/>
                </div>

                <div className='w-[90%] flex items-start justify-start flex-col gap-2.5' >
                    <label htmlFor="Password" className='tex-[20px]'>Password</label>
                    <input type="password" id="Password" className='w-[90%] h-10 border-2 border-[#555656] rounded-lg text-[18px] px-5'
                     required onChange={(e)=>setPassword(e.target.value)} value={password}/>
                </div>

                <button className='px-12 py-2.5 bg-[red] text-[white] text-[18px] md:px-25 rounded-lg cursor-pointer mt-5' >Login</button>

                <p className='text-[18px]'>Create an account <span className='text-[19px] text-[red] cursor-pointer'onClick={()=>navigate("/signup")}>Signup</span></p>

            </form>

        </div>
  )
}

export default Login
