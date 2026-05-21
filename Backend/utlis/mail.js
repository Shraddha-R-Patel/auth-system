import nodemailer from "nodemailer"
import dotenv from "dotenv"
dotenv.config()



// Create a transporter using SMTP
const transporter = nodemailer.createTransport({
    service: "gmail",
  port: 465,
  secure: true, // use STARTTLS (upgrade connection to TLS after connecting)
  auth: {
    user: process.env.EMAIL,
    pass: process.env.PASS,
  },
});

export  const sendOtpMail=async(to,otp) =>{
    await transporter.sendMail({

  from: process.env.EMAIL,
  to: to,
  subject: "Reset your Password",
  
  html: `<p>your OTP for password reset is <b>${otp}</b>. it expires in 5 min.</p>`,

    })
}
