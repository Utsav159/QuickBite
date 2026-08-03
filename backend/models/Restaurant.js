import mongoose from 'mongoose';

const restaurantSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  cuisine: [{ type: String }],
  rating: { type: Number, default: 0 },
  ratingCount: { type: Number, default: 0 },
  logo: { type: String, default: 'https://via.placeholder.com/150' },
  banner: { type: String, default: 'https://via.placeholder.com/800x400' },
  address: {
    street: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String, required: true },
    postalCode: { type: String, required: true },
    coordinates: {
      lat: { type: Number, default: 12.9716 }, // default Bangalore
      lng: { type: Number, default: 77.5946 }
    }
  },
  timing: {
    opens: { type: String, default: '09:00 AM' },
    closes: { type: String, default: '10:00 PM' }
  },
  isFeatured: { type: Boolean, default: false },
  isActive: { type: Boolean, default: true }
}, {
  timestamps: true
});

const Restaurant = mongoose.model('Restaurant', restaurantSchema);
export default Restaurant;
