import express from "express"
import  dotenv from "dotenv"
dotenv.config()
import connectDb from "./config/db.js"
import cookieParser from "cookie-parser"
import authRouter from "./routes/auth.routes.js"
import cors from "cors"

const app=express()
//for server run 
const port=process.env.PORT || 5000
//middlewares
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}))
app.use(express.json())
app.use(cookieParser())
app.use("/api/auth",authRouter)


// for server access
app.listen(port,()=>{
    connectDb()
    console.log(`server started at ${port}`)
})


