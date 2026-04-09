// server/foods.js

// This class acts as an in-memory singleton mock database.
// It stores food items and provides a method to get all foods.
class FoodDB {
  constructor() {
    // Ensure only one instance exists
    if (!FoodDB.instance) {
      this.foods = [
        { id: 1, name: "Pizza", price: 12.99 },
        { id: 2, name: "Burger", price: 9.99 },
        { id: 3, name: "Pasta", price: 11.49 },
        { id: 4, name: "Salad", price: 7.99 },
        { id: 5, name: "Tacos", price: 10.25 }
      ];

      FoodDB.instance = this;
    }

    return FoodDB.instance;
  }

  // Return all food items
  getAll() {
    return this.foods;
  }
}

// Export a single shared instance
const instance = new FoodDB();
Object.freeze(instance);

module.exports = instance;