import React, { useEffect } from 'react'
import '../AdminStyles/UsersList.css'
import PageTitle from '../Components/PageTitle'
import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'
import { Delete, Edit } from '@mui/icons-material'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { deleteUser, fetchUsers, removeError, removeSuccess } from '../features/admin/adminSlice'
import Loader from '../Components/Loader'
import { toast } from 'react-toastify'

function UsersList() {
    const dispatch = useDispatch()
    const { users, loading, error,deleting } = useSelector(state => state.admin)

    useEffect(() => {
        dispatch(fetchUsers())
    }, [])
    useEffect(() => {
        if (error) {
            toast.error(error, { position: "top-center", autoClose: 3000 })
            dispatch(removeError())
        }
    }, [error])


    const handleDelete = (userId) => {
        const confirm = window.confirm('Are you sure to delelte the user?')
        if (confirm) {
            dispatch(deleteUser({ userId })).then((action) => {
                if (action.type == 'admin/deleteUser/fulfilled') {
                    // console.log("successed")
                    toast.success("User Deleted successfully", { position: "top-center", autoClose: 3000 })
                    dispatch(removeSuccess())
                }
            })
        }
    }
    return (
        <>
            {loading ? (<Loader />) :
                (<div>
                    <PageTitle title="All Users" />
                    <Navbar />
                    <div className="usersList-container">
                        <h1 className="usersList-title">All Users</h1>
                        <div className="usersList-table-container">
                            <table className="usersList-table">
                                <thead>
                                    <tr>
                                        <th>Sl No</th>
                                        <th>Name</th>
                                        <th>Email</th>
                                        <th>Role</th>
                                        <th>CreatedAt</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {
                                        users.map((user, index) => (
                                            <tr key={user._id}>
                                                <td>{index + 1}</td>
                                                <td>{user.name}</td>
                                                <td>{user.email}</td>
                                                <td>{user.role}</td>
                                                <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                                                <td>
                                                    <Link to={`/admin/user/${user._id}`} className="action-icon edit-icon"><Edit /></Link>
                                                    <button className='action-icon delete-icon' onClick={() => handleDelete(user._id)} disabled={deleting[user._id]}>{deleting[user._id]?<Loader/>:<Delete/>}</button>
                                                </td>
                                            </tr>

                                        ))
                                    }
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <Footer />
                </div>)
            }
        </>
    )
}

export default UsersList