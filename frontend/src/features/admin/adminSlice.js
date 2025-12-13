import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";


//fetch all products
export const fetchAdminProducts = createAsyncThunk('admin/fetchAdminProducts', async (_, { rejectWithValue }) => {
  try {

    const { data } = await axios.get("/api/v1/admin/products")

    return data

  } catch (error) {
    return rejectWithValue(error.response.data || "Error occured while fetching the products ")
  }
})



//create product
export const createProduct = createAsyncThunk('admin/createProduct', async (productData, { rejectWithValue }) => {
  try {
    const config = {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    }


    const { data } = await axios.post("/api/v1/admin/product/create", productData, config)

    return data

  } catch (error) {
    return rejectWithValue(error.response.data || "Product Creation Failed ")
  }
})


//update product
export const updateProduct = createAsyncThunk('admin/updateProduct', async ({ id, productData }, { rejectWithValue }) => {
  try {
    const config = {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    }


    const { data } = await axios.put(`/api/v1/admin/product/${id}`, productData, config)

    return data

  } catch (error) {
    return rejectWithValue(error.response.data || "Product Update Failed ")
  }
})

//delete Product
export const deleteProduct = createAsyncThunk('admin/deleteProduct', async (productId, { rejectWithValue }) => {
  try {
    const { data } = await axios.delete(`/api/v1/admin/product/${productId}`)

    return { productId }

  } catch (error) {
    return rejectWithValue(error.response.data || "Product Deletion Failed ")
  }
})


//fetch all users
export const fetchUsers = createAsyncThunk('admin/fetchUsers', async (_, { rejectWithValue }) => {
  try {

    const { data } = await axios.get("/api/v1/admin/users")

    return data

  } catch (error) {
    return rejectWithValue(error.response.data || "Error occured while fetching all users")
  }
})


//get single user
export const getSingleUser = createAsyncThunk('admin/getSingleUser', async ({id}, { rejectWithValue }) => {
  try {

    const { data } = await axios.get(`/api/v1/admin/user/${id}`)

    return data

  } catch (error) {
    return rejectWithValue(error.response.data || "Error occured while getting the user")
  }
})


//update user role
export const updateUserRole = createAsyncThunk('admin/updateUserRole', async ({ userId, role }, { rejectWithValue }) => {
  try {
    const config = {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    }


    const { data } = await axios.put(`/api/v1/admin/user/${userId}`, {role}, config)

    return data

  } catch (error) {
    return rejectWithValue(error.response.data || "User Role update failed ")
  }
})

//delete a user
export const deleteUser = createAsyncThunk('admin/deleteUser', async ({userId}, { rejectWithValue }) => {
  try {
    // console.log(userId)
    const { data } = await axios.delete(`/api/v1/admin/user/${userId}`)

    return { userId }

  } catch (error) {
    return rejectWithValue(error.response.data || "User Deletion Failed ")
  }
})

//fetch all orders
export const fetchAllOrders = createAsyncThunk('admin/fetchAllOrders', async (_, { rejectWithValue }) => {
  try {

    const { data } = await axios.get("/api/v1/admin/orders")
    // console.log(data)

    return data

  } catch (error) {
    // console.log(error)
    return rejectWithValue(error.response.data || "Error occured while fetching all orders")
  }
})

//Delete a order
export const deleteOrder = createAsyncThunk('admin/deleteOrder', async (id, { rejectWithValue }) => {
  try {
    // console.log(userId)
    const { data } = await axios.delete(`/api/v1/admin/order/${id}`)

    return { id,data }

  } catch (error) {
    return rejectWithValue(error.response.data || "Order Deletion Failed ")
  }
})

//Update order Status
export const updateOrderStatus = createAsyncThunk('admin/updateOrderStatus', async ({ orderId, status }, { rejectWithValue }) => {
  try {
    const config = {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    }


    const { data } = await axios.put(`/api/v1/admin/order/${orderId}`, {status}, config)

    return data

  } catch (error) {
    return rejectWithValue(error.response.data || "User Role update failed ")
  }
})

//fetch product reviews
export const fetchProductReviews = createAsyncThunk('admin/fetchProductReviews', async (productId, { rejectWithValue }) => {
  try {
   
    const { data } = await axios.get(`/api/v1/admin/reviews/?id=${productId}`)
  

    return data

  } catch (error) {
   
    return rejectWithValue(error.response.data || "Failed to fetch product reviews")
  }
})


//delete Review
export const deleteReview = createAsyncThunk('admin/deleteReview', async ({productId,reviewId}, { rejectWithValue }) => {
  try {
   
    const { data } = await axios.delete(`/api/v1/admin/reviews/?productId=${productId}&id=${reviewId}`)
  
   
    return data


  } catch (error) {
   
    return rejectWithValue(error.response.data || "Failed to delete the review")
  }
})




