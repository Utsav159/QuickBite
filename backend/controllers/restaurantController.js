import Restaurant from '../models/Restaurant.js';

// Get all active restaurants with optional search filters
export const getRestaurants = async (req, res) => {
  try {
    const keyword = req.query.keyword
      ? {
          name: {
            $regex: req.query.keyword,
            $options: 'i',
          },
        }
      : {};

    const restaurants = await Restaurant.find({ ...keyword, isActive: true });
    res.json(restaurants);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single restaurant detail
export const getRestaurantById = async (req, res) => {
  try {
    const restaurant = await Restaurant.findById(req.params.id);
    if (restaurant) {
      res.json(restaurant);
    } else {
      res.status(404).json({ message: 'Restaurant not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create a restaurant (Admin)
export const createRestaurant = async (req, res) => {
  const { name, description, cuisine, street, city, state, postalCode, logo, banner, timing } = req.body;

  try {
    const restaurant = new Restaurant({
      name,
      description,
      cuisine: cuisine ? cuisine.split(',').map(c => c.trim()) : [],
      address: { street, city, state, postalCode },
      logo,
      banner,
      timing
    });

    const createdRestaurant = await restaurant.save();
    res.status(201).json(createdRestaurant);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update restaurant (Admin)
export const updateRestaurant = async (req, res) => {
  const { name, description, cuisine, street, city, state, postalCode, logo, banner, timing, isActive, isFeatured } = req.body;

  try {
    const restaurant = await Restaurant.findById(req.params.id);

    if (restaurant) {
      restaurant.name = name || restaurant.name;
      restaurant.description = description || restaurant.description;
      if (cuisine) {
        restaurant.cuisine = cuisine.split(',').map(c => c.trim());
      }
      if (street || city || state || postalCode) {
        restaurant.address.street = street || restaurant.address.street;
        restaurant.address.city = city || restaurant.address.city;
        restaurant.address.state = state || restaurant.address.state;
        restaurant.address.postalCode = postalCode || restaurant.address.postalCode;
      }
      restaurant.logo = logo || restaurant.logo;
      restaurant.banner = banner || restaurant.banner;
      restaurant.timing = timing || restaurant.timing;
      restaurant.isActive = isActive !== undefined ? isActive : restaurant.isActive;
      restaurant.isFeatured = isFeatured !== undefined ? isFeatured : restaurant.isFeatured;

      const updatedRestaurant = await restaurant.save();
      res.json(updatedRestaurant);
    } else {
      res.status(404).json({ message: 'Restaurant not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete restaurant (Admin)
export const deleteRestaurant = async (req, res) => {
  try {
    const restaurant = await Restaurant.findById(req.params.id);

    if (restaurant) {
      await restaurant.deleteOne();
      res.json({ message: 'Restaurant removed' });
    } else {
      res.status(404).json({ message: 'Restaurant not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
