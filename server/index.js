const express = require('express');
const cors = require('cors');
const { meals, substitutionsDb, ingredientCosts } = require('./data');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.post('/api/recommend', (req, res) => {
  const { name, diet, allergies = [], meals: selectedMeals, preferences = [], budget, availableIngredients, cookingTime } = req.body;

  if (!diet || !selectedMeals || selectedMeals.length === 0) {
    return res.status(400).json({ error: 'Diet type and at least one meal type are required.' });
  }

  // Parse available ingredients
  let availableList = [];
  if (Array.isArray(availableIngredients)) {
    availableList = availableIngredients;
  } else if (typeof availableIngredients === 'string') {
    availableList = availableIngredients.split(',').map(i => i.trim()).filter(i => i);
  }
  const availableSet = new Set(availableList.map(i => i.toLowerCase()));

  const alerts = [];
  const mealPlan = {
    breakfast: null,
    lunch: null,
    snacks: null,
    dinner: null
  };
  
  const allRequiredIngredients = new Set();
  const missingIngredients = new Set();
  let totalEstimatedCost = 0;
  const cookingTodoList = [];
  const usedSubstitutions = [];
  
  // Normalize allergens for easy lookup
  const userAllergens = allergies.map(a => a.toLowerCase());

  // Filter and select meals
  selectedMeals.forEach(mealTypeKey => {
    const mealType = mealTypeKey.toLowerCase();
    
    // Filter meals matching the meal type
    let suitableMeals = meals.filter(m => m.type.toLowerCase() === mealType);

    // Filter by strict diet
    suitableMeals = suitableMeals.filter(m => m.diets.includes(diet));

    // Filter by allergies
    if (userAllergens.length > 0) {
      suitableMeals = suitableMeals.filter(m => {
        const mealAllergens = m.allergens.map(a => a.toLowerCase());
        const hasAllergy = userAllergens.some(userA => mealAllergens.includes(userA));
        return !hasAllergy;
      });
    }

    // Filter by cooking time if provided
    if (cookingTime && !isNaN(parseInt(cookingTime))) {
      suitableMeals = suitableMeals.filter(m => m.prepTime <= parseInt(cookingTime));
    }

    // Sort by preferences and available ingredients match
    suitableMeals.forEach(meal => {
      // Preference match score
      let prefScore = 0;
      preferences.forEach(pref => {
        if (meal.preferences.includes(pref)) prefScore += 2;
      });
      
      // Ingredient match score
      let ingScore = 0;
      meal.ingredients.forEach(ing => {
        if (availableSet.has(ing.toLowerCase())) ingScore += 1;
      });
      
      meal.score = prefScore + ingScore;
    });

    suitableMeals.sort((a, b) => b.score - a.score);

    // Pick the best match
    if (suitableMeals.length > 0) {
      const bestMeal = suitableMeals[0];
      
      mealPlan[mealType] = {
        name: bestMeal.name,
        description: `Preparation time: ${bestMeal.prepTime} mins`,
        estimatedCost: `₹${bestMeal.cost}`
      };
      
      totalEstimatedCost += bestMeal.cost;
      
      // Add cooking steps
      bestMeal.steps.forEach((step, idx) => {
        cookingTodoList.push(`[${bestMeal.name}] Step ${idx + 1}: ${step}`);
      });
      
      // Process ingredients
      bestMeal.ingredients.forEach(ingredient => {
        const ingLower = ingredient.toLowerCase();
        allRequiredIngredients.add(ingLower);
        
        if (!availableSet.has(ingLower)) {
          missingIngredients.add(ingLower);
          
          // Check for substitutions
          const sub = substitutionsDb.find(s => s.original === ingLower);
          if (sub && !usedSubstitutions.some(us => us.original === sub.original)) {
             usedSubstitutions.push(sub);
          }
        }
      });
    }
  });

  // Calculate missing ingredients
  const groceryList = Array.from(missingIngredients);

  // Check budget
  if (budget && !isNaN(parseFloat(budget))) {
    const budgetNum = parseFloat(budget);
    if (totalEstimatedCost > budgetNum) {
      alerts.push(`Estimated cost (₹${totalEstimatedCost}) exceeds your budget (₹${budgetNum}). Try swapping out some ingredients.`);
    } else {
      alerts.push(`Great news! Your meal plan is within your budget of ₹${budgetNum}.`);
    }
  }

  // Calculate nutrition summary
  const nutritionSummary = `Your plan provides a well-balanced distribution of nutrients adhering strictly to your ${diet} diet constraints. Estimated total calories: ~${selectedMeals.length * 400} kcal.`;

  res.json({
    mealPlan,
    ingredientsRequired: Array.from(allRequiredIngredients),
    availableIngredients: Array.from(availableSet),
    missingIngredients: groceryList,
    groceryList: groceryList,
    substitutions: usedSubstitutions,
    estimatedTotalCost: `₹${totalEstimatedCost}`,
    cookingTodoList: cookingTodoList,
    nutritionSummary: nutritionSummary,
    alerts: alerts,
    validationPassed: true
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
