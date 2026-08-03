import Order from '../models/Order.js';
import User from '../models/User.js';

// Create a new order
export const createOrder = async (req, res) => {
  const { restaurant, items, deliveryAddress, totalAmount, grandTotal, paymentMethod } = req.body;

  if (items && items.length === 0) {
    return res.status(400).json({ message: 'No order items' });
  }

  try {
    const order = new Order({
      user: req.user._id,
      restaurant,
      items,
      deliveryAddress,
      totalAmount,
      grandTotal,
      paymentMethod,
      paymentStatus: paymentMethod === 'card' ? 'paid' : 'pending' // Simulating card payment success automatically for simplicity
    });

    const createdOrder = await order.save();

    // Trigger notification to socket.io rooms if needed
    const io = req.app.get('io');
    if (io) {
      // Notify admin / restaurant that order is placed
      io.to('admin_room').emit('newOrder', createdOrder);
    }

    res.status(201).json(createdOrder);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get current user's order history
export const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .populate('restaurant')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get order details
export const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('user', 'name email phone')
      .populate('restaurant')
      .populate('deliveryPartner', 'name phone');

    if (order) {
      // Authorize access
      const isOwner = order.user._id.toString() === req.user._id.toString();
      const isAdmin = req.user.role === 'admin';
      const isDelivery = req.user.role === 'delivery';

      if (isOwner || isAdmin || isDelivery) {
        res.json(order);
      } else {
        res.status(403).json({ message: 'Not authorized to view this order' });
      }
    } else {
      res.status(404).json({ message: 'Order not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update order status (Admin / Delivery)
export const updateOrderStatus = async (req, res) => {
  const { status, deliveryPartnerId } = req.body;

  try {
    const order = await Order.findById(req.params.id);

    if (order) {
      if (status) order.status = status;
      if (deliveryPartnerId) order.deliveryPartner = deliveryPartnerId;

      // Handle delivery status completion
      if (status === 'delivered') {
        order.paymentStatus = 'paid';
      }

      const updatedOrder = await order.save();

      // Emit status update through Socket.IO for real-time tracking
      const io = req.app.get('io');
      if (io) {
        io.to(order._id.toString()).emit('orderStatusUpdate', {
          orderId: order._id,
          status: order.status,
          deliveryPartner: order.deliveryPartner
        });
      }

      res.json(updatedOrder);
    } else {
      res.status(404).json({ message: 'Order not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all orders (Admin)
export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find({})
      .populate('user', 'name')
      .populate('restaurant', 'name')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get assigned orders (Delivery Partner)
export const getDeliveryOrders = async (req, res) => {
  try {
    // Return orders assigned to this partner, or unclaimed orders out for delivery
    const orders = await Order.find({
      $or: [
        { deliveryPartner: req.user._id },
        { status: 'preparing', deliveryPartner: { $exists: false } },
        { status: 'placed', deliveryPartner: { $exists: false } }
      ]
    }).populate('restaurant').populate('user', 'name phone');

    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Accept / Reject / Update Delivery Status
export const acceptDeliveryJob = async (req, res) => {
  const { action } = req.body; // 'accept' or 'reject' or 'update'

  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    if (action === 'accept') {
      order.deliveryPartner = req.user._id;
      order.status = 'preparing'; // update stage
      await order.save();
    } else if (action === 'out_for_delivery') {
      order.status = 'out_for_delivery';
      await order.save();
    } else if (action === 'delivered') {
      order.status = 'delivered';
      order.paymentStatus = 'paid';
      await order.save();
    }

    // socket notify
    const io = req.app.get('io');
    if (io) {
      io.to(order._id.toString()).emit('orderStatusUpdate', order);
    }

    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
