import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { toast } from 'react-toastify'
import { addItemsToCart, removeError, removeItemFromCart, removeMessage, removeSuccess } from '../features/cart/cartSlice'

function CartItem({item}) {
    // console.log(item)
    const [quantity,setQuantity]=useState(item.quantity)
    const dispatch=useDispatch()

    const {success,loading,error,message,cartItems}=useSelector(state=>state.cart)

    const increaseQuantity=()=>{
         if(item.stock<=quantity)
         {
            toast.error("Can not exceed avalable stock",{position:'top-center',autoClose:3000})
            dispatch(removeError())
            return
         }
         setQuantity(prev=>prev+1)
    }


    const decreaseQuantity=()=>{
        if(quantity<=1)
        {
            toast.error("Quantity can not less than 1",{position:'top-center',autoClose:3000})
            dispatch(removeError())
            return
        }
        setQuantity(prev=>prev-1)
    }

    const handleUpdate=()=>{
        if(loading) return
        if(quantity!==item.quantity)
        {
            dispatch(addItemsToCart({id:item.product,quantity}))
        }

    }

    useEffect(()=>{
      if(error)
      {
        toast.error(error,{position:'top-center',autoClose:3000})
        dispatch(removeError())
      }
    },[error])

    useEffect(()=>{
         if(success)
         {
            toast.success(message,{position:'top-center',autoClose:3000,toastId:"cart-update"})
            dispatch(removeSuccess())
            dispatch(removeMessage())
         }
    },[success,message])

    const handleRemove=()=>{
        if(loading) return
        dispatch(removeItemFromCart(item.product))
        toast.success("Item removed from the cart successfully ",{position:'top-center',autoClose:3000})
    }

    return (
        <div>
            <div className="cart-item">
                <div className="item-info">
                    <img src={item.image} alt={item.name} className='item-image' />
                    <div className="item-details">
                        <h3 className="item-name">{item.name}</h3>
                        <p className="item-price"><strong>Price:</strong>{item.price.toFixed(2)}/-</p>
                        <p className="item-quantity"><strong>Quantity:</strong>{item.quantity}</p>
                    </div>



                </div>

                <div className="quantity-controls">
                    <button className="quantity-button decrease-btn" onClick={decreaseQuantity} disabled={loading}>-</button>
                    <input type="number" value={quantity} className='quantity-input ' readOnly min={1} />
                    <button className="quantity-button increase-btn" onClick={increaseQuantity} disabled={loading}>+</button>


                </div>


                <div className="item-total">
                    <span className="item-total-price">{(item.price*item.quantity).toFixed(2)}/-</span>
                </div>


                <div className="item-actions">
                    <button className="update-item-btn" onClick={handleUpdate} disabled={loading||quantity===item.quantity}>{loading?"Updating":"Update"}</button>
                    <button className="remove-item-btn" onClick={handleRemove}>remove</button>
                </div>
            </div>
        </div>
    )
}

export default CartItem