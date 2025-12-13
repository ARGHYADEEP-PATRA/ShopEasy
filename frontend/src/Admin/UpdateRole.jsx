import React, { useEffect, useState } from 'react'
import '../AdminStyles/UpdateRole.css'
import PageTitle from '../Components/PageTitle'
import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'
import { useNavigate, useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { getSingleUser, removeError, removeSuccess, updateUserRole } from '../features/admin/adminSlice'
import { toast } from 'react-toastify'

function UpdateRole() {
  const navigate = useNavigate()
  const { userId } = useParams()
  // console.log(userId)
  const { user, success, loading, error } = useSelector(state => state.admin)
  const dispatch = useDispatch()
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: ""
  })
  // console.log(user)

  const { name, email, role } = formData

  useEffect(() => {
    dispatch(getSingleUser({ id: userId }))
  }, [userId])

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || "",
        email: user.email || "",
        role: user.role || ""
      })
    }
  }, [user])


  useEffect(() => {
    if (error) {
      toast.error(error, { position: "top-center", autoClose: 3000 })
      dispatch(removeError())
    }
  }, [error])

  useEffect(() => {
    if (success) {
      toast.success("User role updated successfully", { position: "top-center", autoClose: 3000 })
      navigate("/admin/users")
      dispatch(removeSuccess())
    }
  }, [success])


  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    dispatch(updateUserRole({ userId, role }))
  }



  return (
    <div>
      <PageTitle title="Update User Role" />
      <Navbar />
      <div className="page-wrapper">
        <div className="update-user-role-container">
          <h1>Update User Role</h1>
          <form className="update-user-role-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input type="text" id='name' name='name' readOnly value={name} />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input type="email" id='email' name='email' readOnly value={email} />
            </div>

            <div className="form-group">
              <label htmlFor="role">Role</label>
              <select name="role" id="role" value={role} onChange={handleChange}>
                <option value="">Choose a value</option>
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>
            </div>
            <button className="btn btn-primary" disabled={loading}>{loading?"Updating...":"Update Role"}</button>
          </form>
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default UpdateRole