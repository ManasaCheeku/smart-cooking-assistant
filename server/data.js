const meals = [
  {
    id: 1,
    name: 'Pancakes',
    type: 'Breakfast',
    diets: ['Vegetarian'],
    allergens: ['Milk', 'Egg', 'Gluten'],
    preferences: ['Balanced Diet'],
    ingredients: ['flour', 'milk', 'eggs', 'sugar', 'butter', 'baking powder'],
    cost: 50,
    prepTime: 20,
    steps: ['Mix dry ingredients.', 'Whisk wet ingredients and combine.', 'Cook on a buttered skillet until bubbly, then flip.']
  },
  {
    id: 2,
    name: 'Bacon and Eggs',
    type: 'Breakfast',
    diets: ['Non-Vegetarian'],
    allergens: ['Egg'],
    preferences: ['High Protein'],
    ingredients: ['bacon', 'eggs', 'salt', 'pepper'],
    cost: 120,
    prepTime: 15,
    steps: ['Fry bacon in a pan until crispy.', 'Fry eggs in the bacon fat.', 'Season and serve.']
  },
  {
    id: 3,
    name: 'Avocado Toast',
    type: 'Breakfast',
    diets: ['Vegan', 'Vegetarian', 'Jain'],
    allergens: ['Gluten'],
    preferences: ['Balanced Diet', 'Weight Loss'],
    ingredients: ['bread', 'avocado', 'lemon juice', 'salt', 'pepper', 'chili flakes'],
    cost: 80,
    prepTime: 10,
    steps: ['Toast the bread.', 'Mash avocado with lemon juice, salt, and pepper.', 'Spread on toast and top with chili flakes.']
  },
  {
    id: 4,
    name: 'Chicken Salad',
    type: 'Lunch',
    diets: ['Non-Vegetarian'],
    allergens: [],
    preferences: ['High Protein', 'Weight Loss'],
    ingredients: ['chicken breast', 'lettuce', 'tomatoes', 'cucumber', 'olive oil', 'salt', 'pepper'],
    cost: 150,
    prepTime: 20,
    steps: ['Grill chicken breast and slice.', 'Chop vegetables.', 'Toss together with olive oil, salt, and pepper.']
  },
  {
    id: 5,
    name: 'Jain Lentil Soup',
    type: 'Lunch',
    diets: ['Jain', 'Vegan', 'Vegetarian'],
    allergens: [],
    preferences: ['High Protein', 'Weight Loss'],
    ingredients: ['lentils', 'tomatoes', 'celery', 'vegetable broth', 'cumin'],
    cost: 60,
    prepTime: 30,
    steps: ['Boil lentils with chopped celery and tomatoes.', 'Add vegetable broth and cumin.', 'Simmer until lentils are tender.']
  },
  {
    id: 6,
    name: 'Vegetable Stir-fry',
    type: 'Dinner',
    diets: ['Vegan', 'Vegetarian'],
    allergens: ['Gluten'], // Soy sauce has gluten
    preferences: ['Vegetables Only', 'Weight Loss'],
    ingredients: ['broccoli', 'bell peppers', 'carrots', 'soy sauce', 'ginger', 'garlic', 'rice'],
    cost: 90,
    prepTime: 25,
    steps: ['Cook rice.', 'Sauté vegetables with ginger and garlic.', 'Add soy sauce and serve over rice.']
  },
  {
    id: 7,
    name: 'Grilled Salmon',
    type: 'Dinner',
    diets: ['Non-Vegetarian'],
    allergens: ['Seafood'],
    preferences: ['High Protein'],
    ingredients: ['salmon fillet', 'lemon', 'olive oil', 'asparagus', 'salt', 'pepper'],
    cost: 300,
    prepTime: 25,
    steps: ['Marinate salmon in olive oil and lemon juice.', 'Grill salmon and asparagus.', 'Season and serve.']
  },
  {
    id: 8,
    name: 'Fruit Bowl',
    type: 'Snacks',
    diets: ['Vegan', 'Vegetarian', 'Jain'],
    allergens: [],
    preferences: ['Fruits Only', 'Weight Loss'],
    ingredients: ['banana', 'strawberries', 'apple', 'grapes'],
    cost: 70,
    prepTime: 5,
    steps: ['Wash and chop all fruits.', 'Mix in a bowl and serve chilled.']
  },
  {
    id: 9,
    name: 'Spaghetti Bolognese',
    type: 'Dinner',
    diets: ['Non-Vegetarian'],
    allergens: ['Gluten', 'Milk'],
    preferences: ['Balanced Diet'],
    ingredients: ['spaghetti', 'ground beef', 'tomato sauce', 'onion', 'garlic', 'parmesan cheese'],
    cost: 200,
    prepTime: 40,
    steps: ['Boil spaghetti.', 'Brown ground beef with onion and garlic.', 'Add tomato sauce and simmer. Serve over pasta with cheese.']
  },
  {
    id: 10,
    name: 'Caprese Salad',
    type: 'Snacks',
    diets: ['Vegetarian'],
    allergens: ['Milk'],
    preferences: ['Balanced Diet'],
    ingredients: ['tomatoes', 'mozzarella cheese', 'basil', 'balsamic glaze', 'olive oil'],
    cost: 110,
    prepTime: 10,
    steps: ['Slice tomatoes and mozzarella.', 'Layer with basil leaves.', 'Drizzle with olive oil and balsamic glaze.']
  },
  {
    id: 11,
    name: 'Jain Paneer Curry',
    type: 'Dinner',
    diets: ['Jain', 'Vegetarian'],
    allergens: ['Milk'],
    preferences: ['High Protein', 'Balanced Diet'],
    ingredients: ['paneer', 'tomatoes', 'cashews', 'cream', 'cumin', 'coriander powder'],
    cost: 160,
    prepTime: 30,
    steps: ['Blend tomatoes and cashews to a paste.', 'Cook the paste with spices.', 'Add paneer and cream, simmer for 5 minutes.']
  },
  {
    id: 12,
    name: 'Vegan Peanut Butter Smoothie',
    type: 'Breakfast',
    diets: ['Vegan', 'Vegetarian', 'Jain'],
    allergens: ['Peanut'],
    preferences: ['High Protein'],
    ingredients: ['almond milk', 'peanut butter', 'banana', 'chia seeds'],
    cost: 80,
    prepTime: 5,
    steps: ['Blend almond milk, peanut butter, and banana until smooth.', 'Top with chia seeds.']
  }
];

