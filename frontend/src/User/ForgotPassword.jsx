import React, { use, useEffect, useState } from 'react'
import '../UserStyles/Form.css'
import PageTitle from '../Components/PageTitle'
import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'
import { useDispatch, useSelector } from 'react-redux'
import { forgotPassword, removeErrors, removeMessage } from '../features/user/userSlice'
import { toast } from 'react-toastify'
import Loader from '../Components/Loader'


function ForgotPassword() {
    const [email,setEmail]=useState("")

    const dispatch=useDispatch()

    const {loading,error,success,message}=useSelector(state=>state.user)
    

    useEffect(()=>{
      if(error)
      {
        toast.error(error,{position:'top-center',autoClose:3000})
        dispatch(removeErrors())
      }
    },[error])


    useEffect(()=>{
        if(success)
        {
            toast.success(message,{position:'top-center',autoClose:3000})
            dispatch(removeMessage())
        }
    },[success])




    const forgotPasswordSubmit=(e)=>{
        e.preventDefault()
        const myForm=new FormData()
        myForm.set('email',email)
        dispatch(forgotPassword(myForm))
        dispatch(removeMessage())
        setEmail("")

    }
    return (
        <>
        {
        loading?(<Loader/>):(
        <div>
            <PageTitle title="Forgot Password" />
            <Navbar />
            <div className="container update-container">
                <div className="form-content">
                    <form className="form" onSubmit={forgotPasswordSubmit}>
                        <h2>Forgot Password</h2>
                        <div className="input-group">
                            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} name='email' placeholder='Enter your registered email' />
                        </div>

                        <button className="authBtn">Send</button>
                    </form>
                </div>
            </div>
            <Footer />
        </div>)
        }
        </>
    )
}

export default ForgotPassword