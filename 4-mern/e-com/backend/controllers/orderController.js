import Order from "../models/Order.js";

// @desc create new order
// @route Post /api/order

export const createOrder = async (req, res) => {
  try {
    const { orderItems, totalPrice, shippingAddress } = req.body;

    if (orderItems && orderItems.length === 0) {
      res.status(400).json({ message: "No order items" });
      return;
    }

    const order = new Order({
      user: req.user._id,
      orderItems,
      totalPrice,
      shippingAddress,
    });

    const createOrder = await order.save();

    res.status(201).json(createOrder);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Get my Order
// @route get /api/orders/myOrders

export const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      user: req.user._id,
    });

    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Get Order by id
// @route get /api/orders/:id

export const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate(
      "user",
      "name email",
    );

    if (order) {
      res.json(order);
    } else {
      res.status(404).json({ message: "Order not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Get all order (only admin)
// @route get /api/orders

export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find({}).populate("user", "name email");

    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Get all order (only admin)
// @route get /api/orders/:id/status

export const updateOrderStatus = async (req, res) => {
  try {

    const { status } = req.body;

    console.log(req.params);

    const order = await Order.findById(req.params.id);

    if(order){
        order.status = status;

        const updateOrder = await order.save();

        res.json(updateOrder);
    }else{

        res.status(404).json({message:"Order not found"});
    }
    
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
