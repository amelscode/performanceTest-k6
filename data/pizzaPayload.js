export function getPizzaRequestPayload() {
  return JSON.stringify({
    maxCaloriesPerSlice: 500,
    mustBeVegetarian: false,
    excludedIngredients: ['anchovies'],
    excludedTools: [],
    minNumberOfToppings: 2,
    maxNumberOfToppings: 5,
  });
}

export function getRatingPayload(pizzaId, stars = 5) {
  return JSON.stringify({
    pizza_id: pizzaId,
    stars: stars,
  });
}
