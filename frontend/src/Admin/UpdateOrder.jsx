import React, { useEffect, useState } from 'react'
import '../AdminStyles/UpdateOrder.css'
import PageTitle from '../Components/PageTitle'
import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'
import { useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { getOrderDetails } from '../features/order/orderSlice'
import Loader from '../Components/Loader'
import { toast } from 'react-toastify'
import { removeSuccess, updateOrderStatus } from '../features/admin/adminSlice'

function UpdateOrder() {
    const dispatch=useDispatch()
    const {orderId}=useParams()
    
    const {order,loading:orderLoading}=useSelector(state=>state.order)
    const {success,error,loading:adminLoading}=useSelector(state=>state.admin)
    
    const loading=orderLoading || adminLoading
    
    useEffect(()=>{
        if(orderId)
            {
                dispatch(getOrderDetails(orderId))
                
            }
        },[orderId])
        
        const {
            shippingInfo={},
            orderedItems=[],
            paymentInfo={},
            orderStatus,
            totalPrice
        }=order
        const [status,setStatus]=useState(orderStatus||"")

    const paymentStatus=paymentInfo.status=='succeeded'?'Paid':'Not Paid'
    const finalOrderStatus=paymentStatus=='Not Paid'?'Cancelled':orderStatus

    const handleStatusUpdate=()=>{
        if(!status)
        {
            toast.error("Please select a status",{position:"top-center",autoClose:3000})
            return
        }
        dispatch(updateOrderStatus({orderId,status}))
    }

    useEffect(()=>{
        if(error){
            toast.error(error,{position:"top-center",autoClose:3000})
        }
        if(success)
        {
            toast.success("Order Status Updated ",{position:"top-center",autoClose:3000})
            dispatch(removeSuccess())
            dispatch(getOrderDetails(orderId))
        }
    },[error,success,orderId])




  return (
    <>
    {loading?(<Loader/>):(<div>
        <PageTitle title="Update Order"/>
        <Navbar/>
        <div className="order-container">
            <h1 className="order-title">Update Order</h1>
            <div className="order-details">
                <h2>Order Information</h2>
                <p><strong>Order ID:</strong>{orderId}</p>
                <p><strong>Shipping Address:</strong>{shippingInfo.address},{shippingInfo.city},{shippingInfo.state},{shippingInfo.country},{shippingInfo.state}</p>
                <p><strong>Phone:</strong>{shippingInfo.phoneNo}</p>
                <p><strong>Order Status:</strong>{orderStatus}</p>
                <p><strong>Payment Status:</strong>{paymentStatus}</p>
                <p><strong>Total Price:</strong>{totalPrice}/-</p>
            </div>
            <div className="order-items">
                <h2>Order Items</h2>
                <table className="order-table">
                    <thead>
                        <tr>
                            <th>Image</th>
                            <th>Name</th>
                            <th>Quantity</th>
                            <th>Price</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orderedItems.map((item)=>(
                        <tr key={item._id}>
                            <td><img src={item.image} alt={item.name} className='order-item-image' /></td>
                            <td>{item.name}</td>
                            <td>{item.quantity}</td>
                            <td>{item.price}/-</td>
                        </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <div className="order-status">
                <h2>Update Status</h2>
                <select name="" id="" className="status-select" value={status} onChange={(e)=>setStatus(e.target.value)} >
                    <option value="">Select a Status</option>
                    <option value="shipped">Shipped</option>
                    <option value="on the way">On the Way</option>
                    <option value="Delivered">Delivered</option>
                </select>
                <button className="update-button" disabled={loading||!status||orderStatus=='Delivered'} onClick={handleStatusUpdate}>Update Status</button>
            </div>
        </div>

        <Footer/>
        
    </div>)}
    </>
  )
}

export default UpdateOrder