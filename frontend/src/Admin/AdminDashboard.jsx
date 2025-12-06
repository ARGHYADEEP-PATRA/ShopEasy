import React from 'react'
import '../AdminStyles/Dashboard.css'
import PageTitle from '../Components/PageTitle'
import { AddBox, AttachMoney, CheckCircle, Dashboard, Error, Instagram, Inventory, LinkedIn, People, ShoppingCart, Star, YouTube } from '@mui/icons-material'
import Navbar from '../Components/Navbar'
import { Link } from 'react-router-dom'

function AdminDashboard() {
    return (
        <div>
            <PageTitle title="Admin Dashboard" />
            <Navbar />
            <div className="dashboard-container">
                <div className="sidebar">
                    <div className="logo">
                        <Dashboard className='logo-icon' />
                        Admin DashBoard
                    </div>
                    <nav className="nav-menu">
                        <div className="nav-section">
                            <h3>Products</h3>
                            <Link to="/admin/products">
                                <Inventory className='nav-icon' />
                                All Products
                            </Link>
                            <Link to="/admin/product/create">
                                <AddBox className='nav-icon' />
                                Create Product
                            </Link>
                        </div>

                        <div className="nav-section">
                            <h3>Users</h3>
                            <Link to="/admin/users">
                                <People className='nav-icon' />
                                All Users
                            </Link>
                        </div>
                        <div className="nav-section">
                            <h3>Orders</h3>
                            <Link to="/admin/orders">
                                <ShoppingCart className='nav-icon' />
                                All Orders
                            </Link>
                        </div>
                        <div className="nav-section">
                            <h3>Reviews</h3>
                            <Link to="/admin/reviewId">
                                <Star className='nav-icon' />
                                All Reviews
                            </Link>
                        </div>
                    </nav>
                </div>


                <div className="main-content">
                    <div className="stats-grid">
                        <div className="stat-box">
                            <Inventory className='icon' />
                            <h3>Total Products</h3>
                            <p>4</p>
                        </div>
                        <div className="stat-box">
                            <ShoppingCart className='icon' />
                            <h3>Total Orders</h3>
                            <p>5</p>
                        </div>
                        <div className="stat-box">
                            <Star className='icon' />
                            <h3>Total Reviews</h3>
                            <p>15</p>
                        </div>
                        <div className="stat-box">
                            <AttachMoney className='icon' />
                            <h3>Total Revinue</h3>
                            <p>1234</p>
                        </div>
                        <div className="stat-box">
                            <Error className='icon' />
                            <h3>Out of Stock</h3>
                            <p>2</p>
                        </div>
                        <div className="stat-box">
                            <CheckCircle className='icon' />
                            <h3>In Stock</h3>
                            <p>4</p>
                        </div>
                    </div>


                    <div className="social-stats">
                        <div className="social-box instagram">
                            <Instagram />
                            <h3>Instagram</h3>
                            <p>12k Follower</p>
                            <p>21 Posts</p>
                        </div>
                        <div className="social-box linkdin">
                            <LinkedIn />
                            <h3>LinkdIn</h3>
                            <p>12k Follower</p>
                            <p>21 Posts</p>
                        </div>
                        <div className="social-box youtube">
                            <YouTube />
                            <h3>Youtube</h3>
                            <p>12k Follower</p>
                            <p>21 Posts</p>
                        </div>
                    </div>
                </div>



            </div>



        </div>
    )
}

export default AdminDashboard