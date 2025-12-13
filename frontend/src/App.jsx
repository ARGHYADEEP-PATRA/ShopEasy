import React from 'react'
import {BrowserRouter as Router,Routes,Route} from 'react-router-dom'
import Home from './Pages/Home'
import ProductDetails from './Pages/ProductDetails'
import Products from './Pages/Products'
import Register from './User/Register'
import  Login  from './User/Login'
import { useDispatch, useSelector } from 'react-redux'
import { useEffect } from 'react'
import { loadUser } from './features/user/userSlice'
import UserDashboard from './User/UserDashboard'
import Profile from './User/Profile'
import ProtectedRoute from './Components/ProtectedRoute'
import UpdateProfile from './User/UpdateProfile'
import UpdatePassword from './User/UpdatePassword'
import ForgotPassword from './User/ForgotPassword'
import ResetPassword from './User/ResetPassword'
import Cart from './Cart/Cart'
import Shipping from './Cart/Shipping'
import OrderCofirm from './Cart/OrderCofirm'
import Payment from './Cart/Payment'
import PaymentSuccess from './Cart/PaymentSuccess'
import MyOrders from './Orders/MyOrders'
import OrderDetails from './Orders/OrderDetails'
import AdminDashboard from './Admin/AdminDashboard'
import ProductsList from './Admin/ProductsList'
import CreateProduct from './Admin/CreateProduct'
import UpdateProduct from './Admin/UpdateProduct'
import UsersList from './Admin/UsersList'
import UpdateRole from './Admin/UpdateRole'
import OrdersList from './Admin/OrdersList'
import UpdateOrder from './Admin/UpdateOrder'
import ReviewList from './Admin/ReviewList'

function App() {
  const dispatch=useDispatch()

  const {isAuthenticated,user}=useSelector(state=>state.user)

  useEffect(()=>{
   
      dispatch(loadUser())
    
  },[dispatch])
  return (
    <Router>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/product/:id" element={<ProductDetails/>}/>
          <Route path="/products" element={<Products/>}/>
          <Route path="/products/:keyword" element={<Products/>}/>
          <Route path="/register" element={<Register/>}/>
          <Route path="/login" element={<Login/>}/>
          <Route path="/profile" element={<ProtectedRoute element={<Profile/>}/>}/>
          <Route path="/profile/update" element={<ProtectedRoute element={<UpdateProfile/>}/>}/>
          <Route path="/password/update" element={<ProtectedRoute element={<UpdatePassword/>}/>}/>
          <Route path="/password/forgot" element={<ForgotPassword/>}/>
          <Route path="/reset/:token" element={<ResetPassword/>}/>
          <Route path="/cart" element={<Cart/>}/>
          <Route path="/shipping" element={<ProtectedRoute element={<Shipping/>}/>}/>
          <Route path="/order/confirm" element={<ProtectedRoute element={<OrderCofirm/>}/>}/>
          <Route path="/process/payment" element={<ProtectedRoute element={<Payment/>}/>}/>
          <Route path="/paymentSuccess" element={<ProtectedRoute element={<PaymentSuccess/>}/>}/>
          <Route path="/orders/user" element={<ProtectedRoute element={<MyOrders/>}/>}/>
          <Route path="/order/:id" element={<ProtectedRoute element={<OrderDetails/>}/>}/>
          <Route path="/admin/dashboard" element={<ProtectedRoute element={<AdminDashboard/>}  adminOnly={true}/>}/>
          <Route path="/admin/products" element={<ProtectedRoute element={<ProductsList/>} adminOnly={true}/>}/>
          <Route path="/admin/product/create" element={<ProtectedRoute element={<CreateProduct/>} adminOnly={true}/>}/>
          <Route path="/admin/product/:id" element={<ProtectedRoute element={<UpdateProduct/>} adminOnly={true}/>}/>
          <Route path="/admin/users" element={<ProtectedRoute element={<UsersList/>} adminOnly={true}/>}/>
          <Route path="/admin/user/:userId" element={<ProtectedRoute element={<UpdateRole/>} adminOnly={true}/>}/>
          <Route path="/admin/orders" element={<ProtectedRoute element={<OrdersList/>} adminOnly={true}/>}/>
          <Route path="/admin/order/:orderId" element={<ProtectedRoute element={<UpdateOrder/>} adminOnly={true}/>}/>
          <Route path="/admin/reviews" element={<ProtectedRoute element={<ReviewList/>} adminOnly={true}/>}/>

        
        </Routes>
        {isAuthenticated && <UserDashboard  user={user} /> }
    </Router>
  )
}

export default App