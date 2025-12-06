import React from 'react'
import '../UserStyles/UserDashboard.css'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { logout } from '../features/user/userSlice'
import { toast } from 'react-toastify'
import { useState } from 'react'

function UserDashboard({user}) {
    const dispatch=useDispatch()
    const navigate=useNavigate()
    const {cartItems}=useSelector(state=>state.cart)
    const options=[
        {name:"Orders",funcName:orders},
        {name:"Account",funcName:profile},
        {name:`Cart(${cartItems.length})`,funcName:myCart,isCart:true},
        {name:"Logout",funcName:logoutUser},
    ]
    const [menuVisible,setMenuVisible]=useState(false)

    function toggleMenu()
    {
        setMenuVisible(!menuVisible)
    }

    if(user.role==='admin')
    {
        options.unshift({
            name:"Admin Dashboard",funcName:dashboard
        })
    }

    function myCart(){
        navigate('/cart')
    }

    function dashboard()
    {
        navigate('/admin/dashboard')
    }

    function orders()
    {
        navigate("orders/user")
    }
    function profile()
    {
        navigate("/profile")
    }
    function logoutUser()
    {
        // console.log("logout")
        dispatch(logout())
        .unwrap()
        .then(()=>{
            toast.success("Logout Successfull ",{position:'top-center',autoClose:3000})
        })
        .catch((error)=>{
              toast.error(error?.message||"Logout failed",{position:'top-center',autoClose:3000})
        })

    }

  return (
    <>
    <div className={`overlay ${menuVisible&&'show'}`}></div>
    <div className="dashboard-container">
        <div className="profile-header" onClick={toggleMenu}>
            <img src={user?.avatar?.url?user?.avatar?.url:"./images/profile.jpg"} alt="Profile Picture" className='profile-avatar' />
            <span className="profile-name">{user.name?user.name:"User"}</span>
            {menuVisible&&<div className="menu-options">
                {
                    options.map((item,index)=>(
                        
                        <button className={`menu-option-btn ${item.isCart?(cartItems.length>0?"cart-not-empty":""):""}`} onClick={item.funcName} key={index}>{item.name}</button>
                    ))
                }
            </div>}
        </div>
    </div>

        
    </>
  )
}

export default UserDashboard