import React, { useEffect } from 'react'
import '../AdminStyles/ProductsList.css'
import PageTitle from '../Components/PageTitle'
import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'
import { useDispatch, useSelector } from 'react-redux'
import { fetchAdminProducts, removeError } from '../features/admin/adminSlice'
import { toast } from 'react-toastify'
import Loader from '../Components/Loader'
import { Link } from 'react-router-dom'
import { Delete, Edit } from '@mui/icons-material'

function ProductsList() {

  const { products, loading, error } = useSelector(state => state.admin)

  const dispatch = useDispatch()
  // console.log(products)

  useEffect(() => {
    dispatch(fetchAdminProducts())
  }, [])

  useEffect(()=>{
    if(error)
    {
      toast.error(error,{position:"top-center",autoClose:3000})
      dispatch(removeError())
    }
  })

  if(!products||products.length==0)
  {
    return (<>
    <Navbar/>
     <div className="product-list-container">
      <h1 className="product-list-title">Admin Products</h1>
      <p className="no-admin-products">No Products Found</p>
     </div>
     <Footer/>
    
    </>)
  }

  return (

    <>
    {loading?(<Loader/>):(<div>
      <PageTitle title="All Products" />
      <Navbar />
      <div className="product-list-container">
        <h1 className="product-list-title">All Products</h1>
        <table className="product-table">
          <thead>
            <tr>
              <th>Sl No</th>
              <th>Product Image</th>
              <th>Product Name</th>
              <th>Price</th>
              <th>Ratings</th>
              <th>Category</th>
              <th>Stock</th>
              <th>Crated At</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {
              products.map((item,index) =>
              (
                <tr key={item._id}>

                  <td>{index+1}</td>
                  <td><img src={item?.images[0]?.url} alt={item.name} className='admin-product-image' /></td>
                  <td>{item.name}</td>
                  <td>{item.price}</td>
                  <td>{item.ratings}</td>
                  <td>{item.category}</td>
                  <td>{item.stock}</td>
                  <td>{new Date(item.createdAt).toLocaleString()}</td>
                  <td><Link
                          className="action-icon edit-icon"
                          to={`/admin/product/${item._id}`}
                        >
                          <Edit />
                        </Link>
                        <Link
                          className="action-icon delete-icon"
                          to={`/admin/product/${item._id}`}
                        >
                          <Delete />
                        </Link></td>
                </tr>

              ))
            }
          </tbody>
        </table>
      </div>


      <Footer />
    </div>)}

    </>
  )
}

export default ProductsList