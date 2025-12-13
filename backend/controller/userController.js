
import handleAsyncError from "../middleware/handleAsyncError.js";
import User from '../models/userModel.js'
import crypto from 'crypto'
import HandleError from "../utils/handleError.js";
import { sendToken } from "../utils/jwtToken.js";
import { sendEmail } from "../utils/sendEmail.js";
import  {v2 as cloudinary}  from 'cloudinary'


//Register
export const registerUser=handleAsyncError(async(req,res,next)=>{
    // console.log(req.body)
    const {name,email,password,avatar}=req.body
    
    // console.log("all request data",name,email,password);

    const  myCloud=await cloudinary.uploader.upload(avatar,{
        folder:'avatars',
        width:150,
        crop:'scale'
    })

    // console.log("myCloud",myCloud)

    
    const user=await User.create({
        name,
        email,
        password,
        avatar:{
            public_id:myCloud.public_id,
            url:myCloud.secure_url
        }
    })
   
    sendToken(user,201,res)
})



//Login

export const loginUser=handleAsyncError(async(req,res,next)=>{
        const {email,password}=req.body

        if(!email||!password)
        {
          return next(new HandleError("email or password can not be empty",400))
        }


        // console.log("login started")
        const user=await User.findOne({email}).select("+password")
        // console.log("login started2")
        if(!user)
        {
           return  next(new HandleError("Invalid email or password",401))
        }
        // console.log("login started3")
        const isPasswordValid=await user.verifyPassword(password)
        // console.log("is pasdf psdf sd fas",isPasswordValid)
        // console.log("login started4")

        if(!isPasswordValid)
        {
            return next(new HandleError("Invalid email or password",401))
        }
        user.password=undefined
        // console.log("login started5")

        sendToken(user,200,res)
}) 



//Logout Function

export const logout=handleAsyncError(async(req,res,next)=>{

 
    res.cookie('token',null,{
        expires:new Date(Date.now()),
        httpOnly:true,

    })
    res.json({
        success:true,
        message:"Successfully Logged out"
    })
})



//Forgot Password and send email

export const requestPasswordReset=handleAsyncError(async(req,res,next)=>{
     const user=await User.findOne({email:req.body.email})
     if(!user)
     {
        return next(new HandleError("User does not exist",400))
     } 
     let resetToken
     try{
       resetToken=user.generatePasswordResetToken()
    //    console.log(resetToken)
       await user.save({validateBeforeSave:false})

     }catch(err){
        // console.log(err)
          return next(new HandleError("Could not save reset token please try again later",500))
     }
     const resetPasswordUrl=`${req.protocol}://${req.get('host')}/reset/${resetToken}`
    //  console.log(resetPasswordUrl)
     const message=`Use the following link to reset your password:${resetPasswordUrl}.\n\n this link will expire in 30 minutes.\n\n If you didn't request a password reset , Please ignore this message`
     try{
       //Send Email
       await sendEmail({
        email:user.email,
        subject:"Password Reset Request ",
        message:message

       })
       res.status(200)
       .json({
        success:true,
        message:`Email is sent to ${user.email} successfully`
       })
     }catch(err){
         user.resetPasswordToken=undefined
         user.resetPasswordExpire=undefined
         await user.save({validateBeforeSave:false})
         return next(new HandleError("Email can't be send please do again latter",400))
     }
})


//Reset Password
export const resetPassword=handleAsyncError(async(req,res,next)=>{
    //  console.log(req.params.token)

     const resetPasswordToken=crypto.createHash('sha256').update(req.params.token).digest('hex')
       
     const user=await User.findOne({
        resetPasswordToken,
        resetPasswordExpire:{$gt:Date.now()}
     })
     if(!user)
     {
        return next(new HandleError("reset password token is invalid or has been expired ",400))
     }
     const {password,confirmPassword}=req.body
     if(password!==confirmPassword)
     {
        return next(new HandleError("Password and confirm Password does not matched",400))
     }
     user.password=password
     user.resetPasswordToken=undefined
     user.resetPasswordExpire=undefined
     await user.save()
    //  sendToken(user,200,res)
    res.status(200)
       .json({
        success:true,
        message:"Password reset successfull "
       })
})

//Get user details

export const getUserDetails=handleAsyncError(async(req,res,next)=>{
    const user=await User.findById(req.user.id)
    // console.log(req.user.id)
    res.status(200).json({
        success:true,
        user
    })

})


//update password

export const updatePassword=handleAsyncError(async(req,res,next)=>{
    const {oldPassword,newPassword,confirmPassword}=req.body
    const user=await User.findById(req.user.id).select('+password')
    const checkPasswordMatch=await user.verifyPassword(oldPassword)

    if(!checkPasswordMatch)
    {
        return next(new HandleError("Old password is incorect",400))
    }
    if(newPassword!==confirmPassword)
    {
        return next(new HandleError("Password and Confirm Password does not match",400))
    }
    user.password=newPassword
    await user.save()
    sendToken(user,200,res)
})

//update profile

export const updateProfile=handleAsyncError(async(req,res,next)=>{
       const {name,email,avatar}=req.body

       const updateUserDetails={
        name,
        email,
       }

       if(avatar!=="")
       {
        const user=await User.findById(req.user.id)
        const imageId=user?.avatar?.public_id
        await cloudinary.uploader.destroy(imageId)
        
       }
       const myCloud=await cloudinary.uploader.upload(avatar,{
        folder:'avatars',
        width:150,
        crop:'scale'
       })

       updateUserDetails.avatar={
        public_id:myCloud.public_id,
        url:myCloud.secure_url
       }

    //    console.log("alskdfljas",updateUserDetails)
    //    console.log("mycloud ",myCloud)

       const user=await User.findByIdAndUpdate(req.user.id,updateUserDetails,{
        new:true,
        runValidators:true
       })

    //    console.log("user",user)

       res.status(200).json({
        success:true,
        message:"Profile Updated successfully",
        user
       })
})


//Admin Getting User Information

export const getUsersList=handleAsyncError(async(req,res,next)=>{
    const users=await User.find()


    res.status(200)
    .json({
        success:true,
        users
    })
})


//admin getting single user information

export const getSingleUser=handleAsyncError(async(req,res,next)=>{
    // console.log(req.params.id)
    const user=await User.findById(req.params.id)

    if(!user)
    {
        return next(new HandleError(`User does not exist with this id ${req.params.id}`,400))
    }

    res.status(200)
    .json({
        success:true,
        user
    })

})


//Admin changing User role
export const updateUserRole=handleAsyncError(async(req,res,next)=>{
    // console.log(req.params.id)
    

    const {role}=req.body
    // console.log(role)
    if(!role)
    {
        return next(new HandleError("role is required",404))
    }
    const newUserData={
        role
    }

    const user=await User.findByIdAndUpdate(req.params.id,newUserData,{
        new:true,
        runValidators:true
    })

    if(!user)
    {
        return next(new HandleError(`User does not exist with this id ${req.params.id}`,400))
    }

    res.status(200)
    .json({
        success:true,
        user
    })

})


//Admin delete a user
export const deleteUser=handleAsyncError(async(req,res,next)=>{
    // console.log(req.params.id)
   const user= await User.findById(req.params.id)
   if(!user)
   {
    return next(new HandleError("User not exist",400))
   }
   const imageId=user.avatar.public_id
   await cloudinary.uploader.destroy(imageId)
   await User.findByIdAndDelete(req.params.id)

    res.status(200)
    .json({
        success:true,
        message:"Uset deleted successfully"
    })

})





