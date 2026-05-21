import React, { useState } from 'react'
import { FaRegEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { serverUrl } from '../App';

export default function SignUp() {
    const primaryColor = "#ff4d2d";
    const bgcolor = "#fff9f6";
    const hoverColor = "#e64323";
    const borderColor = "#ddd";
    const [showPassword,setshowPassword]=useState(false)
    const [role,setRole]=useState("user")
    const navigate=useNavigate()
    const [fullName,setFullName]=useState("")
    const [email,setEmail]=useState("")
    const [mobile,setMobile]=useState("")
    const [password,setPassword]=useState("")

    const handleSignUp=async ()=>{
      try {
        const result=await axios.post(`${serverUrl}/api/auth/signup`, 
          { fullName,email,mobile,password,role
          }, {withCredentials:true})
          console.log(result)
      } catch (error) {
        console.log(error)
      }
    }


  return (
    
    <div className='m-5 min-h-screen w-full flex items-center justify-center p-4' style={{background:bgcolor}}>

       <div className={`bg-white rounded-xl shadow-lg w-full max-w-md p-8`} style={{border:`1px solid ${borderColor} `}}>
          <h1 className='text-3xl font-bold mb-2' style={{color:primaryColor}}> Vingo </h1>
          <p className=' text-gray-600 mb-4'>Create a account to get started with delicious food deliveries</p>

          {/* full namme */}
            <div className='mb-4'>
             <label htmlFor="fullName" className='block text-gray-700 font-medium mb-1'>
              Full Name
             </label>
             <input type="text" className=' w-full border rounded-lg px-3 py-2 focus:outline-none 
              focus:border-orange-500' placeholder='Enter your full Name' style={{border: '1px solid ${border}'}} 
              onChange={(e)=>setFullName(e.target.value)} value={fullName}/>
            </div>
          
          
          {/* For Email */}
            <div className='mb-4'>
             <label htmlFor="email" className='block text-gray-700 font-medium mb-1'>
              Email
             </label>
             <input type="email" className=' w-full border rounded-lg px-3 py-2 focus:outline-none 
              focus:border-orange-500' placeholder='Enter your Email' style={{border: '1px solid ${border}'}}
              onChange={(e)=>setEmail(e.target.value)} value={email}/>
            </div>
          
          
          {/* for Mobile */}
            <div className='mb-4'>
             <label htmlFor="mobile" className='block text-gray-700 font-medium mb-1'>
              Mobile
             </label>
             <input type="text" className=' w-full border rounded-lg px-3 py-2 focus:outline-none 
              focus:border-orange-500' placeholder='Enter your Mobile No' style={{border: '1px solid ${border}'}}
              onChange={(e)=>setMobile(e.target.value)} value={mobile}/>
            </div>
            
          {/* for password  */}
            <div className='mb-4'>
             <label htmlFor="password" className='block text-gray-700 font-medium mb-1'>
              Password
             </label>
             <div className='relative '>
             <input type={`${showPassword?"text":"password"}`} className=' w-full border rounded-lg px-3 py-2 focus:outline-none 
              focus:border-orange-500' placeholder='Enter your full Name' style={{border: '1px solid ${border}'}}
              onChange={(e)=>setPassword(e.target.value)} value={password}/>
              
              <button className='absolute right-3 top-3.5 text-gray-500 cursor-pointer' onClick={()=>setshowPassword(prev=>!prev)}>
                {showPassword?<FaRegEye />:<FaEyeSlash />}
                </button>
              </div>
            </div>
                        
          {/* for role  */}
            <div className='mb-4'>
             <label htmlFor="role" className='block text-gray-700 font-medium mb-1'>
              Role
             </label>
             <div className=' flex gap-2'>
             {["user", "owner", "dliveryBoy"].map((r)=>(
              <button className='flex-1 border rounded-lg px-2 py-3 text-center font-medium transition-colors cursor-pointer ' 
              onClick={()=>setRole(r)}
              style={ role==r?{backgroundColor:primaryColor, color:'white'}: {border:`1px solid ${primaryColor}`,color:primaryColor}}>
              {r}</button>

             ))}
             </div>
            </div>

             {/* for Sigup button  */}
          <button  className='w-full font-semibold coursor-pointer py-2 rounded-lg  transition duration-200
           bg-[#ff4d2d] text-white hover:bg-[#e16a52] ' onClick={handleSignUp}>
            Sign up
          </button>

           {/* for Signup with google   */}
          <button className='w-full mt-4 flex items-center border rounded-lg border-gray-400 bg-gray-200 justify-center gap-2 px-2 py-2 transtion duration-200'>
            <FcGoogle size={20}/>
             <span> Sign up with google</span>
          </button>
         
          <p className='text-center mt-3 cursor-pointer' onClick={()=>navigate("/signin")}>Already have an accound? <span className='text-[#ff4d2d]'> Sign In</span></p>
          
        </div> 
    </div>
  )
}
