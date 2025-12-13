import React, { useEffect, useState } from 'react'
import PageTitle from '../Components/PageTitle'
import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'
import '../AdminStyles/ReviewsList.css'
import { Delete } from '@mui/icons-material'
import { useDispatch, useSelector } from 'react-redux'
import { clearMessage, deleteReview, fetchAdminProducts, fetchProductReviews, removeError, removeSuccess } from '../features/admin/adminSlice'
import Loader from '../Components/Loader'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'

function ReviewList() {
    const navigate=useNavigate()
    const { products, loading, error, reviews,success,message } = useSelector(state => state.admin)
    const dispatch = useDispatch()
    useEffect(() => {
        dispatch(fetchAdminProducts())

    }, [])

    const [selectedProduct, setSelectedProduct] = useState(null)


    const handleViewReviews = (productId) => {
        setSelectedProduct(productId)
        dispatch(fetchProductReviews(productId))
    }
    // console.log(reviews)
    const handleDeleteReview=(productId,reviewId)=>{
        const confirm=window.confirm('Are you sure to delete the product?')
        if(confirm)
        {
            dispatch(deleteReview({productId,reviewId}))
        }
    } 

    useEffect(()=>{
        if(success)
        {
            // console.log("success")
            toast.success(message,{position:"top-center",autoClose:3000})
            dispatch(removeSuccess())
            dispatch(clearMessage())
            navigate("/admin/products")

        }
        if(error)
        {
            toast.error(error,{position:"top-center",autoClose:3000})
            dispatch(removeError())
        }
    },[error,success,message])

    // console.log(products)
    if (!products || products.length == 0) {
        return (
            <div className="reviews-list-container">
                <h1 className="reviews-list-title">Admin Reviews</h1>
                <p>No Product Found</p>
            </div>
        )
    }
    return (
        <>
            {loading ? (<Loader />) : (<div>
                <PageTitle title="all reviews" />
                <Navbar />
                <div className="reviews-list-container">
                    <h1 className="reviews-list-title">All Products</h1>
                    <table className="reviews-table">
                        <thead>
                            <tr>
                                <th>Sl No</th>
                                <th>Product Name</th>
                                <th>Product Image</th>
                                <th>Number Of Reviews</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.map((product, index) => (

                                <tr key={product._id}>
                                    <td>{index + 1}</td>
                                    <td>{product.name}</td>
                                    <td><img src={product.images[0].url} alt="Mobile" className='product-image' /></td>
                                    <td>{product.numOfReview}</td>
                                    <td>{product.numOfReview>0 && <button className="action-btn view-btn" onClick={() => handleViewReviews(product._id)}>View Reviews</button>}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    <div className="reviews-details">
                       {selectedProduct&&reviews&&reviews.length>0&& <table className="reviews-table">
                            <thead>
                                <tr>
                                    <th>Sl No</th>
                                    <th>Reviews Name</th>
                                    <th>Rating</th>
                                    <th>Comment</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    reviews.map((review,index) => (

                                        <tr key={review._id}>
                                            <td>{index+1}</td>
                                            <td>{review.name}</td>
                                            <td>{review.rating}</td>
                                            <td>{review.comment}</td>
                                            <td><button className="action-btn delete-btn" onClick={()=>handleDeleteReview(selectedProduct,review._id)}><Delete /></button></td>
                                        </tr>
                                    ))
                                }
                            </tbody>
                        </table>}
                    </div>
                </div>
                <Footer />
            </div>)}
        </>
    )
}

export default ReviewList