const adminSlice = createSlice({
  name: 'admin',
  initialState: {
    products: [],
    success: false,
    loading: false,
    error: null,
    product: {},
    deleting: {},
    users:[],
    user:{},
    message:null,
    orders:[],
    totalAmount:null,
    order:{},
    reviews:[]
  },
  reducers: {
    removeError: (state) => {
      state.error = null
    },
    removeSuccess: (state) => {
      state.success = false
    },
    clearMessage:(state)=>{
      state.message=null
    }
  },
  extraReducers: (builder) => {
    builder
    //fetch products
      .addCase(fetchAdminProducts.pending, (state) => {
        state.loading = true
        state.error = null

      })
      .addCase(fetchAdminProducts.fulfilled, (state, action) => {
        state.loading = false
        state.error = null
        state.products = action.payload.products


      })
      .addCase(fetchAdminProducts.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload||"failed to fetch all products"

      })


      //create products
      .addCase(createProduct.pending, (state) => {
        state.loading = true
        state.error = null
        // console.log(true)
      })
      .addCase(createProduct.fulfilled, (state, action) => {
        state.loading = false
        state.success = action.payload.success
        state.error = null
        state.products.push(action.payload.product)
        // console.log(state.products)
      })
      .addCase(createProduct.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload || "Product creation failed"

      })


       //update products
      .addCase(updateProduct.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(updateProduct.fulfilled, (state, action) => {
        state.loading = false
        state.success = action.payload.success
        state.error = null
        state.product = action?.payload?.product
      })
      .addCase(updateProduct.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload || "Product updation failed"

      })



      //delete product
      .addCase(deleteProduct.pending, (state, action) => {
        const productId = action.meta.arg
        state.deleting[productId] = true
        state.error = null
        // console.log(true)
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        const productId = action.payload.productId
        state.deleting[productId] = false
        delete state.deleting[productId]
        state.products = state.products.filter((product) => product._id !== action.payload.productId)
        state.success = action.payload.success
      })
      .addCase(deleteProduct.rejected, (state, action) => {
        const productId = action.meta.arg
        state.deleting[productId] = false
        delete state.deleting[productId]
        state.error = action?.payload?.message || "Product Deletion failed"
      })


       //fetch users
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true
        state.error = null

      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false
        state.error = null
        state.users = action.payload.users
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload.message ||"Failed to fetch users"

      })



      //get single user
      .addCase(getSingleUser.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(getSingleUser.fulfilled, (state, action) => {
        state.loading = false
        state.error = null
        state.user = action.payload.user
      
      })
      .addCase(getSingleUser.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload.message ||"Failed to load the user"

      })




      //update user role
      .addCase(updateUserRole.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(updateUserRole.fulfilled, (state, action) => {
        state.loading = false
        state.error = null
        state.user = action.payload.user
        state.success=action.payload.success
      })
      .addCase(updateUserRole.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload.message ||"Failed to update user role"

      })




      //delete user
      .addCase(deleteUser.pending, (state, action) => {
        const {userId} = action.meta.arg
        // console.log(userId)
        state.deleting[userId] = true
        state.error = null
       
        // console.log(true)
      })
      .addCase(deleteUser.fulfilled, (state, action) => {
        const userId = action.payload.userId
        state.deleting[userId] = false
        delete state.deleting[userId]
        state.users = state.users.filter((user) => user._id !== action.payload.userId)
        state.success = action.payload.success
        
      })
      .addCase(deleteUser.rejected, (state, action) => {
        const {userId} = action.meta.arg
        state.deleting[userId] = false
        delete state.deleting[userId]
        state.error = action?.payload?.message || "User Deletion failed"
      })



      //fetch all orders
      .addCase(fetchAllOrders.pending, (state) => {
        state.loading = true
        state.error = null

      })
      .addCase(fetchAllOrders.fulfilled, (state, action) => {
        state.loading = false
        state.error = null
        state.orders = action.payload.orders
        state.totalAmount=action.payload.totalAmount
      })
      .addCase(fetchAllOrders.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload.message ||"Failed to fetch users"

      })


      //delete order
      .addCase(deleteOrder.pending, (state) => {
        state.loading = true
        state.error = null

      })
      .addCase(deleteOrder.fulfilled, (state, action) => {
        state.loading = false
        state.error = null
        state.success=action.payload?.data?.success
        state.message=action.payload?.data?.message
        // console.log(action.payload)
      })
      .addCase(deleteOrder.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload.message ||"Order Deletion Failed"

      })



       //update order status
      .addCase(updateOrderStatus.pending, (state) => {
        state.loading = true
        state.error = null

      })
      .addCase(updateOrderStatus.fulfilled, (state, action) => {
        state.loading = false
        state.error = null
        state.success=action.payload.success
        state.order=action.payload.order
      })
      .addCase(updateOrderStatus.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload.message ||"Order Deletion Failed"

      })




      //fetch  product reviews
      .addCase(fetchProductReviews.pending, (state) => {
        state.loading = true
        state.error = null

      })
      .addCase(fetchProductReviews.fulfilled, (state, action) => {
        state.loading = false
        state.reviews=action.payload.reviews
      })
      .addCase(fetchProductReviews.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload.message ||"Failed to fetch product reviews"

      })



      //delete  product reviews
      .addCase(deleteReview.pending, (state) => {
        state.loading = true
        state.error = null

      })
      .addCase(deleteReview.fulfilled, (state, action) => {
        state.loading = false
        state.message=action.payload.message
        state.success=action.payload.success
       
      })
      .addCase(deleteReview.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload.message ||"Failed to delete product review"

      })



  }
})



export const { removeError, removeSuccess,clearMessage } = adminSlice.actions
export default adminSlice.reducer