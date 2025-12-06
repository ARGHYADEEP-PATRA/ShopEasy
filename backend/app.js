// const express=require('express')
// const app=express()
// module.exports=app //in common js export work in this type


import express from 'express'
import product from './routes/productRoutes.js'
import user from './routes/userRoute.js'
import order from './routes/orderRoutes.js'
import payment from './routes/paymentRoutes.js'
import errorHandleMiddleware from './middleware/error.js'
import cookieParser from 'cookie-parser'
import fileUpload from 'express-fileupload'
const app=express()


//Middlewares
app.use(express.json())  //this middleware is used because if we don't use the middleware then we can not get the data that we passed it sees undefind
app.use(cookieParser())    //only if we pass the middleware then we will be able to pass the cookie data then access the cookie using req.cookie
app.use(fileUpload())


//Routes
app.use('/api/v1',product)
app.use('/api/v1',user)
app.use('/api/v1',order)
app.use('/api/v1',payment)



app.use(errorHandleMiddleware)


export default app;