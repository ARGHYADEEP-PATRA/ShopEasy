import React, { useEffect, useState } from 'react'
import '../UserStyles/Form.css'
import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'
import { useDispatch, useSelector } from 'react-redux'
import { removeSuccess, updatePassword } from '../features/user/userSlice'
import Loader from '../Components/Loader'
import { toast } from 'react-toastify'
import { removeErrors } from '../features/products/productSlice'
import { useNavigate } from 'react-router-dom'

function UpdatePassword() {
    const [oldPassword, setOldPassword] = useState("")
    const [newPassword, setNewPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")
    const dispatch = useDispatch()
    const navigate=useNavigate()

    const { loading, success, error } = useSelector(state => state.user)



    const updatePasswordSubmit = (e) => {
        e.preventDefault()
        const formData = new FormData()
        formData.set("oldPassword", oldPassword)
        formData.set("newPassword", newPassword)
        formData.set("confirmPassword", confirmPassword)

        dispatch(updatePassword(formData))
    }



    useEffect(() => {
        if (error) {
            toast.error(error, { position: 'top-center', autoClose: 3000 })
            dispatch(removeErrors())

        }
    }, [dispatch, error])

    useEffect(() => {
        if (success) {
            toast.success("Password Update successfull", { position: 'top-center', autoClose: 3000 })
            dispatch(removeSuccess())
            navigate('/profile')

        }
    }, [dispatch, success])



    return (
        <>
            {
                loading ? (<Loader />) :
                    (<div>
                        <Navbar />
                        <div className="container update-container">
                            <div className="form-content">
                                <form className="form" onSubmit={updatePasswordSubmit}>
                                    <h2>Update Password</h2>
                                    <div className="input-group">
                                        <input type="password" value={oldPassword} onChange={(e) => setOldPassword(e.target.value)} name='oldPassword' placeholder='oldPassword' />
                                    </div>
                                    <div className="input-group">
                                        <input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} name='newPassword' placeholder='newPassword' />
                                    </div>
                                    <div className="input-group">
                                        <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} name='confirmPassword' placeholder='confirmPassword' />
                                    </div>

                                    <button className="authBtn">Update</button>
                                </form>
                            </div>
                        </div>
                        <Footer />
                    </div>
                    )
            }
        </>)
}

export default UpdatePassword