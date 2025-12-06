import React, { useEffect } from 'react'
import Footer from '../Components/Footer'
import '../pageStyles/Home.css'
import Navbar from '../Components/Navbar'
import ImageSlider from '../Components/ImageSlider'
import Product from '../Components/Product'
import PageTitle from '../Components/PageTitle'
import Loader from '../Components/Loader'
import { useDispatch, useSelector } from 'react-redux'
import { getProduct, removeErrors } from '../features/products/productSlice'
import { toast } from 'react-toastify'


function Home() {
    const {error,loading,productCount,products}=useSelector((state)=>state.product)
    const dispatch=useDispatch()
    // console.log("error sladf",error)

    useEffect(()=>{
        dispatch(getProduct({keyword:""}))
      
    },[dispatch])

    useEffect(()=>{
         if(error)
         {
          toast.error(error.message,{position:"top-center",autoClose:3000})
          dispatch(removeErrors())
         }
    },[dispatch,error])

  return (
    <div>
      {loading?(<Loader/>):(<>
      <PageTitle title={"Home-My Website"}/>
      <Navbar/>
      <ImageSlider/>
      <div className="home-container">
        <h2 className="home-heading">Trending now </h2>
  
        <div className="home-product-container">
          {
            products?.map((product)=>(
  
              <Product product={product} key={product._id}/>
            ))
          }
        </div>
  
      </div>
        <Footer/>
      
      </>)}

    </div>
  )
}

export default Home