# FoodieExpress - Full-Stack MERN Food Delivery App

A premium, production-ready, feature-rich Food Delivery Web Application built using React, Node.js, Express, MongoDB, Tailwind CSS v4, and Redux Toolkit. It includes real-time order tracking using Socket.IO and Stripe payment simulations.

## Project Structure

```text
food-delivery-app/
├── backend/            # Express, Mongoose, Socket.IO, Stripe
│   ├── config/         # DB Connection
│   ├── controllers/    # API Logics (auth, foods, orders, reviews, payments, admin)
│   ├── middleware/     # Auth checks, error handling
│   ├── models/         # Mongoose Schemas (User, Food, Restaurant, Order, etc.)
│   ├── routes/         # Router mappings
│   ├── utils/          # Token utilities and Seeder scripts
│   ├── .env            # Local configurations
│   └── server.js       # Main server code
└── frontend/           # Vite, React, Tailwind CSS v4, Redux Toolkit, Framer Motion
    ├── src/
    │   ├── components/ # Reusable UI (Navbar, Footer, Cards, CartSidebar, Loader)
    │   ├── context/    # Dark/Light mode theme
    │   ├── pages/      # Views (Home, Restaurants, Checkout, OrderTracking, Dashboards)
    │   ├── redux/      # Store setup and auth/cart/restaurant/order slices
    │   └── main.jsx
    └── vite.config.js  # Tailwind and proxy rules configuration
```

## Running the Application

### 1. Prerequisites
- Install [Node.js](https://nodejs.org) (v18+ recommended)
- Have a local MongoDB instance running at `mongodb://localhost:27017/food_delivery` (or update MONGODB_URI in `backend/.env` with your MongoDB Atlas connection string).

### 2. Seed the Database
Populate initial categories, restaurants, foods, coupons, and demo users:
```bash
cd backend
node utils/seeder.js
```
*Note: This clears existing users/restaurants in the database and seeds clean mock data.*

### 3. Run the Backend API Server
Start the Express server on port 5000:
```bash
cd backend
npm run dev
```

### 4. Run the Frontend Dev Server
Start the Vite server on port 5173:
```bash
cd frontend
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

## Demo Persona Credentials (Pre-seeded)

Use these credentials to sign in and test different user flows:

- **Customer Account** (Order foods, apply coupons, simulate checkouts, track live):
  - Email: `user@foodie.com`
  - Password: `user123`

- **System Admin Console** (View sales statistics daily trends, manage orders, add food items, manage coupons):
  - Email: `admin@foodie.com`
  - Password: `admin123`

- **Delivery Partner Console** (Accept delivery tasks, trigger delivery workflows, view driver earnings history):
  - Email: `delivery@foodie.com`
  - Password: `delivery123`

## Technical Details

- **Tailwind CSS v4**: Built using the new `@tailwindcss/vite` plugin with custom theme parameters.
- **State Management**: Orchestrated via Redux Toolkit slices. Cart operations are synchronized with local storage.
- **Socket.IO Real-time Tracking**: When the Admin/Rider updates an order status, a socket message is broadcasted to the user's browser, updating the tracking step timeline instantly without requiring a page refresh.
- **Stripe Payments**: Simulates Stripe credit card authorization, falling back on development sandboxes when live keys are omitted.
