import React, { useEffect, useState } from 'react'
import '../UserStyles/Form.css'
import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'
import { toast } from 'react-toastify'
import { useDispatch, useSelector } from 'react-redux'
import { removeSuccess, updateProfile } from '../features/user/userSlice'
import Loader from '../Components/Loader'
import { useNavigate } from 'react-router-dom'
import { removeErrors } from '../features/products/productSlice'

function UpdateProfile() {
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [avatar, setAvatar] = useState("")
    const [avatarPreview, setAvatarPreview] = useState("/images/Profile.jpg")


    const { user, error, success, loading } = useSelector(state => state.user)
    const dispatch = useDispatch()
    const navigate=useNavigate()


    const profileImageUpdate = (e) => {

        const reader = new FileReader();

        reader.onload = () => {
            if (reader.readyState === 2) {
                setAvatarPreview(reader.result)
                setAvatar(reader.result)
            }
        }
        reader.onerror = (error) => {
            toast.error("Error Reading file ", { position: 'top-center', autoClose: 3000 })
        }

        reader.readAsDataURL(e.target.files[0]);

    }


    const updateSubmit = (e) => {
        e.preventDefault()
        const myForm = new FormData()
        myForm.set('name', name)
        myForm.set('email', email)
        myForm.set('avatar', avatar)

        dispatch(updateProfile(myForm))
    }


    useEffect(() => {
        if (error) {
            toast.error(error, { position: 'top-center', autoClose: 3000 })
            dispatch(removeErrors())

        }
    }, [dispatch, error])

    useEffect(() => {
        if (success) {
            toast.success("Profile Update successfull", { position: 'top-center', autoClose: 3000 })
            dispatch(removeSuccess())
            navigate('/profile')

        }
    }, [dispatch, success])

    useEffect(()=>{
       if(user)
       {
        setName(user.name)
        setEmail(user.email)
        setAvatarPreview(user.avatar.url)
       }
    },[user])



    return (
        <>
            {loading ? (<Loader />) : (
                <div>

                    <Navbar />
                    <div className="container update-container">
                        <div className="form-content">
                            <form className="form" onSubmit={updateSubmit}>
                                <h2>Update Profile</h2>
                                <div className="input-group avatar-group">
                                    <input type="file" className="file-input" accept='image/' onChange={profileImageUpdate} name='avatar' />
                                    <img src={avatarPreview} alt="User Profile" className="avatar" />
                                </div>
                                <div className="input-group">
                                    <input type="text" value={name} onChange={(e) => setName(e.target.value)} name='name' />
                                </div>
                                <div className="input-group">
                                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} name='email' />
                                </div>
                                <button className="authBtn">Update</button>
                            </form>
                        </div>
                    </div>
                    <Footer />
                </div>)
            }
        </>
    )
}

export default UpdateProfile