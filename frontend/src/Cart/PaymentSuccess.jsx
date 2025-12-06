import React, { useEffect } from 'react'
import "../CartStyles/PaymentSuccess.css"
import { Link, useSearchParams } from 'react-router-dom'
import PageTitle from '../Components/PageTitle'
import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'
import Loader from '../Components/Loader'
import { useDispatch, useSelector } from 'react-redux'
import { toast } from 'react-toastify'
import { createOrder, removeError, removeSuccess } from '../features/order/orderSlice'
import { clearCart } from '../features/cart/cartSlice'

function PaymentSuccess() {
  const dispatch = useDispatch()
  const [searchParams] = useSearchParams()
  const reference = searchParams.get("reference")
  const { cartItems, shippingInfo } = useSelector(state => state.cart)
  const { loading, success, error } = useSelector(state => state.order)
  // console.log(cartItems,shippingInfo)
  const orderItem = JSON.parse(sessionStorage.getItem("orderItem"))

  useEffect(() => {
    const createOrderData = async () => {
      try {
        if(!orderItem) return;

        const orderData = {
          shippingInfo: {
            address: shippingInfo.address,
            city: shippingInfo.city,
            state: shippingInfo.state,
            country: shippingInfo.country,
            pinCode: shippingInfo.pinCode,
            phoneNo: shippingInfo.phoneNumber
          },
          orderedItems: cartItems.map((item) => ({
            name: item.name,
            price: item.price,
            quantity: item.quantity,
            image: item.image,
            product: item.product

          })),
          paymentInfo: {
            id: reference,
            status: "succeeded"
          },
          itemPrice: orderItem.subTotal,
          taxPrice: orderItem.tax,
          shippingPrice: orderItem.shippingCharges,
          totalPrice: orderItem.total

        }
        // console.log(orderData)
        dispatch(createOrder(orderData))
        sessionStorage.removeItem("orderItem")


      } catch (error) {
        console.log("Order creation error", error.messsage)
        toast.error(error.messsage || "Order creation error", { position: "top-center", autoClose: 3000 })
      }
    }
    createOrderData()
  }, [])


  useEffect(()=>{
       if(success)
       {
        toast.success("Order Placed",{position: "top-center", autoClose: 3000 })
        dispatch(clearCart())
        dispatch(removeSuccess())
       }
  },[success])


  useEffect(()=>{
       if(error)
       {
        toast.error(error,{position: "top-center", autoClose: 3000 })
        dispatch(removeError())
       }
  },[error])



  return (
    <div>
      {loading?(<Loader/>):(
        <>
      <PageTitle title="Payment Status" />
      <Navbar />
      <div className="payment-success-container">
        <div className="success-content">


          <div className="success-icon">
            <div className="checkmark">

            </div>
          </div>
          <h1>Order Confirmed</h1>
          <p>Your payment was successfull.Reference Id:<strong>{reference}</strong></p>
          <Link to="/orders/user" className='explore-btn'>View Orders</Link>
        </div>
      </div>
      <Footer />
      </>)
     }
    </div>
  )
}

export default PaymentSuccess