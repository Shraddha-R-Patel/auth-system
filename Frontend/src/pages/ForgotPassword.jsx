import React,{ useState }  from 'react'
import { IoArrowBackOutline } from "react-icons/io5";
import { Navigate, useNavigate } from 'react-router-dom';
import axios from "axios";
import { serverUrl } from '../App';


export default function ForgotPassword() {
    const [step,setStep]=useState(1)
    const borderColor = "#f97316"
    const border = "#ddd";
    const [email, setEmail] = useState("")
    const [newPassword,setNewPassword]=useState("")
     const [confirmPassword,setConfirmPassword]=useState("")
    const navigate=useNavigate()
    const[otp,setOtp]=useState("")


    const handleSendOtp=async ()=>{
      try {
        const result=await axios.post(`${serverUrl}/api/auth/send-otp`, 
          { email}, {withCredentials:true})
          console.log(result)
          setStep(2)
      } catch (error) {
        console.log(error)
      }
    }

    const handleVerifyOtp=async ()=>{
      try {
        const result=await axios.post(`${serverUrl}/api/auth/verify-otp`, 
          { email,otp}, {withCredentials:true})
          console.log(result)
          setStep(3)
      } catch (error) {
        console.log(error)
      }
    }

    const handleResetPassword=async ()=>{
        if(newPassword!=confirmPassword){
              return null
        }
      try {
        const result=await axios.post(`${serverUrl}/api/auth/reset-password`, 
          { email,newPassword}, {withCredentials:true})
          console.log(result)
          navigate("/signin")
      } catch (error) {
        console.log(error)
      }
    }



  return (
    <div  className='m-5 w-full flex items-center justify-center p-4  min-h-screen bg-[#fff9f6]' > 
      <div className={`bg-white rounded-xl shadow-lg w-full max-w-md p-8`} style={{border:`1px solid ${borderColor} `}}>
        <div className='flex items-center gap-4 mb-4'>
            <IoArrowBackOutline size={30} className='text-[#ff4d2d] cursor-pointer' 
            onClick={()=>navigate("/signin")}/>

        <h1 className='text-2xl font-bold text-center text-[#ff4d2d]'>
             Forgot password</h1>
        </div>
        {step==1 &&
         <div>
             {/* For Email */}
            <div className='mb-6'>
             <label htmlFor="email" className='block text-gray-700 font-medium mb-1'>
              Email
             </label>
             <input type="email" className=' w-full border rounded-lg px-3 py-2 focus:outline-none 
              focus:border-gray-200' placeholder='Enter your Email' style={{border: '1px solid ${border}'}}
              onChange={(e)=>setEmail(e.target.value)} value={email}/>
            </div>
              {/* for sendotp button  */}
          <button  className='w-full font-semibold coursor-pointer py-2 rounded-lg  transition duration-200
           bg-[#ff4d2d] text-white hover:bg-[#e16a52] ' onClick={handleSendOtp} >
            Send OTP
          </button>
         </div>   
        }

        {step==2 &&
          <div>
             {/* For enter otp */}
            <div className='mb-6'>
             <label htmlFor="email" className='block text-gray-700 font-medium mb-1'>
              Enter OTP
             </label>
             <input type="email" className=' w-full border rounded-lg px-3 py-2 focus:outline-none 
              focus:border-gray-200' placeholder='Enter your OTP' style={{border: '1px solid ${border}'}}
              onChange={(e)=>setOtp(e.target.value)} value={otp}/>
            </div>
              {/* for sendotp button  */}
          <button  className='w-full font-semibold coursor-pointer py-2 rounded-lg  transition duration-200
           bg-[#ff4d2d] text-white hover:bg-[#e16a52] ' onClick={handleVerifyOtp} >
            Verify OTP
          </button>
         </div>  
        }

        {step==3 &&
          <div>
             {/* For enter otp */}
            <div className='mb-6'>
             <label htmlFor="newPassword" className='block text-gray-700 font-medium mb-1'>
              Enter New Password
             </label>
             <input type="password" className=' w-full border rounded-lg px-3 py-2 focus:outline-none 
              focus:border-gray-200' placeholder='Enter New Password' style={{border: '1px solid ${border}'}}
              onChange={(e)=>setNewPassword(e.target.value)} value={newPassword}/>
            </div>
            <div>
             {/* For confirm password otp */}
            <div className='mb-6'>
             <label htmlFor="confirmPassword" className='block text-gray-700 font-medium mb-1'>
              Enter Confirm password
             </label>
             <input type="password" className=' w-full border rounded-lg px-3 py-2 focus:outline-none 
              focus:border-gray-200' placeholder='Enter Confirm Password' style={{border: '1px solid ${border}'}}
              onChange={(e)=>setConfirmPassword(e.target.value)} value={confirmPassword}/>
            </div>
            </div>
              {/* for sendotp button  */}
          <button  className='w-full font-semibold coursor-pointer py-2 rounded-lg  transition duration-200
           bg-[#ff4d2d] text-white hover:bg-[#e16a52] '  onClick={handleResetPassword}>
            Reseat password
          </button>
         </div>  
        }
        
      </div>
    </div>
  )
}
