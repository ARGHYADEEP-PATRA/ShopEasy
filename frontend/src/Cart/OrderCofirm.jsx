import React from 'react'
import '../CartStyles/OrderConfirm.css'
import PageTitle from '../Components/PageTitle'
import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'
import { useSelector } from 'react-redux'
import CheckoutPath from './CheckoutPath'
import { useNavigate } from 'react-router-dom'

function OrderCofirm() {
    const {shippingInfo,cartItems}=useSelector(state=>state.cart)
    const navigate=useNavigate()
    const {user}=useSelector(state=>state.user)
    // console.log(shippingInfo,cartItems,user)
    const subTotal=cartItems.reduce((acc,item)=>acc+(item.price*item.quantity),0)
    const tax=(subTotal*0.18)
    const shippingCharges=subTotal>1000?0:50
    const total=(subTotal+tax+shippingCharges).toFixed(2)

    const proceedToPayment=()=>{
        const data={
            subTotal,
            tax,
            shippingCharges,
            total
        }
        sessionStorage.setItem("orderItem",JSON.stringify(data))
        navigate("/process/payment")
    }

  return (
    <div>
        <PageTitle title="Order Confirm"/>
        <Navbar/>
        <CheckoutPath activePath={1}/>
        <div className="confirm-container">
            <h1 className="confirm-header">Order Confrimation</h1>
            <div className="confirm-table-container">
                <table className="confirm-table">
                    <caption>Shipping Details</caption>
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Phone</th>
                            <th>Address</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>{user.name}</td>
                            <td>{shippingInfo.phoneNumber}</td>
                            <td>{shippingInfo.address},{shippingInfo.city},{shippingInfo.state},{shippingInfo.country}-{shippingInfo.pinCode}</td>
                        </tr>
                    </tbody>
                </table>
                <table className="confirm-table cart-table">
                    <caption>Cart Items</caption>
                    <thead>
                        <tr>
                            <th>Image</th>
                            <th>Product Name</th>
                            <th>Price</th>
                            <th>Quantity</th>
                            <th>Total Price</th>
                        </tr>
                    </thead>
                    <tbody>
                        {cartItems.map((item)=>(

                        <tr>
                            <td><img className='order-product-image' src={item.image} alt={item.name}/></td>
                            <td>{item.name}</td>
                            <td>{item.price}</td>
                            <td>{item.quantity}</td>
                            <td>{item.price*item.quantity}</td>
                        </tr>
                        ))}
                    </tbody>
                </table>

                <table className="confirm-table">
                    <caption>Order Summary</caption>
                    <thead>
                        <tr>
                            <th>Subtotal</th>
                            <th>Shipping Charges</th>
                            <th>GST</th>
                            <th>Total</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>{subTotal}</td>
                            <td>{shippingCharges}</td>
                            <td>{tax}</td>
                            <td>{total}</td>
                            
                        </tr>
                    </tbody>
                </table>
                <button className="proceed-button" onClick={proceedToPayment}>Proceed to Payment</button>
            </div>
        </div>
          

        <Footer/>
    </div>
  )
}

export default OrderCofirm