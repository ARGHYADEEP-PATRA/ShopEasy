import mongoose from "mongoose";

export const connectMongoDB=()=>
{
mongoose.connect(process.env.DB_URI).
then((data)=>
    {
         console.log(`mongodb connected with server ${data.connection.host}`)
    }
)
}
 