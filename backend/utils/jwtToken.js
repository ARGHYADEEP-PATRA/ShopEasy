
//in this file we are generate a helper function in the function we generate a token and and set the token as cookie
export const sendToken=(user,statusCode,res)=>{        
    const token=user.getJWTToken()

    //options for cookies
    const options={
        expires:new Date(Date.now()+process.env.EXPIRE_COOKIE*24*60*60*1000),
        httpOnly:true,
    }


    res.status(statusCode)
    .cookie('token',token,options)
    .json({
        success:true,  
            user,
            token
    })

}