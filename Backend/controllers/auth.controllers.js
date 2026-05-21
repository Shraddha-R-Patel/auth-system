import User from "../models/user.model.js"
import bcrypt from "bcryptjs"
import genToken from "../utlis/token.js"
import {sendOtpMail} from "../utlis/mail.js"

  //for Signup controller
 export const signUp=async (req,res) => {
    try {
        const{fullName,password,email,mobile,role}=req.body   //sequence is diff
        let user=await User.findOne({email})
     if(user){
        return res.status(400).json({message:"user already exist"})
     }
     if(password.length<6){
        return res.status(400).json({message:"password mustbe 6 length character"})
     }
     if(mobile.length<10){
        return res.status(400).json({message:"mobile no mustbe 10 digit"})
     }

     const hashPassword=await bcrypt.hash(password,10)
     //create user
     user=await User.create({
        fullName,
        email,
        mobile,
        role,
        password:hashPassword
     })
      
     //cookies steup
     const token=await genToken(user._id)
     res.cookie("token",token,{
      secure:false,
      sameSite:"Strict",
      maxAge:7*24*60*60*1000,
      httpOnly:true

     })
     return res.status(201).json(user)

    } catch (error) {
        return res.status(500).json(`Sign up error ${error}`);
    }
}

//for SignINController 
export const signIn = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "user does not exist" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "incorrect password" });
    }

    const token = await genToken(user._id);

    res.cookie("token", token, {
      secure: false,
      sameSite: "Strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
      httpOnly: true
    });

    return res.status(200).json(user);
  } catch (error) {
    return res.status(500).json(`Sign in error ${error}`);
  }
};

//Signout Controller
export const signOut=async (req,res) => {
   try {
      res.clearCookie("token")
      return res.status(200).json({message:"log out successfully" })

   } catch (error) {
      return res.status(500).json(`sign out ${error}`)
   }
}

//for send otp 
export const sendOtp=async (req,res)=>{
try {
   const {email}=req.body
   const user=await User.findOne({email})
   if(!user){
      return res.status(400).json({message:"User not found" })
   }

   const otp=Math.floor(1000+ Math.random() * 90000).toString()
   user.resetOtp=otp
   user.otpExpires=Date.now()+5*60*1000
   user.isOtpVerified=false
   await user.save()
    await sendOtpMail(email,otp)
    return res.status(200).json({
  message: "OTP sent successfully"
})
} catch (error) {
    console.log("SEND OTP ERROR:")
   console.log(error)

   return res.status(500).json({
      message: error.message
   })
}
}

//otp verify
export const verifyOtp = async (req, res) => {
  try {
    const { email, otp } = req.body

    const user = await User.findOne({ email })

    if (
      !user ||
      user.resetOtp !== otp.toString() ||
      user.otpExpires < Date.now()
    ) {
      return res.status(400).json({
        message: "Invalid or expired OTP"
      })
    }

    user.isOtpVerified = true
    user.resetOtp = undefined
    user.otpExpires = undefined

    await user.save()

    return res.status(200).json({
      message: "OTP verified successfully"
    })

  } catch (error) {
    return res.status(500).json({
      message: `verify otp error ${error.message}`
    })
  }
}

//password resert
export const resetPassword = async (req, res) => {
  try {

    const { email, newPassword } = req.body

    const user = await User.findOne({ email })

    if (!user) {
      return res.status(400).json({
        message: "User not found"
      })
    }

    if (!user.isOtpVerified) {
      return res.status(400).json({
        message: "OTP verification required"
      })
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10)

    user.password = hashedPassword
    user.isOtpVerified = false
    user.resetOtp = undefined
    user.otpExpires = undefined

    await user.save()

    return res.status(200).json({
      message: "Password reset successfully"
    })

  } catch (error) {

    console.log("RESET PASSWORD ERROR:", error)

    return res.status(500).json({
      message: error.message
    })
  }
}

