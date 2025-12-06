import mongoose from "mongoose";
import validator from 'validator'
import bcryptjs from "bcryptjs";
import jwt from 'jsonwebtoken'
import crypto from 'crypto'


const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Please enter your name"],
        maxLength: [25, "invalid name. Please enter a name with fewer than 25 character"],
        minLength: [3, "Name should contain more then 3 character"]
    },
    email: {
        type: String,
        required: [true, "Please enter your email"],
        unique: true,
        validate: [validator.isEmail, "Please enter valid email"],

    },
    password: {
        type: String,
        required: [true, "Please enter your password"],
        minLength: [8, "Password should contain more then 8 character"],
        select: false,                //for not displey password to admin
    },
    avatar: {
        public_id: {
            type: String,
            required: true,

        },
        url: {
            type: String,
            required: true,
        }
    },
    role: {                        //for differenciate user and admin
        type: String,
        default: 'user'
    },
    resetPasswordToken:String,
    resetPasswordExpire:Date,

},{timestamps:true})
//password hashing
userSchema.pre('save',async function(next){
    //1st scenario-->update {name,image,email}  //don't hash the password
        // 2nd-->update password //hash the password

        if(!this.isModified("password"))
        {
               return next()
        }
        this.password=await bcryptjs.hash(this.password,10)
        next()
        
})


//create jwt and set in cookies
userSchema.methods.getJWTToken=function()        //using methods we can create custom method in schema
{
    return jwt.sign({id:this._id},process.env.JWT_SECRET_KEY,{
        expiresIn:process.env.JWT_EXPIRE
    })
}                            


//verifying password
userSchema.methods.verifyPassword=async function(userEnteredPassword)
{
    return await bcryptjs.compare(userEnteredPassword,this.password)
}


//gernerating token

userSchema.methods.generatePasswordResetToken=function() {
    const resettoken=crypto.randomBytes(20).toString('hex')
    this.resetPasswordToken=crypto.createHash('sha256').update(resettoken).digest('hex')
    this.resetPasswordExpire=Date.now()+30*60*1000  //30minutes
    return resettoken

}
 


export default mongoose.model("User",userSchema)