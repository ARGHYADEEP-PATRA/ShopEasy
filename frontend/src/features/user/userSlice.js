import {createSlice,createAsyncThunk} from '@reduxjs/toolkit'
import axios from 'axios'

//Register api
export const register=createAsyncThunk('user/register',async(userData,{rejectWithValue})=>{
       try{
        const config={
            headers:{
                'Content-Type':'multipart/form-data'
            }
        }

        const response=await axios.post("/api/v1/register",userData,config)


        // console.log("registration data",response)


        return response.data


       }catch(error)
       {
          return rejectWithValue(error?.response?.data||"Registration failed please try again later")
       }
})

//Login api
export const login=createAsyncThunk('user/login',async({email,password},{rejectWithValue})=>{
    try{
          const config={
            headers:{
                'Content-Type':'application/json'
            }
          }

          const response=await axios.post('/api/v1/login',{email,password},config)

        //   console.log("Login Data",response)

          return response.data
    }catch(error)
    {
        return rejectWithValue(error?.response?.data||"Login failed Please try again later")
    }
})


//get user profile
export const loadUser=createAsyncThunk('user/loaduser',async(_,{rejectWithValue})=>{
    try{

        const {data}=await axios.get("/api/v1/profile")

        return data;

    }catch(error)
    {
        return rejectWithValue(error?.response?.data || "Load user falied")
    }
})

//logout user
export const logout=createAsyncThunk('user/logout',async(_,{rejectWithValue})=>{
    try{
        const {data}=await axios.post('/api/v1/logout',null,{withCredentials:true})

        return data;

    }catch(error)
    {
        return rejectWithValue(error?.response?.data||"Logout failed")
    }
})

//Update Profile
export const updateProfile=createAsyncThunk('user/updateProfile',async(userData,{rejectWithValue})=>{
    try{
          const config={
            headers:{
                'Content-Type':'multipart/form-data'
            }
          }

          const response=await axios.put('/api/v1/profile/update',userData,config)

        //   console.log("Update Data",response)

          return response.data
    }catch(error)
    {
        return rejectWithValue(error?.response?.data||"Profile update failed please try again letter")
    }
})

//Update Password
export const updatePassword=createAsyncThunk('user/updatePassword',async(form,{rejectWithValue})=>{
    try{
          const config={
            headers:{
                'Content-Type':'application/json'
            }
          }

          const response=await axios.put('/api/v1/password/update',form,config)

        //   console.log("Update password",response)

          return response.data
    }catch(error)
    {
        return rejectWithValue(error?.response?.data||"Password update failed please try again letter")
    }
})

//Forgot Password
export const forgotPassword=createAsyncThunk('user/forgotPassword',async(email,{rejectWithValue})=>{
    try{
          const config={
            headers:{
                'Content-Type':'application/json'
            }
          }
        //   console.log("email",email)

          const response=await axios.post('/api/v1/password/forgot',email,config)

        //   console.log("forgot password",response)

          return response.data
    }catch(error)
    {
        // console.log("error",error)
        return rejectWithValue(error?.response?.data||"Password forgot failed please try again letter")
    }
})




//Reset Password
export const resetPassword=createAsyncThunk('user/resetPassword',async({token,userData},{rejectWithValue})=>{
    try{
          const config={
            headers:{
                'Content-Type':'application/json'
            }
          }
        //   console.log("email",email)

          const response=await axios.post(`/api/v1/reset/${token}`,userData,config)

        //   console.log("reset password",response)

          return response.data
    }catch(error)
    {
        console.log("reset password error",error)
        return rejectWithValue(error?.response?.data||"Password reset failed please try again letter")
    }
})




