import { CartItem } from "../types";

const API_URL = 'http://localhost:5001/api';

export const generateRecipeSuggestion = async (items: CartItem[]): Promise<string> => {
  const itemNames = items.map(item => item.name);

  if (itemNames.length === 0) {
    return Promise.resolve("Your cart is empty. Add some items to get recipe ideas!");
  }

  try {
    const response = await fetch(`${API_URL}/recipes/suggest`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ingredients: itemNames })
    });

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to get recipe from server.');
    }
    
    const data = await response.json();
    return data.recipe;

  } catch (error) {
    console.error("Error generating recipe from backend:", error);
    return `Sorry, I couldn't come up with a recipe right now. Please check if the backend is running correctly. Error: ${error instanceof Error ? error.message : String(error)}`;
  }
};