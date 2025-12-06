import handleAsyncError from "../middleware/handleAsyncError.js";
import { instance } from "../server.js";
import crypto from 'crypto'



export const processPayment=handleAsyncError(async(req,res)=>{
     const options={
        amount:Number(req.body.amount*100),
        currency:'INR'
     }
     const order=await instance.orders.create(options)

     res.status(200)
     .json({
        success:true,
        order
     })
})



//sendApi Key
export const sendAPIKey=handleAsyncError(async(req,res)=>{
    res.status(200)
    .json({
        key:process.env.RAZORPAY_API_KEY
    })
})

//payment verification

export const paymentVerification=handleAsyncError(async(req,res)=>{
    // console.log(req.body)

//     {
//   razorpay_payment_id: 'pay_Rm4JQnPvSlBJdH',
//   razorpay_order_id: 'order_Rm4IAp3GlFtCu7',
//   razorpay_signature: 'f219629aac6f18399c47f59247c5bd6e37c28415810d8a7cf9749df67fa81735'
// }

    const {razorpay_order_id,razorpay_payment_id,razorpay_signature}=req.body
   
    const body=razorpay_order_id+"|"+razorpay_payment_id

    const expectedSignature=crypto.createHmac('sha256',process.env.RAZORPAY_API_SECRET).update(body.toString()).digest('hex')
    // console.log("expectedSignature",expectedSignature)
    // console.log("razorpay_signature",razorpay_signature)

    const isAuthentic=expectedSignature==razorpay_signature

    if(isAuthentic)
    {
        return res.status(200)
                  .json({
                  success:true,
                  message:"Payment verified successfully",
                  reference:razorpay_payment_id
                  })
    }else{
        return res.status(401)
                  .json({
                  success:false,
                  message:"Payment verification failed"
                  })
    }
     

})

