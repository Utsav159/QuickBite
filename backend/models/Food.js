import mongoose from 'mongoose';

const foodSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  image: { type: String, default: 'https://via.placeholder.com/300' },
  category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
  restaurant: { type: mongoose.Schema.Types.ObjectId, ref: 'Restaurant', required: true },
  rating: { type: Number, default: 0 },
  ratingCount: { type: Number, default: 0 },
  isVegetarian: { type: Boolean, default: false },
  isAvailable: { type: Boolean, default: true }
}, {
  timestamps: true
});

const Food = mongoose.model('Food', foodSchema);
export default Food;