const userSlice=createSlice({
    name:'user',
    initialState:{
        user:null,
        loading:false,
        error:null,
        success:false,
        isAuthenticated:false,
        message:null

    },

    reducers:{
        removeErrors:(state)=>{
           state.error=null
        },
        removeSuccess:(state)=>{
            state.success=false
        },
        removeMessage:(state)=>{
            state.message=null
        }

    },
    extraReducers:(builder)=>{
        builder

        //register
        .addCase(register.pending,(state)=>{
            state.loading=true
            state.error=null
        })
        .addCase(register.fulfilled,(state,action)=>{
            state.loading=false
            state.error=null
            state.success=action?.payload?.success
            state.user=action?.payload?.user || null
            state.isAuthenticated=Boolean(action?.payload?.user)
        })
        .addCase(register.rejected,(state,action)=>{
            // console.log("error ",action)
            state.loading=false
            state.error=action?.payload?.message ||"Registration failed please try again letter "
            state.user=null
            state.isAuthenticated=false
        })



        //login
        .addCase(login.pending,(state)=>{
            state.loading=true
            state.error=null
        })
        .addCase(login.fulfilled,(state,action)=>{
            state.loading=false
            state.error=null
            state.success=action?.payload?.success 
            state.user=action?.payload?.user ||null
            state.isAuthenticated=Boolean(action?.payload?.user)
            // console.log("state.user",state.user)
        })
        .addCase(login.rejected,(state,action)=>{
            // console.log("error ",action)
            state.loading=false
            state.error=action?.payload?.message || "Login Failed please try again letter"
            state.user=null
            state.isAuthenticated=false
        })


        //get user profile
        .addCase(loadUser.pending,(state)=>{
            state.loading=true
            state.error=null
        })
        .addCase(loadUser.fulfilled,(state,action)=>{
            state.loading=false
            state.error=null
            // state.success=action?.payload?.success 
            state.user=action?.payload?.user ||null
            state.isAuthenticated=Boolean(action?.payload?.user)
            // console.log("state.user",state.user)
        })
        .addCase(loadUser.rejected,(state,action)=>{
            // console.log("error ",action)
            state.loading=false
            state.error=action?.payload?.message || "Failed to load user "
            state.user=null
            state.isAuthenticated=false
        })





        //log out user
        .addCase(logout.pending,(state)=>{
            state.loading=true
            state.error=null
        })
        .addCase(logout.fulfilled,(state,action)=>{
            state.loading=false
            state.error=null
            // state.success=action?.payload?.success 
            state.user=null
            state.isAuthenticated=false
            // console.log("state.user",state.user)
        })
        .addCase(logout.rejected,(state,action)=>{
            // console.log("error ",action)
            state.loading=false
            state.error=action?.payload?.message || "Logout failed "
            // state.user=null
            // state.isAuthenticated=false
        })



        //update-profile
        .addCase(updateProfile.pending,(state)=>{
            state.loading=true
            state.error=null
        })
        .addCase(updateProfile.fulfilled,(state,action)=>{
            state.loading=false
            state.error=null
            state.success=action?.payload?.success 
            state.user=action?.payload?.user ||null
            // state.isAuthenticated=Boolean(action?.payload?.user)
            // console.log("state.user",state.user)
        })
        .addCase(updateProfile.rejected,(state,action)=>{
            // console.log("error ",action)
            state.loading=false
            state.error=action?.payload?.message || "update profile Failed please try again letter"
            // state.user=null
            // state.isAuthenticated=false
        })



        //update-password
        .addCase(updatePassword.pending,(state)=>{
            state.loading=true
            state.error=null
        })
        .addCase(updatePassword.fulfilled,(state,action)=>{
            state.loading=false
            state.error=null
            state.success=action?.payload?.success 
            // state.user=action?.payload?.user ||null
            // state.isAuthenticated=Boolean(action?.payload?.user)
            // console.log("state.user",state.user)
        })
        .addCase(updatePassword.rejected,(state,action)=>{
            // console.log("error ",action)
            state.loading=false
            state.error=action?.payload?.message || "update Password Failed please try again letter"
            // console.log("action ",action?.payload)
            // state.user=null
            // state.isAuthenticated=false
        })




        //forgot-password
        .addCase(forgotPassword.pending,(state)=>{
            state.loading=true
            state.error=null
        })
        .addCase(forgotPassword.fulfilled,(state,action)=>{
            state.loading=false
            state.error=null
            state.success=action?.payload?.success 
            state.message=action?.payload?.message

            // state.user=action?.payload?.user ||null
            // state.isAuthenticated=Boolean(action?.payload?.user)
            // console.log("state.user",state.user)
        })
        .addCase(forgotPassword.rejected,(state,action)=>{
            // console.log("error ",action)
            state.loading=false
            state.error=action?.payload?.message || "Forgot Password Failed please try again letter"
            // console.log("action ",action?.payload)
            // state.user=null
            // state.isAuthenticated=false
        })



         //reset Password
        .addCase(resetPassword.pending,(state)=>{
            state.loading=true
            state.error=null
        })
        .addCase(resetPassword.fulfilled,(state,action)=>{
            state.loading=false
            state.error=null
            state.isAuthenticated=false
            state.success=action?.payload?.success 
            state.message=action?.payload?.message

            // state.user=action?.payload?.user ||null
            // state.isAuthenticated=Boolean(action?.payload?.user)
            // console.log("state.user",state.user)
        })
        .addCase(resetPassword.rejected,(state,action)=>{
            // console.log("error ",action)
            state.loading=false
            state.error=action?.payload?.message || "Reset Password Failed please try again letter"
            // console.log("action ",action?.payload)
            // state.user=null
            // state.isAuthenticated=false
        })


    }
})


export const {removeErrors,removeSuccess,removeMessage}=userSlice.actions;

export default userSlice.reducer;