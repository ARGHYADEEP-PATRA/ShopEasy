import app from './app.js'
import dotenv from 'dotenv'
import { connectMongoDB } from './config/db.js'
if(process.env.NODE_ENV!=='PRODUCTION')
{
   dotenv.config({path:'backend/config/config.env'})

}
import {v2 as cloudinary} from 'cloudinary'
import Razorpay from 'razorpay'

connectMongoDB()
cloudinary.config({
   cloud_name:process.env.CLOUDINARY_NAME,
   api_key:process.env.API_KEY,
   api_secret:process.env.API_SECRET
})
 //handle uncought exception error
 process.on('uncaughtException',(err)=>{
    console.log(`Error: ${err.message}`)
    console.log('Server is shutting down due to uncought exception error')
    process.exit(1)
 })
// console.log(myanme)
const port=process.env.PORT || 3000 

export const instance = new Razorpay({
  key_id: process.env.RAZORPAY_API_KEY,
  key_secret:process.env.RAZORPAY_API_SECRET ,
  
});






const server=app.listen(port,()=>{
    console.log(`server is running on port ${port}`)
})   

process.on('unhandledRejection',(err)=>{
     console.log(`Error: ${err.message}`)
     console.log('server is shutting down due to unhandled promise rejection')
     server.close(()=>{
        process.exit(1) 
     })
})