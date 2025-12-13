import express from 'express'
import { createProducts, createReviewForProduct, deleteProduct, deleteReview, getAdminProducts, getallproducts, getProductReviews, getSingleProduct, updateProduct } from '../controller/productController.js';
import { roleBasedAccess, verifyUserAuth } from '../middleware/userAuth.js';
const router=express.Router()     //in this we create new router object to this we can easyly handle http request

router.route('/products')
.get(getallproducts)

router.route("/admin/products").get(verifyUserAuth,roleBasedAccess("admin"),getAdminProducts)

router.route('/admin/product/create').post(verifyUserAuth,roleBasedAccess("admin"),createProducts)



router.route('/admin/product/:id')
.put(verifyUserAuth,roleBasedAccess("admin"),updateProduct)    ////put request for update the product
.delete(verifyUserAuth,roleBasedAccess("admin"),deleteProduct)

router.route('/product/:id').get(getSingleProduct)       
router.route('/review').put(verifyUserAuth,createReviewForProduct)  

router.route('/admin/reviews')
.get(verifyUserAuth,roleBasedAccess("admin"),getProductReviews)
.delete(verifyUserAuth,roleBasedAccess("admin"),deleteReview)       







export default router;