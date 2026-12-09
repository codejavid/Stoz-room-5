import mongoose from 'mongoose';

const connectDB = async () => {
    try{

        const conn = await mongoose.connect("mongodb://127.0.0.1:27017/ecom");
        console.log(`MongoDb Conneted ${conn.connection.host}`)

    }catch(error){
        console.log("error");
    }
}

export default connectDB;