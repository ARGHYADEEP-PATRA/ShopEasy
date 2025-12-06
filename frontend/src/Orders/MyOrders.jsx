import React, { useEffect } from 'react'
import PageTitle from '../Components/PageTitle'
import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'
import "../OrderStyles/MyOrders.css"
import { Link } from 'react-router-dom'
import { LaunchOutlined } from '@mui/icons-material'
import { useDispatch, useSelector } from 'react-redux'
import { getAllMyOrder, removeError } from '../features/order/orderSlice'
import { toast } from 'react-toastify'
import Loader from '../Components/Loader'


function MyOrders() {
    const { orders, loading, error } = useSelector(state => state.order)
    const dispatch = useDispatch()
    // console.log(orders)

    useEffect(() => {
        dispatch(getAllMyOrder())
    }, [])

    useEffect(() => {
        if (error) {
            toast.error(error, { position: "top-center", autoClose: 3000 })
            dispatch(removeError())
        }
    }, [])
    return (
        <div>
            <PageTitle title="User order" />
            <Navbar />
            {loading ? (<Loader />) : (orders.length > 0 ? (
                
                <div className="my-orders-container">
                    <h1>My Orders</h1>
                    <div className="table-responsive">
                        <table className="orders-table">
                            <thead>
                                <tr>
                                    <th>Order Id</th>
                                    <th>Items Count</th>
                                    <th>Status</th>
                                    <th>Total Price</th>
                                    <th>View Orders</th>
                                </tr>
                            </thead>
                            <tbody>
                                {orders.map((item) => (
                                    <tr key={item._id}>
                                        <td>{item._id}</td>
                                        <td>{item?.orderedItems?.length}</td>
                                        <td>{item.orderStatus}</td>
                                        <td>{item.totalPrice}</td>
                                        <td><Link to={`/order/${item._id}`} className='order-link'><LaunchOutlined /></Link></td>
                                    </tr>

                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            ) : (
                 <div>
                    <div className="no-orders">
                        <p className="no-order-message">No order found</p>
                    </div>
                 </div>
                )

            )
            }

            <Footer />
        </div>
    )
}

export default MyOrders