import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";



export const fetchAdminProducts=createAsyncThunk('admin/fetchAdminProducts',async(_,{rejectWithValue})=>{
    try{

        const {data}=await axios.get("/api/v1/admin/products")

        return data

    }catch(error)
    {
        return rejectWithValue(error.response.data||"Error occured while fetching the products ")
    }
})




export const createProduct=createAsyncThunk('admin/createProduct',async(productData,{rejectWithValue})=>{
    try{
        const config={
            headers:{
                'Content-Type':'multipart/form-data'
            }
        }
       

        const {data}=await axios.post("/api/v1/admin/product/create",productData,config)
          
        return data

    }catch(error)
    {
        return rejectWithValue(error.response.data||"Product Creation Failed ")
    }
})



export const updateProduct=createAsyncThunk('admin/updateProduct',async({id,productData},{rejectWithValue})=>{
    try{
        const config={
            headers:{
                'Content-Type':'multipart/form-data'
            }
        }
        console.log("confirm2")

        const {data}=await axios.put(`/api/v1/admin/product/${id}`,productData,config)
           console.log("confirm3")
        return data

    }catch(error)
    {
        return rejectWithValue(error.response.data||"Product Update Failed ")
    }
})

const adminSlice=createSlice({
    name:'admin',
    initialState:{
        products:[],
        success:false,
        loading:false,
        error:null,
        product:{}
    },
    reducers:{
        removeError:(state)=>{
            state.error=null
        },
        removeSuccess:(state)=>{
            state.success=false
        }
    },
    extraReducers:(builder)=>{
          builder
          .addCase(fetchAdminProducts.pending,(state)=>{
            state.loading=true
            state.error=null

          })
          .addCase(fetchAdminProducts.fulfilled,(state,action)=>{
            state.loading=false
            state.error=null
            state.products=action.payload.products

            
          })
          .addCase(fetchAdminProducts.rejected,(state,action)=>{
            state.loading=false
            state.error=action.payload
            
          })



          .addCase(createProduct.pending,(state)=>{
            state.loading=true
            state.error=null

            // console.log(true)

          })
          .addCase(createProduct.fulfilled,(state,action)=>{
            state.loading=false
            state.success=action.payload.success
            state.error=null
            state.products.push(action.payload.product)
            console.log(state.products)
            
          })
          .addCase(createProduct.rejected,(state,action)=>{
            state.loading=false
            
            state.error=action.payload
            
          })



          .addCase(updateProduct.pending,(state)=>{
            state.loading=true
            state.error=null

            console.log(true)

          })
          .addCase(updateProduct.fulfilled,(state,action)=>{
            state.loading=false
            state.success=action.payload.success
            state.error=null
            
            state.product=action?.payload?.product

            
          })
          .addCase(updateProduct.rejected,(state,action)=>{
            state.loading=false
            
            state.error=action.payload
            
          })

    }
})



export const {removeError,removeSuccess}=adminSlice.actions
export default adminSlice.reducer