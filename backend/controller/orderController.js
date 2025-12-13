import Order from "../models/orderModels.js"
import Product from "../models/productModel.js"
import User from "../models/userModel.js"
import HandleError from "../utils/handleError.js";
import handleAsyncError from '../middleware/handleAsyncError.js';

 

//Create New Order

export const createNewOrder=handleAsyncError(async(req,res,next)=>{
    const {shippingInfo,orderedItems,paymentInfo,itemPrice,taxPrice,shippingPrice,totalPrice}=req.body

    const order=await Order.create({
         shippingInfo,
         orderedItems,
         paymentInfo,
         itemPrice,
         taxPrice,
         shippingPrice,
         totalPrice,
         paidAt:Date.now(),
         user:req.user.id,


    })


    res.status(201).json({
        success:true,
        order
    })
})

//Getting Single Order
export const getSingleOrder=handleAsyncError(async(req,res,next)=>{
    const order=await Order.findById(req.params.id).populate("user","name email")
    if(!order)
    {
        return next(new HandleError("No Order Found",404))
    }
    res.status(200).json({
        success:true,
        order
    })
})

//Get all my orders
export const allMyOrders=handleAsyncError(async(req,res,next)=>{
    const orders=await Order.find({user:req.user.id})

    if(!orders)
    {
          return next(new HandleError("No Order found",404))
    }

    res.status(200).json({
        success:true,
        orders
    })
})


//Get all the orders(admin)
export const getAllOrders=handleAsyncError(async(req,res,next)=>{
    const orders=await Order.find()
    if(!orders)
    {
        next(new HandleError("Orders not found ",404))
    }
    let totalAmount=0
    orders.forEach((order)=>{
        totalAmount+=order.totalPrice
    })

    

    res.status(200).json({
        success:true,
        orders,
        totalAmount

    })
})

//Update Order status
export const updateOrderStatus=handleAsyncError(async(req,res,next)=>{
    const order=await Order.findById(req.params.id)
    // console.log("order dasfsdfasdf",order)
    if(!order)
    {
        return next(new HandleError("No Order found",404))
    }
    if(order.orderStatus==="Delivered")
    {
        return next(new HandleError("This order is already been delevered",400))
    }
    // console.log(order)

    

    order.orderStatus=req.body.status
    if(order.orderStatus==="Delivered")
    {
        order.deliveredAt=Date.now()
        
        await Promise.all(order.orderedItems.map((item)=>{
                // console.log(item.product._id,typeof item.product)
                return updateQuantity(item.product,item.quantity)
            }))
    }

    await order.save({validateBeforeSave:false})

    res.status(200).json({
        success:true,
        order
    })
})

async function updateQuantity(id,quantity) {
    // const stringId = id.toHexString();   // clean string
    
    // console.log(stringId); 
    const product=await Product.findById(id)
    // console.log(product)
    if(!product)
    {
        throw new Error ("Product not found")
    }
    if(product.stock==0||quantity>product.stock)
    {
       throw new Error("Product can not be delivered because the product is already out of stock or the quantity of product is getter than number of product in stock  ")
    }
    product.stock-=quantity
    await product.save({validateBeforeSave:false})
}



//Delete order
export const deleteOrder=handleAsyncError(async(req,res,next)=>{
    const order=await Order.findById(req.params.id)
    if(!order)
    {
        return next(new HandleError("No Order found",404))

    }

    // console.log(order.orderStatus)

    if(order.orderStatus!=='Delivered')
    {
        return next(new HandleError("This order is under processing and can not be deleted",404))
    }
    await order.deleteOne({_id:req.params.id})

    res.status(200).json({
        success:true,
        message:"Order deleted successfully"
    })
})

