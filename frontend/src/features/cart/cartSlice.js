import { createSlice } from "@reduxjs/toolkit";
import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

//Add items to cart
export const addItemsToCart=createAsyncThunk('cart/addItemsToCart',async({id,quantity},{rejectWithValue})=>{
        try{

            const {data}=await axios.get(`/api/v1/product/${id}`)

            // console.log("add items cart data",data,data?.product?._id)

            return {
                product:data?.product?._id,
                name:data?.product?.name,
                price:data?.product?.price,
                image:data?.product?.images[0].url,
                stock:data?.product?.stock,
                quantity,

            }

        }catch(error)
        {
            return rejectWithValue(error?.response?.data || "An error occured")
        }
})



const cartSlice=createSlice({
    name:'cart',

    initialState:{
        cartItems:JSON.parse(localStorage.getItem('cartItems'))||[],
        loading:false,
        error:null,
        success:false,
        message:null,
        removingId:null,
        shippingInfo:JSON.parse(localStorage.getItem("shippingInfo"))||{}
    },

    reducers:{
        removeError:(state)=>{
            state.error=null
        },
        removeMessage:(state)=>{
            state.message=null
        },
        removeSuccess:(state)=>{
            state.success=false
        },
        removeItemFromCart:(state,action)=>{
            state.removingId=action.payload
            state.cartItems=state.cartItems.filter(item=>item.product!=action.payload)
            localStorage.setItem('cartItems',JSON.stringify(state.cartItems))
            state.removingId=null
        },
        saveShippingInfo:(state,action)=>{
           state.shippingInfo=action.payload
           localStorage.setItem("shippingInfo",JSON.stringify(state.shippingInfo))
        },
        clearCart:(state)=>{
            state.cartItems=[]
            localStorage.removeItem('cartItems')
            localStorage.removeItem('shippingInfo')
        }
    },
    extraReducers:(builder)=>{
        //Add items to cart
        builder.addCase(addItemsToCart.pending,(state)=>{
              state.loading=true
              state.error=null
        })
        .addCase(addItemsToCart.fulfilled,(state,action)=>{

            const item=action.payload
            // console.log("addCase",item)

            const existingItem=state.cartItems.find(i=>i.product==item.product)

            if(existingItem)
            {
               existingItem.quantity=item.quantity
               state.message=`updated ${item.name} quantity in cart`
            }else{
                state.cartItems.push(item)
                state.message=`${item.name} is added to cart successfully`
            }
            state.loading=false
            state.error=null
            state.success=true
            localStorage.setItem('cartItems',JSON.stringify(state.cartItems))


        })
        .addCase(addItemsToCart.rejected,(state,action)=>{
            state.loading=false
            state.error=action?.payload?.message || "An error occured "
            // console.log(action.error)
        })

    }
})






export const {removeError,removeMessage,removeSuccess,removeItemFromCart,saveShippingInfo,clearCart}=cartSlice.actions
export default cartSlice.reducer