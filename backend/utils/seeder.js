import dotenv from 'dotenv';
import connectDB from '../config/db.js';
import User from '../models/User.js';
import Restaurant from '../models/Restaurant.js';
import Category from '../models/Category.js';
import Food from '../models/Food.js';
import Coupon from '../models/Coupon.js';

dotenv.config();

const seedData = async () => {
  try {
    await connectDB();

    // Clear existing data
    await User.deleteMany();
    await Restaurant.deleteMany();
    await Category.deleteMany();
    await Food.deleteMany();
    await Coupon.deleteMany();

    console.log('Database cleared.');

    // Seed Users
    const users = await User.create([
      {
        name: 'Demo Admin',
        email: 'admin@foodie.com',
        password: 'admin123',
        role: 'admin',
        isVerified: true,
      },
      {
        name: 'Demo User',
        email: 'user@foodie.com',
        password: 'user123',
        role: 'user',
        isVerified: true,
        addresses: [
          {
            title: 'Home',
            street: '123 Main St',
            city: 'Bangalore',
            state: 'Karnataka',
            postalCode: '560001',
            country: 'India',
            isDefault: true
          }
        ]
      },
      {
        name: 'Demo Delivery',
        email: 'delivery@foodie.com',
        password: 'delivery123',
        role: 'delivery',
        isVerified: true,
      }
    ]);

    console.log('Users seeded.');

    // Seed Categories
    const categories = await Category.create([
      {
        name: 'Pizza',
        image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&q=80',
        description: 'Cheesy and delicious pizzas'
      },
      {
        name: 'Burgers',
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80',
        description: 'Juicy craft burgers'
      },
      {
        name: 'Chinese',
        image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=400&q=80',
        description: 'Noodles, dimsums and more'
      },
      {
        name: 'Desserts',
        image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400&q=80',
        description: 'Cakes, waffles and sweet treats'
      },
      {
        name: 'Beverages',
        image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=400&q=80',
        description: 'Refreshing juices and milkshakes'
      }
    ]);

    console.log('Categories seeded.');

    // Seed Restaurants
    const restaurants = await Restaurant.create([
      {
        name: 'Pizza Palace',
        description: 'Authentic stone-baked woodfired pizzas and Italian sides.',
        cuisine: ['Pizza', 'Italian', 'Beverages'],
        rating: 4.5,
        ratingCount: 120,
        logo: 'https://images.unsplash.com/photo-1579758629938-03607ccdbaba?w=150&h=150&fit=crop&q=80',
        banner: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&h=400&fit=crop&q=80',
        address: {
          street: '45 Pizza Way, Indiranagar',
          city: 'Bangalore',
          state: 'Karnataka',
          postalCode: '560038'
        },
        timing: { opens: '11:00 AM', closes: '11:00 PM' },
        isFeatured: true
      },
      {
        name: 'Burger Bistro',
        description: 'Gourmet burgers, loaded fries and thick milkshakes.',
        cuisine: ['Burgers', 'Fast Food', 'Beverages'],
        rating: 4.2,
        ratingCount: 95,
        logo: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=150&h=150&fit=crop&q=80',
        banner: 'https://images.unsplash.com/photo-1498654896293-37aacf113fd9?w=800&h=400&fit=crop&q=80',
        address: {
          street: '12 Burger Lane, Koramangala',
          city: 'Bangalore',
          state: 'Karnataka',
          postalCode: '560034'
        },
        timing: { opens: '10:00 AM', closes: '10:00 PM' },
        isFeatured: true
      },
      {
        name: 'Lotus Garden',
        description: 'Delicious Chinese street-style noodles, dumplings and soups.',
        cuisine: ['Chinese', 'Asian'],
        rating: 4.0,
        ratingCount: 64,
        logo: 'https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?w=150&h=150&fit=crop&q=80',
        banner: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?w=800&h=400&fit=crop&q=80',
        address: {
          street: '78 Lotus St, Whitefield',
          city: 'Bangalore',
          state: 'Karnataka',
          postalCode: '560066'
        },
        timing: { opens: '12:00 PM', closes: '10:30 PM' }
      }
    ]);

    console.log('Restaurants seeded.');

    // Seed Food Items
    const pizzaPalaceId = restaurants[0]._id;
    const burgerBistroId = restaurants[1]._id;
    const lotusGardenId = restaurants[2]._id;

    const pizzaCatId = categories[0]._id;
    const burgerCatId = categories[1]._id;
    const chineseCatId = categories[2]._id;
    const dessertCatId = categories[3]._id;
    const bevCatId = categories[4]._id;

    await Food.create([
      // Pizza Palace Foods
      {
        name: 'Margherita Pizza',
        description: 'Classic cheese and fresh basil tomato sauce pizza.',
        price: 249,
        image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=350&q=80',
        category: pizzaCatId,
        restaurant: pizzaPalaceId,
        rating: 4.6,
        ratingCount: 50,
        isVegetarian: true
      },
      {
        name: 'Farmhouse Pizza',
        description: 'Deluxe pizza loaded with mushrooms, onions, bell peppers, and fresh tomatoes.',
        price: 349,
        image: 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=350&q=80',
        category: pizzaCatId,
        restaurant: pizzaPalaceId,
        rating: 4.4,
        ratingCount: 38,
        isVegetarian: true
      },
      {
        name: 'Garlic Breadsticks',
        description: 'Freshly baked breadsticks seasoned with garlic butter and herbs.',
        price: 129,
        image: 'https://images.unsplash.com/photo-1544982503-9f984c14501a?w=350&q=80',
        category: pizzaCatId,
        restaurant: pizzaPalaceId,
        rating: 4.3,
        ratingCount: 22,
        isVegetarian: true
      },

      // Burger Bistro Foods
      {
        name: 'Classic Veggie Burger',
        description: 'Crispy veggie patty with lettuce, tomatoes, onions, and signature bistro sauce.',
        price: 149,
        image: 'https://images.unsplash.com/photo-1525059696034-4967a8e1dca2?w=350&q=80',
        category: burgerCatId,
        restaurant: burgerBistroId,
        rating: 4.2,
        ratingCount: 40,
        isVegetarian: true
      },
      {
        name: 'Loaded Cheese Fries',
        description: 'Golden French fries smothered in melted cheddar cheese sauce and chopped jalapenos.',
        price: 179,
        image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=350&q=80',
        category: burgerCatId,
        restaurant: burgerBistroId,
        rating: 4.5,
        ratingCount: 45,
        isVegetarian: true
      },
      {
        name: 'Chocolate Milkshake',
        description: 'Rich and creamy dark chocolate milkshake topped with whipped cream.',
        price: 119,
        image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=350&q=80',
        category: bevCatId,
        restaurant: burgerBistroId,
        rating: 4.6,
        ratingCount: 30,
        isVegetarian: true
      },

      // Lotus Garden Foods
      {
        name: 'Schezwan Hakka Noodles',
        description: 'Spicy stir-fried noodles with crisp fresh vegetables and fiery Schezwan sauce.',
        price: 189,
        image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=350&q=80',
        category: chineseCatId,
        restaurant: lotusGardenId,
        rating: 4.1,
        ratingCount: 29,
        isVegetarian: true
      },
      {
        name: 'Veg Steamed Momos',
        description: 'Steamed dumplings stuffed with seasoned vegetables, served with red chili dip.',
        price: 129,
        image: 'https://images.unsplash.com/photo-1625220194771-7ebedd0b70b9?w=350&q=80',
        category: chineseCatId,
        restaurant: lotusGardenId,
        rating: 4.3,
        ratingCount: 35,
        isVegetarian: true
      }
    ]);

    console.log('Food items seeded.');

    // Seed Coupons
    await Coupon.create([
      {
        code: 'WELCOME50',
        discountType: 'flat',
        discountAmount: 50,
        minPurchase: 199,
        expiryDate: new Date('2027-12-31'),
        isActive: true
      },
      {
        code: 'SUPER30',
        discountType: 'percentage',
        discountAmount: 30,
        minPurchase: 299,
        expiryDate: new Date('2027-12-31'),
        isActive: true
      }
    ]);

    console.log('Coupons seeded.');
    console.log('Database Seeding Completed Successfully.');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();
