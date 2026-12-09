import express from "express";
import connectDB from "./config/db.js"
import authRoutes from "./routes/authRoutes.js";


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


const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server is running is ${PORT}`);
});