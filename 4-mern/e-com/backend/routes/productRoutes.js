import express from "express";
import {getProducts,createProduct, upadteProduct, deleteProduct} from "../controllers/productController.js";
import {protect, admin} from "../middleware/authMiddleware.js"

const router = express.Router();

router.get("/",getProducts);
router.post("/",protect,admin,createProduct);
router.put("/:id",protect,admin,upadteProduct);
router.delete("/:id",protect,admin,deleteProduct);

export default router;