import express from "express";
import mongoose from 'mongoose';


const connectDB = async () => {
    try{

        const conn = await mongoose.connect("mongodb://127.0.0.1:27017");
        console.log(`MongoDb Conneted ${conn.connection.host}`)

    }catch(error){
        console.log("error");
    }
}

connectDB();


const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    }
})

const app = express();

app.get("/health", (req, res) => {
    res.json({
        msg:"Hello"
    })
})

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server is running is ${PORT}`);
});