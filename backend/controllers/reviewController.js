import Review from '../models/Review.js';
import Restaurant from '../models/Restaurant.js';
import Food from '../models/Food.js';

// Add review and recalculate rating
export const addReview = async (req, res) => {
  const { restaurantId, foodId, rating, comment } = req.body;

  try {
    const review = new Review({
      user: req.user._id,
      restaurant: restaurantId,
      food: foodId,
      rating,
      comment
    });

    const createdReview = await review.save();

    // Recalculate Restaurant Rating
    const restaurantReviews = await Review.find({ restaurant: restaurantId });
    const restaurantRatingCount = restaurantReviews.length;
    const restaurantAvgRating = restaurantReviews.reduce((sum, r) => sum + r.rating, 0) / restaurantRatingCount;

    await Restaurant.findByIdAndUpdate(restaurantId, {
      rating: restaurantAvgRating.toFixed(1),
      ratingCount: restaurantRatingCount
    });

    // If review was on food item, recalculate food rating
    if (foodId) {
      const foodReviews = await Review.find({ food: foodId });
      const foodRatingCount = foodReviews.length;
      const foodAvgRating = foodReviews.reduce((sum, r) => sum + r.rating, 0) / foodRatingCount;

      await Food.findByIdAndUpdate(foodId, {
        rating: foodAvgRating.toFixed(1),
        ratingCount: foodRatingCount
      });
    }

    res.status(201).json(createdReview);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get reviews for restaurant
export const getRestaurantReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ restaurant: req.params.restaurantId })
      .populate('user', 'name')
      .sort({ createdAt: -1 });
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
