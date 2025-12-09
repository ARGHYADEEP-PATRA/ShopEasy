import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import '../pageStyles/ProductDetails.css'
import PageTitle from '../Components/PageTitle'
import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'
import Rating from '../Components/Rating'
import { useParams } from 'react-router-dom'
import { createReview, getProductDetails, removeErrors, removeSuccess } from '../features/products/productSlice'
import { toast } from 'react-toastify'
import Loader from '../Components/Loader'
import { addItemsToCart, removeMessage,removeSuccess as cartRemoveSuccess, removeError } from '../features/cart/cartSlice'

function ProductDetails() {
    const [userRating, setUserRating] = useState(0)
    const [selectedImage,setSelectedImage]=useState("f")
    const [comment,setComment]=useState("")
    const [quantity, setQuantity] = useState(1)
    const handleRatingChange = (newRating) => {
        setUserRating(newRating)
        //  console.log(`Rating changed to ${newRating}`)
    }

    const { loading, error, product ,reviewSuccess,reviewLoading} = useSelector((state) => state.product)
    const {loading:cartLoading,error:cartError,success,message,cartItems}=useSelector(state=>state.cart)
    // console.log(product)
    const dispatch = useDispatch()
    const { id } = useParams()
    useEffect(() => {
        if (id) {
            dispatch(getProductDetails(id))
        }
        return () => {
            removeErrors()
        }
    }, [dispatch, id])

    useEffect(() => {
        if (error) {
            toast.error(error||"something went wrong", { position: "top-center", autoClose: 3000 })
            dispatch(removeErrors())
        }
        if(cartError)
        {
            toast.error(cartError,{position: "top-center", autoClose: 3000})
           
        }
    }, [dispatch, error,cartError])



    useEffect(()=>{
        // console.log(success,message)
        if(success)
        {
            toast.success(message,{position: "top-center", autoClose: 3000})
            dispatch(removeMessage())
            dispatch(cartRemoveSuccess())
        }

    },[success,message])


    const increaseQuantity = () => {
        if (product.stock <= quantity) {
            toast.error("cannot exceed available stock ", { position: 'top-center', autoClose: 3000 })
            dispatch(removeError())
            return;
        }
        setQuantity(prev => prev + 1)

    }

    const decreaseQuantity = () => {
        if (quantity <= 1) {
            toast.error("Quantity can not less than 1", { position: 'top-center', autoClose: 3000 })
            dispatch(removeError())
            return
        }
        setQuantity(prev => prev - 1)
    }


    const addToCart = () => {
        dispatch(addItemsToCart({ id, quantity }))
    }


    const handleReviewSubmit=(e)=>{
        e.preventDefault()
        if(userRating==0)
        {
            toast.error("Please select a rating",{ position: 'top-center', autoClose: 3000 })
            return;
        }
        dispatch(createReview({rating:userRating,comment,productId:id}))

    }

    useEffect(()=>{
      if(reviewSuccess)
      {
        toast.success("Review Submitted Successfully",{ position: 'top-center', autoClose: 3000 })
        setUserRating(0)
        setComment("")
        dispatch(removeSuccess())
        // dispatch(getProductDetails())
      }
    },[reviewSuccess,id])

    useEffect(()=>{
       if(product&&product?.images?.length>0)
       {
        setSelectedImage(product.images[0].url)
       }
    },[product])
    





    if (loading) {
        return <>
            <Navbar />
            <Loader />
            <Footer />
        </>
    }

    if (error || !product) {
        return <>
            <PageTitle title="Product -Details" />
            <Navbar />
            <Footer />
        </>
    }
    return (
        <>
            <PageTitle title={`${product?.name} -Details`} />
            <Navbar />

            <div className="product-details-container">
                <div className="product-detail-container">
                    <div className="product-image-container">
                        <img src={selectedImage} alt={product?.name} className='product-detail-image' />
                        {product.images.length>1&&<div className="product-thumbnails">
                            {
                                product.images.map((img,index)=>(

                                    <img key={img.url} src={img.url} alt={`Thumbnail Image ${index+1}`} className='thumbnail-image' onClick={()=>setSelectedImage(img.url)} />
                                ))
                            }
                        </div>}
                    </div>

                    <div className="product-info">
                        <h2>{product?.name}</h2>
                        <p className="product-description">{product?.description} </p>
                        <p className="product-price"> Price : {product?.price}/-</p>
                        <div className="product-rating">
                           
                            <Rating
                                key={product?.ratings}
                                value={product?.ratings}
                                disabled={true}

                            />

                        </div>
                        <span className="productCardSpan">({product.numOfReview} {product.numOfReview === 1 ? "Review" : "Reviews"})</span>
                        <div className="stock-status">
                            <span className={product.stock > 0 ? "in-stock" : "out-of-stock"}>
                                {product.stock > 0 ? `In Stock (${product.stock} Available)` : "Out of Stock"}
                            </span>
                        </div>

                        {
                            product.stock > 0 &&
                            <>
                                <div className="quantity-controls">
                                    <span className="quantity-label">Quantity:</span>
                                    <button className="quantity-button" onClick={decreaseQuantity}>-</button>
                                    <input type="text" value={quantity} className='quantity-value' readOnly />
                                    <button className="quantity-button" onClick={increaseQuantity}>+</button>
                                </div>
                                <button className="add-to-cart-btn" onClick={addToCart} disabled={cartLoading}>
                                    {cartLoading?"Adding":"Add to Cart"}
                                </button>

                            </>

                        }

                        <form className="review-form" onSubmit={handleReviewSubmit}>
                            <h3>Write a Review</h3>
                            <Rating
                                key={userRating}
                                value={0}
                                disabled={false}
                                onRatingChange={handleRatingChange}
                            />
                            <textarea placeholder='Write Your Review Here' className="review-input" value={comment} onChange={(e)=>setComment(e.target.value)} required>

                            </textarea>
                            <button className="submit-review-btn" disabled={reviewLoading}>
                               {reviewLoading?'Submitting': 'Submit Review'}
                            </button>
                        </form>
                    </div>
                </div>


                <div className="reviews-container">
                    <h3>Customer Reviews</h3>
                    {product.reviews && product.reviews.length > 0 ? (product.reviews.map((review) =>
                        <div key={review._id} className="reviews-section">
                            <div className="review-item">
                                <div className="review-header">
                                  
                                    <Rating value={review.rating} disabled={true} key={review?.rating} />

                                </div>
                                <p className="review-comment">{review.comment}</p>
                                <p className="review-name">By {review.name}</p>
                            </div>
                        </div>)) : (<p className='no-reviews'>No Review Yet.Be the first to review this product</p>)}
                </div>
            </div>

            <Footer />

        </>
    )
}

export default ProductDetails