import React, { useEffect, useState } from 'react'
import '../UserStyles/Form.css'
import PageTitle from '../Components/PageTitle'
import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'
import { useNavigate, useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { removeErrors, removeSuccess, resetPassword } from '../features/user/userSlice'
import { toast } from 'react-toastify'



function ResetPassword() {
    const [password, setPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")
    const dispatch = useDispatch()

    const { error, success, loading } = useSelector(state => state.user)

    //    console.log(useParams())
    const { token } = useParams()
    const navigate=useNavigate()


    const resetPasswordSubmit = (e) => {
        e.preventDefault()
        const userData = {
            password,
            confirmPassword
        }
        dispatch(resetPassword({ token, userData }))

    }

    useEffect(() => {
        if (error) {
            toast.error(error, { position: 'top-center', autoClose: 3000 })
            dispatch(removeErrors())
        }
    }, [error])


    useEffect(() => {
        if (success) {
            toast.success("Password reset successfull", { position: 'top-center', autoClose: 3000 })
            dispatch(removeSuccess())
            navigate('/login')

        }
    }, [dispatch, success])


    return (
        <div>
            <div>
                <PageTitle title="Reset Password" />
                <Navbar />
                <div className="container update-container">
                    <div className="form-content">
                        <form className="form" onSubmit={resetPasswordSubmit}>
                            <h2>Reset Password</h2>
                            <div className="input-group">
                                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} name='password' placeholder='Enter new Password' />
                            </div>
                            <div className="input-group">
                                <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} name='confirmPassword' placeholder='Enter your confirm Password' />
                            </div>

                            <button className="authBtn">Reset</button>
                        </form>
                    </div>
                </div>
                <Footer />
            </div>
        </div>
    )
}

export default ResetPassword