import mongoose, { Schema } from "mongoose";


//schema for user
const userSchema=new mongoose.Schema({
   fullName:{
    type:String,
    require:true
   },
   email:{
    type:String,
    require:true,
    unique:true
   },
   password:{
    type:String
   },
   mobile:{
    type:String,
    require:true
   },
   role:{
    type:String,
    enum:["user", "owner", "dliveryBoy"],
    require:true
   },

   resetOtp:{
      type:String
   },
   isOtpVerified:{
       type:Boolean,
       default:false
   },
   otpExpires:{
      type:Date
   }

}, {timestamps:true})

//create a model for user
const User=mongoose.model("User",userSchema)

export default User