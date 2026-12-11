import Product from "../models/Product.js";


// desc get all the products
// @route GET /api/products

export const getProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// desc create a product (admin only)
// @route POST /api/products 

export const createProduct = async (req, res) => {
  try {

    const {name,price, description, image, category, stock} = req.body;

    const product = new Product({
        name, 
        price, 
        description,
        image, 
        category,
        stock
    })

    const createdProduct = await product.save();

    res.status(201).json(createdProduct);
    
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
