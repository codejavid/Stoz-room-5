import express from "express";
import connectDB from "./config/db.js"
import authRoutes from "./routes/authRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import dotenv from "dotenv";
import cors from "cors";


dotenv.config();

connectDB();

const app = express();

// Middleware
app.use(cors({
  origin: 'http://localhost:5173' // Replace with your frontend's port
}));

app.use(express.json());

app.get("/health", (req, res) => {
    res.json({
        msg:"Hello"
    })
})

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);


const PORT = process.env.PORT;

app.listen(PORT, () => {
    console.log(`Server is running is ${PORT}`);
});