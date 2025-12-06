import React, { useEffect, useState } from 'react'
import '../pageStyles/Products.css'
import PageTitle from '../Components/PageTitle'
import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'
import { useDispatch, useSelector } from 'react-redux'
import { getProduct, removeErrors } from '../features/products/productSlice'
import Loader from '../Components/Loader'
import { useLocation, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import NoProduct from '../Components/NoProducts'
import Product from '../Components/Product'
import Pagination from '../Components/Pagination'

function Products() {
    const {loading,error,products,resultsPerPage,productCount}=useSelector(state=>state.product)
    const dispatch=useDispatch()
    const location=useLocation()

   const searchParams= new URLSearchParams(location.search)
//    console.log("searchParams",searchParams);
    const keyword=searchParams.get('keyword')
    const category=searchParams.get('category')
    // console.log("keyword",keyword)
    // console.log("keyword",category)
    // console.log(products)
    const pageFromURL=parseInt(searchParams.get('page'),10) || 1;

    const [currentPage,setCurrentPage]=useState(pageFromURL);



      const nevigate=useNavigate()
    


        useEffect(()=>{
            dispatch(getProduct({keyword,page:currentPage,category}))
            // console.log("products",products)
            // window.location.reload(true)
           
            
        },[dispatch,keyword,currentPage,category])
        // },[dispatch])

        useEffect(()=>{
            if(error)
            {
                toast.error(error.message,{position:"top-center",autoClose:3000})
                dispatch(removeErrors())
            }
        },[dispatch,error])


        const handlePageChange=(page)=>{

            if(page!==currentPage)
            {
                setCurrentPage(page);

                const newSearchParams=new URLSearchParams(location.search)

                if(page===1)
                {
                    newSearchParams.delete("page");
                }else{
                    newSearchParams.set("page",page);
                }
                nevigate(`?${newSearchParams.toString()}`)
            }

        }


        const categories=['Glass','Shirt','Mobile','Dress','Laptop','T-Shirt','Toy']


        const handleCategoryClick=(category)=>{
            const newSearchParams=new URLSearchParams(location.search)

            newSearchParams.set('category',category)
            newSearchParams.delete('page');
            nevigate(`?${newSearchParams.toString()}`)

        }

  return (
    // <div>hii</div>
    <>
     { !loading?(
        <div>
          <PageTitle title="All Products"/>
          <Navbar/>
          <div className="products-layout">
            <div className="filter-section">
                <h3 className="filter-heading">CATEGORIES</h3>
                {/* Render Categories */}
                <ul>
                    {
                        categories.map((category)=>{
                            return (<li key={category} onClick={()=>handleCategoryClick(category)}>{category}</li>)
                        })
                    }
                </ul>
            </div>
            <div className="products-section">
                {products?.length>0?(<div className="products-product-container">
                     {
                        
                        products?.map((product)=>(
                            <Product key={product._id} product={product}/>
                        ))
                     }
                </div>):(<NoProduct keyword={keyword}/>)}

                <Pagination
                currentPage={currentPage}
                onPageChange={handlePageChange}

                />
            </div>
          </div>
    
    
          <Footer/>
    
        </div>


    ):(<Loader/>) }
    
    </>
  )
}

export default Products