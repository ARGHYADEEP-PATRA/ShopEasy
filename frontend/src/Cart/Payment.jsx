import React from 'react'
import '../CartStyles/Payment.css'
import PageTitle from '../Components/PageTitle'
import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'
import CheckoutPath from './CheckoutPath'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { useSelector } from 'react-redux'
import { toast } from 'react-toastify'


function Payment() {
    const orderItem=JSON.parse(sessionStorage.getItem("orderItem"))
    const navigate=useNavigate()

    const {user}=useSelector(state=>state.user)
    const {shippingInfo}=useSelector(state=>state.cart)

    const completePayment=async(amount)=>{
      try{
        // console.log(amount);
        const {data:keyData}=await axios.get("/api/v1/getKey")
        // console.log(data)
        const {key}=keyData
        // console.log(key)
        const {data:orderData}=await axios.post('/api/v1/payment/process',{amount})
        // console.log(orderData)
        const {order}=orderData;
        // console.log(order)


        const options = {
        key, 
        amount, 
        currency: 'INR',
        name: 'Easy Shopping',
        description: 'Test Transaction',
        order_id: order.id,
        handler:async function(response)
        {
         const {data}= await axios.post("/api/v1/paymentVerification",response)
         if(data.success)
         {
             navigate(`/paymentSuccess?reference=${data.reference}`)
         }else{
          alert("payment Verification Failed")
         }
        },
        prefill: {
          name: user.name,
          email: user.email,
          contact: shippingInfo.phoneNumber
        },
        theme: {
          color: '#3399cc'
        },
      };

      // console.log("running")

      const rzp = new Razorpay(options);
       rzp.open();
    }catch(error)
    {
      toast.error(error.message,{position:"top-center",autoClose:3000})
    }

        
    }
  return (
    <div>
        <PageTitle title="Payment Processing"/>
        <Navbar/>
        <CheckoutPath activePath={2}/>
         <div className="payment-container">
            <Link to="/order/confirm" className='payment-go-back'>Go Back</Link>
            <button className="payment-btn" onClick={()=>completePayment(orderItem.total)}>Pay({orderItem.total})/-</button>
         </div>

        <Footer/>
    </div>
  )
}

export default Payment