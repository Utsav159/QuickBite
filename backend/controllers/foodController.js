import Food from '../models/Food.js';

// Get foods list with filters (category, restaurant, vegetarian, keyword)
export const getFoods = async (req, res) => {
  const { category, restaurant, isVegetarian, keyword } = req.query;
  let query = { isAvailable: true };

  if (category) query.category = category;
  if (restaurant) query.restaurant = restaurant;
  if (isVegetarian !== undefined) query.isVegetarian = isVegetarian === 'true';
  if (keyword) {
    query.name = { $regex: keyword, $options: 'i' };
  }

  try {
    const foods = await Food.find(query).populate('category').populate('restaurant');
    res.json(foods);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single food by ID
export const getFoodById = async (req, res) => {
  try {
    const food = await Food.findById(req.params.id).populate('category').populate('restaurant');
    if (food) {
      res.json(food);
    } else {
      res.status(404).json({ message: 'Food item not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create food item (Admin)
export const createFood = async (req, res) => {
  const { name, description, price, image, category, restaurant, isVegetarian } = req.body;

  try {
    const food = new Food({
      name,
      description,
      price,
      image,
      category,
      restaurant,
      isVegetarian
    });

    const createdFood = await food.save();
    res.status(201).json(createdFood);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update food item (Admin)
export const updateFood = async (req, res) => {
  const { name, description, price, image, category, restaurant, isVegetarian, isAvailable } = req.body;

  try {
    const food = await Food.findById(req.params.id);

    if (food) {
      food.name = name || food.name;
      food.description = description || food.description;
      food.price = price !== undefined ? price : food.price;
      food.image = image || food.image;
      food.category = category || food.category;
      food.restaurant = restaurant || food.restaurant;
      food.isVegetarian = isVegetarian !== undefined ? isVegetarian : food.isVegetarian;
      food.isAvailable = isAvailable !== undefined ? isAvailable : food.isAvailable;

      const updatedFood = await food.save();
      res.json(updatedFood);
    } else {
      res.status(404).json({ message: 'Food item not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete food item (Admin)
export const deleteFood = async (req, res) => {
  try {
    const food = await Food.findById(req.params.id);

    if (food) {
      await food.deleteOne();
      res.json({ message: 'Food item removed' });
    } else {
      res.status(404).json({ message: 'Food item not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
