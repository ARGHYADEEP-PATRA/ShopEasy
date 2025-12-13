import React, { useEffect } from 'react'
import Navbar from '../Components/Navbar'
import PageTitle from '../Components/PageTitle'
import Footer from '../Components/Footer'
import '../AdminStyles/OrdersList.css'
import "../OrderStyles/MyOrders.css"
import { Link } from 'react-router-dom'
import { Delete, Edit } from '@mui/icons-material'
import { useDispatch, useSelector } from 'react-redux'
import { clearMessage, deleteOrder, fetchAllOrders, removeError, removeSuccess } from '../features/admin/adminSlice'
import Loader from '../Components/Loader'
import { toast } from 'react-toastify'

function OrdersList() {
    const { orders, loading, error, success, message } = useSelector(state => state.admin)
    const dispatch = useDispatch()
    useEffect(() => {
        dispatch(fetchAllOrders())
    }, [])

    useEffect(() => {
        if (error) {
            toast.error(error, { position: "top-center", autoClose: 3000 })
            removeError()
        }
    }, [error])

    const handleDelete = (id) => {
        const confirm = window.confirm("Are you sure you want to delete the this order?")
        if (confirm) {
            dispatch(deleteOrder(id))
        }

    }

    useEffect(() => {
        if (success) {
            toast.success(message, { position: "top-center", autoClose: 3000 })
            dispatch(removeSuccess())
            dispatch(clearMessage())
            dispatch(fetchAllOrders())
        }
    }, [success])



    if (orders.length === 0) {
        return (
            <div>
                <Navbar/>
                <div className="no-orders">
                    <p className="no-order-message">No order found</p>
                </div>
                <Footer/>
            </div>
        )
    }

    return (
        <>
            {loading ? (<Loader />) : (<div>
                <Navbar />
                <PageTitle title="All Orders" />
                <div className="ordersList-container">
                    <h1 className="ordersList-title">All Orders</h1>
                    <div className="ordersList-table-container">
                        <table className="ordersList-table">
                            <thead>
                                <tr>
                                    <th>Sl No</th>
                                    <th>Order Id</th>
                                    <th>Status</th>
                                    <th>Total Price</th>
                                    <th>Number of Items</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>

                                {
                                    orders.map((order, index) => (
                                        <tr key={order._id}>
                                            <td>{index + 1}</td>
                                            <td>{order._id}</td>
                                            <td className={`order-status ${order.orderStatus.toLowerCase()}`}>{order.orderStatus}</td>
                                            <td>{order.totalPrice}/-</td>
                                            <td>{order.orderedItems.length}</td>
                                            <td>
                                                <Link to={`/admin/order/${order._id}`} className='action-icon edit-icon'><Edit /></Link>
                                                <button className="action-btn delete-icon" onClick={() => handleDelete(order._id)}><Delete /></button>
                                            </td>
                                        </tr>
                                    ))
                                }
                            </tbody>
                        </table>
                    </div>
                </div>
                <Footer />
            </div>)}
        </>
    )
}

export default OrdersList