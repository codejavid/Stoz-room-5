import express from "express";
import connectDB from "./config/db.js"
import authRoutes from "./routes/authRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import dotenv from "dotenv";


dotenv.config();



connectDB();



const app = express();

// Middleware
app.use(express.json());

app.get("/health", (req, res) => {
    res.json({
        msg:"Hello"
    })
})

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);


const PORT = process.env.PORT;

app.listen(PORT, () => {
    console.log(`Server is running is ${PORT}`);
});