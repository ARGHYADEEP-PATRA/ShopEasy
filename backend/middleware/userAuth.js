import User from "../models/userModel.js"
import HandleError from "../utils/handleError.js"
import handleAsyncError from "./handleAsyncError.js"
import jwt from 'jsonwebtoken'

export const verifyUserAuth=handleAsyncError(async(req,res,next)=>{
    // console.log("verify auth")
    const {token}=req.cookies
    
    // console.log(token)
    if(!token)
    {
        return next(new HandleError("Authentication is missing!Please login to access resource",401))
    }
    
    const decodedData=jwt.verify(token,process.env.JWT_SECRET_KEY)
    // console.log(decodedData);
    // console.log(req.user)
    req.user=await User.findById(decodedData.id)
    // console.log(req.user)
    next()


})



export const roleBasedAccess=(...roles)=>{
  return (req,res,next)=>{
      // console.log(req.user.role)
      // console.log(roles)
      if(!roles.includes(req.user.role))
      {
        return next(new HandleError(`Role --${req.user.role} is not allowed to access the resource`,403))
      }
      next()
  }
}