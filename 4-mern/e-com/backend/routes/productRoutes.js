import express from "express";
import {getProducts,createProduct} from "../controllers/productController.js";
import {protect} from "../middleware/authMiddleware.js"

const router = express.Router();

router.get("/",protect,getProducts);
router.post("/", createProduct);

export default router;