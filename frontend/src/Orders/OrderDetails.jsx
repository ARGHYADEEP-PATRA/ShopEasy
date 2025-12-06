import React, { useEffect } from 'react'
import '../OrderStyles/OrderDetails.css'
import PageTitle from '../Components/PageTitle'
import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'
import { useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { getOrderDetails, removeError } from '../features/order/orderSlice'
import { toast } from 'react-toastify'
import Loader from '../Components/Loader'

function OrderDetails() {
    const dispatch=useDispatch()
    const {id}=useParams()
    const {order,loading,error}=useSelector(state=>state.order)
    // console.log(order)

    const{
        shippingInfo={},
        orderedItems=[],
        paymentInfo={},
        orderStatus,
        itemPrice,
        taxPrice,
        totalPrice,
        shippingPrice,
        paidAt
    }=order

    const paymentStatus=paymentInfo.status=='succeeded'?'Paid':'Not-Paid'
    const paymentStatusClass=`pay-tag ${paymentStatus=='Paid'?'paid':'not-paid'}`
    const finalOrderStatus=paymentStatus=='Not-Paid'?'Cancelled':orderStatus
    const orderStatusClass=finalOrderStatus=='Delivered'?'status-tag delivered':`status-tag ${finalOrderStatus.toLowerCase()}`


    

    useEffect(()=>{
         dispatch(getOrderDetails(id))
         if(error)
         {
            toast.error(error,{})
            dispatch(removeError())
         }
    },[error,id])



  return (
    <div>
        <PageTitle title={id}/>
        <Navbar/>
        {loading?(<Loader/>):(
        <div className="order-box">
            {/* OrderItems Table */}
            <div className="table-block">
                <h2 className="table-title">Order Items</h2>
                <table className="table-main">
                    <thead>
                        <tr>
                            <th className="head-cell">Image</th>
                            <th className="head-cell">Name</th>
                            <th className="head-cell">Quantity</th>
                            <th className="head-cell">Price</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orderedItems.map((item)=>(
                        <tr key={item._id}>
                            <td className="table-row"><img src={item.image} alt={item.name} className="item-img" /></td>
                            <td className="table-row">{item.name}</td>
                            <td className="table-row">{item.quantity}</td>
                            <td className="table-row">{item.price}</td>
                        </tr>

                        ))}
                    </tbody>
                </table>
            </div>
            {/* Shipping info table */}
            <div className="table-block">
                <h2 className="table-title">Shipping Info</h2>
                <table className="table-main">
                    <tbody>
                        <tr className="table-row">
                            <th className="table-cell">Address</th>
                            <td className="table-cell">{shippingInfo.address},{shippingInfo.city},{shippingInfo.state},{shippingInfo.country},{shippingInfo.state}</td>
                        </tr>
                        <tr className="table-row">
                            <th className="table-cell">Phone</th>
                            <td className="table-cell">{shippingInfo.phoneNo}</td>
                        </tr>
                    </tbody>
                </table>
            </div>
            {/* Order summary */}
            <div className="table-block">
                <h2 className="table-title">Order Summary</h2>
                <table className="table-main">
                    <tbody>
                        <tr className="table-row">
                            <th className="table-cell">Order Status</th>
                            <td className="table-cell"><span className={orderStatusClass}>{finalOrderStatus}</span></td>
                        </tr>
                        <tr className="table-row">
                            <th className="table-cell">Payment</th>
                            <td className="table-cell"><span className={paymentStatusClass}>{paymentStatus}</span></td>
                        </tr>
                        {
                            paidAt&&

                        <tr className="table-row">
                            <th className="table-cell">Paid At</th>
                            <td className="table-cell">{new Date(paidAt).toLocaleString("en-IN")}</td>
                        </tr>
                        }
                        <tr className="table-row">
                            <th className="table-cell">Items Price</th>
                            <td className="table-cell">{itemPrice}/-</td>
                        </tr>
                        <tr className="table-row">
                            <th className="table-cell">Tax Price</th>
                            <td className="table-cell">{taxPrice}/-</td>
                        </tr>
                        <tr className="table-row">
                            <th className="table-cell">Shipping Price</th>
                            <td className="table-cell">{shippingPrice}/-</td>
                        </tr>
                        <tr className="table-row">
                            <th className="table-cell">Total Price</th>
                            <td className="table-cell">{totalPrice}/-</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>)
    }


        <Footer/>
    </div>
  )
}

export default OrderDetails