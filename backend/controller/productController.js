import Product from '../models/productModel.js'
import HandleError from "../utils/handleError.js";
import handleAsyncError from '../middleware/handleAsyncError.js';
import APIFunctionality from '../utils/apiFunctionality.js';
import { v2 as cloudinary } from 'cloudinary'

// http://localhost:8000/api/v1/product/68e7ee034b0435da7a51836a?keyword=shirt

//Creating products
export const createProducts = handleAsyncError(async (req, res, next) => {
   let image = []
   // console.log(req.body.image.length)
   if (typeof req.body.image == 'string') {
      image.push(req.body.image)

   } else {
      image = req.body.image
   }
   let imageLinks = []
   for (let i = 0; i < image.length; i++) {
      // const result=await cloudinary.uploader.upload(image[i],{folder:'Products'})
      const result = await cloudinary.uploader.upload(image[i], {
         folder: 'Products'
      })
      // console.log("done")

      imageLinks.push({
         public_id: result.public_id,
         url: result.secure_url
      })
   }

   req.body.images = imageLinks

   req.body.user = req.user.id
   const product = await Product.create(req.body)
   //console.log(req.body)
   res
      .status(201)
      .json({
         success: true,
         product
      })
})


//Get all product
export const getallproducts = handleAsyncError(async (req, res, next) => {
   //   console.log(req.query)
   const resultsPerPage = 4
   const apiFeatures = new APIFunctionality(Product.find(), req.query)
      .search().filter()  //for Product.find() the  property of  Product.find() and then propertiy present in an req object
   //   console.log(apiFunctionality)

   //   const products=await Product.find()   //inside find({obj}) that obj for filtering the data which is present in database like if we put name:"arghya" then in database whichever product is exact same(name:'arghya') name those  are fetched

   //getting filltered query before pagination
   const fillteredQuery = apiFeatures.query.clone()
   //  console.log("not cloned",apiFeatures.query)
   //  console.log("cloned",apiFeatures.query.clone())

   const productCount = await fillteredQuery.countDocuments()
   // console.log(productCount)
   //calculate total page based on product count
   const totalPages = Math.ceil(productCount / resultsPerPage)
   // console.log(totalPages)
   const page = Number(req.query.page) || 1

   if (page > totalPages && productCount > 0) {
      return next(new HandleError("This page doesn't exist", 404))
   }

   apiFeatures.pagination(resultsPerPage)
   const products = await apiFeatures.query

   if (!products || products.length === 0) {
      return next(new HandleError("no product found", 404))
   }


   res.status(200).json({
      success: true,
      products,
      resultsPerPage,
      productCount,
      totalPages,
      currentPage: page
   })
})


//update product
export const updateProduct = handleAsyncError(async (req, res, next) => {
   let images = []

   if (typeof req.body.image == 'string') {
      images.push(req.body.image)

   } else if (Array.isArray(req.body.image)) {
      images = req.body.image
   }

   let product = await Product.findById(req.params.id)
   let imageLinks = []


   if (images.length >= 0) {
      for (let i = 0; i < product.images.length; i++) {
         await cloudinary.uploader.destroy(product.images[i].public_id)
      }

      for (let i = 0; i < images.length; i++) {
         // const result=await cloudinary.uploader.upload(image[i],{folder:'Products'})
         const result = await cloudinary.uploader.upload(images[i], {
            folder: 'Products'
         })
         // console.log("done")

         imageLinks.push({
            public_id: result.public_id,
            url: result.secure_url
         })
      }

      req.body.images=imageLinks

   }

   product = await Product.findByIdAndUpdate(req.params.id, req.body, {       //if product is not present it will be returning null
      new: true,
      runValidations: true
   })

   if (!product) {
      return next(new HandleError("Product not found", 404))
   }

   res.status(200).json({
      success: true,
      product
   })
})


//Delete product
export const deleteProduct = handleAsyncError(async (req, res, next) => {


   const product = await Product.findByIdAndDelete(req.params.id)   ////if product is not present it will be returning null
   if (!product) {
      return next(new HandleError("Product not found", 404))
   }
   for(let i=0;i<product.images.length;i++)
   {
      await cloudinary.uploader.destroy(product.images[i].public_id)
   }
   res.status(200).json({
      success: true,
      message: "Product Deleted successfully"
   })
})



//Accessing single product

export const getSingleProduct = handleAsyncError(async (req, res, next) => {
   const product = await Product.findById(req.params.id)
   if (!product) {
      return next(new HandleError("Product not found", 404))
   }

   res.status(200)
      .json({
         success: true,
         product
      })
})

//Creating and Updating review
export const createReviewForProduct = handleAsyncError(async (req, res, next) => {
   // console.log(req.body)
   // console.log(req.user.id)

   const { rating, comment, productId } = req.body
   const review = {
      user: req.user._id,
      name: req.user.name,
      rating: Number(rating),
      comment
   }

   const product = await Product.findById(productId)
   if (!product) {
      return next(new HandleError("Product not found", 400))
   }
   // console.log(product)
   // console.log(req.user._id)

   const reviewExists = product.reviews.find(review => review.user.toString() === req.user.id)

   if (reviewExists) {
      product.reviews.forEach(review => {
         if (review.user.toString() === req.user.id) {
            review.rating = Number(rating),
               review.comment = comment
         }
      })

   } else {
      product.reviews.push(review)
      product.numOfReview = product.reviews.length
   }

   let sum = 0
   product.reviews.forEach(review => {
      sum += review.rating
   })

   product.ratings = product.reviews.length > 0 ? sum / product.reviews.length : 0

   await product.save({ validateBeforeSave: false })


   res.status(200).json({
      success: true,
      product
   })

})


//Getting the product reviews
export const getProductReviews = handleAsyncError(async (req, res, next) => {
   //  console.log(req.query.id)
   const product = await Product.findById(req.query.id)
   if (!product) {
      return next(new HandleError("Product not found", 400))
   }

   res.status(200).json({
      success: true,
      reviews: product.reviews
   })
})


//Deleting reviews
export const deleteReview = handleAsyncError(async (req, res, next) => {
   const product = await Product.findById(req.query.productId)
   if (!product) {
      return next(new HandleError("Product not found", 400))
   }

   
   const reviews = product.reviews.filter(review => {
      // console.log(review._id.toString(), req.query.id.toString(), review._id.toString() !== req.query.id.toString())
      return review._id.toString() !== req.query.id.toString()
   }
   )




   // console.log(reviews)
   let sum = 0
   reviews.forEach(review => {
      sum += review.rating
   })
   const ratings = reviews.length > 0 ? sum / reviews.length : 0
   const numOfReview = reviews.length
   await Product.findByIdAndUpdate(req.query.productId, {
      reviews,
      ratings,
      numOfReview
   }, {
      new: true,
      runValidators: true
   })



   res.status(200).json({
      success: true,
      message: "Review deleted successfully"
   })

})


//admin getting all products

export const getAdminProducts = handleAsyncError(async (req, res, next) => {
   const products = await Product.find()

   res.status(200).json(
      {
         success: true,
         products
      }
   )
})


