import mongoose from "mongoose";

const productSchema=new mongoose.Schema({
    name:{
        type:String,
        required:[true,"Please enter product name"], //[required or not,a message if user not give the field in this case it is name]
        trim:true,  //in use of trim if any space is having before name and after name then the space automaticly removed

    },
    description:{
        type:String,
        required:[true,'Please enter product description']
    },
    price:{
        type:Number,
        required:[true,'Please enter product price'],
        maxLength:[7,'prince can not exceed 7 digit'],

    },
    ratings:{
        type:Number,
        default:0,
    },
    images:[
        {
           public_id:{
            type:String,
            required:true,
           },
           url:{
            type:String,
            required:true,
           },

        }
    ],
    category:{
        type:String,
        required:[true,'Please enter product category'],
    },
    stock:{
        type:Number,
        required:[true,"Please enter product stock"],
        maxLength:[5,"stock can not be exceed 5 digit"],
        default:1
    },
    numOfReview:{
        type:Number,
        default:0
    },
    reviews:[
        {
            user:{
              type:mongoose.Schema.ObjectId,
              ref:"User",
              required:true
            },
            name:{
                type:String,
                required:true,
            },
            rating:{
                type:Number,
                required:true,
            },
            comment:{
                type:String,
                required:true,
            }
        }
    ],
    user:{
       type:mongoose.Schema.ObjectId,
       ref:"User",
       required:true
    },
    createdAt:{
        type:Date,
        default:Date.now
    }
})


export default mongoose.model("Product",productSchema)
//in the uppler line model name is Product but in collection the name is "products"