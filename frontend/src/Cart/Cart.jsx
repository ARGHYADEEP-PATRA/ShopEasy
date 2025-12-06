import React from 'react'
import '../CartStyles/Cart.css'
import PageTitle from '../Components/PageTitle'
import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'
import CartItem from './CartItem'
import { useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'

function Cart() {

    const {cartItems}=useSelector(state=>state.cart)
    // console.log(cartItems)
    const navigate=useNavigate()

    const subTotal=cartItems.reduce((acc,item)=>acc+(item.price*item.quantity),0)
    const tax=subTotal*0.18
    const shippingCharges=subTotal>1000?0:50
    const total=(subTotal+tax+shippingCharges).toFixed(2)

    const checkoutHandler=()=>{
        navigate('/login?redirect=/shipping')
    }
    return (
        <>
        <PageTitle title="Your Cart" />
         <Navbar />
        {cartItems.length==0?(<>
         <div className="empty-cart-container">
            <p className="empty-cart-message">Your cart is empty</p>
            <Link to="/products" className="viewProducts">View Products</Link>
         </div>
        
        </>):(
        <div>
            
           
            <div className="cart-page">
                <div className="cart-items">
                    <div className="cart-items-heading">Your Cart</div>
                    <div className="cart-table-header">
                        <div className="header-product">Product</div>
                        <div className="header-quantity">Quantity</div>
                        <div className="header-total item-total-heading">Item Total</div>
                        <div className="header-action item-total-heading">Actions</div>
                    </div>
                   
                    {cartItems &&  cartItems.map((item)=><CartItem item={item} key={item?.product}/>)}
                    



                </div>

                {/* Price Summery */}
                <div className="price-summary">
                    <h3 className="price-summary-heading">Price Summary</h3>
                    <div className="summary-item">
                        <p className="summary-label">Subtotal</p>
                        <p className="summary-value">{subTotal}/-</p>
                    </div>
                    <div className="summary-item">
                        <p className="summary-label">Tax(18%)</p>
                        <p className="summary-value">{tax}/-</p>
                    </div>
                    <div className="summary-item">
                        <p className="summary-label">Shipping</p>
                        <p className="summary-value">{shippingCharges}/-</p>
                    </div>
                    <div className="summary-total">
                        <div className="total-table">Total:</div>
                        <div className="total-value">{total}/-</div>
                    </div>
                    <button className="checkout-btn" onClick={checkoutHandler}>Proceed to checkout</button>
                </div>
            </div>


            
        </div>)

         }
         <Footer />

        </>
    )
}

export default Cart