const substitutionsDb = [
  { original: 'milk', substitute: 'almond milk', reason: 'Vegan/Dairy-free alternative' },
  { original: 'butter', substitute: 'olive oil', reason: 'Vegan/Healthier alternative' },
  { original: 'soy sauce', substitute: 'coconut aminos', reason: 'Gluten-free alternative' },
  { original: 'eggs', substitute: 'flax egg', reason: 'Vegan alternative' },
  { original: 'chicken breast', substitute: 'tofu', reason: 'Vegetarian alternative' },
];

const ingredientCosts = {
  flour: 5, milk: 10, eggs: 10, sugar: 5, butter: 15, 'baking powder': 5,
  bacon: 50, salt: 2, pepper: 2, bread: 15, avocado: 40, 'lemon juice': 5,
  'chili flakes': 5, 'chicken breast': 100, lettuce: 10, tomatoes: 10,
  cucumber: 10, 'olive oil': 15, lentils: 20, carrots: 10, celery: 10,
  onion: 5, 'vegetable broth': 15, garlic: 5, broccoli: 20, 'bell peppers': 15,
  'soy sauce': 10, ginger: 5, rice: 10, 'salmon fillet': 200, lemon: 5,
  asparagus: 50, banana: 10, strawberries: 25, honey: 15, spaghetti: 20,
  'ground beef': 120, 'tomato sauce': 15, 'parmesan cheese': 30,
  'mozzarella cheese': 30, basil: 10, 'balsamic glaze': 15, apple: 15,
  grapes: 20, cumin: 5, paneer: 40, cashews: 30, cream: 20, 'coriander powder': 5,
  'almond milk': 20, 'peanut butter': 15, 'chia seeds': 10
};

module.exports = { meals, substitutionsDb, ingredientCosts };
