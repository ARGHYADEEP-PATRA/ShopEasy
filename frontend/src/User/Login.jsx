import React, { useEffect, useState } from 'react'
import '../UserStyles/Form.css'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { login, removeSuccess } from '../features/user/userSlice.js'
import { toast } from 'react-toastify'

function Login() {
    const dispatch=useDispatch()
    const nevigate=useNavigate()
    const [loginEmail,setLoginEmail]=useState("")
    const [loginPassword,setLoginPassword]=useState("")
    
    const location=useLocation()
    // console.log(new URLSearchParams(location.search).toString())
    const redirect=new URLSearchParams(location.search).get("redirect") || "/"
    // console.log(redirect)


    const {error,loading,success,isAuthenticated}=useSelector(state=>state.user)


    const loginSubmit=(e)=>{
      e.preventDefault()
      // console.log("hello")
      dispatch(login({email:loginEmail,password:loginPassword}))

    }

    


    useEffect(()=>{
      if(isAuthenticated)
      {
        nevigate(redirect)

      }
    },[isAuthenticated])


    useEffect(()=>{
        if(success)
        {
          toast.success("Login Successfull",{position:'top-center',autoClose:3000})
          dispatch(removeSuccess())
        }
    },[success])


    useEffect(()=>{
        if(error)
        {
          toast.error(error,{position:'top-center',autoClose:3000})
          dispatch(removeSuccess())
        }
    },[error])

  return (
    <div>
       <div className="form-container container">
         <div className="form-content">
            <form className="form" onSubmit={loginSubmit}>
                <h2>Sign in</h2>
                <div className="input-group">
                    <input type="email" placeholder='email'  value={loginEmail} onChange={(e)=>setLoginEmail(e.target.value)}/>
                </div>
                <div className="input-group">
                    <input type="password" placeholder='password'  value={loginPassword} onChange={(e)=>setLoginPassword(e.target.value)}/>
                </div>
                <button className="authBtn">Sign in</button>
                <p className="form-links">Forgot your Password?<Link to="/password/forgot">Reset Password</Link></p>
                <p className="form-links">Don't have an account?<Link to="/register">Sign up here</Link></p>
            </form>
         </div>
       </div>
    </div>
  )
}

export default Login