import Order from '../models/Order.js';
import User from '../models/User.js';
import Restaurant from '../models/Restaurant.js';
import Food from '../models/Food.js';

// Get admin dashboard analytical reports
export const getDashboardAnalytics = async (req, res) => {
  try {
    const totalUsersCount = await User.countDocuments({});
    const totalOrdersCount = await Order.countDocuments({});
    const totalRestaurantsCount = await Restaurant.countDocuments({});
    const totalFoodsCount = await Food.countDocuments({});

    // Calculate total revenue
    const deliveredOrders = await Order.find({ paymentStatus: 'paid' });
    const totalRevenue = deliveredOrders.reduce((sum, order) => sum + order.grandTotal, 0);

    // Sales group by day (simple aggregate simulation or mongoose aggregate)
    const salesPipeline = await Order.aggregate([
      { $match: { paymentStatus: 'paid' } },
      {
        $group: {
          _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
          totalSales: { $sum: "$grandTotal" },
          count: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } },
      { $limit: 10 }
    ]);

    // Order status count
    const statusPipeline = await Order.aggregate([
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 }
        }
      }
    ]);

    res.json({
      summary: {
        users: totalUsersCount,
        orders: totalOrdersCount,
        restaurants: totalRestaurantsCount,
        foods: totalFoodsCount,
        revenue: totalRevenue
      },
      salesTrend: salesPipeline,
      statusBreakdown: statusPipeline
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all users in database (Admin)
export const getUsers = async (req, res) => {
  try {
    const users = await User.find({}).select('-password');
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update user details or role (Admin)
export const updateUserRole = async (req, res) => {
  const { role } = req.body;
  try {
    const user = await User.findById(req.params.id);
    if (user) {
      user.role = role || user.role;
      const updatedUser = await user.save();
      res.json(updatedUser);
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
