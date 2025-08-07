const { GoogleGenAI } = require('@google/genai');

const suggestRecipe = async (req, res) => {
    const { ingredients } = req.body;

    if (!process.env.API_KEY) {
        return res.status(500).json({ message: 'API key for Gemini not configured on the server.' });
    }
    
    if (!ingredients || !Array.isArray(ingredients) || ingredients.length === 0) {
        return res.status(400).json({ message: 'Ingredients are required.' });
    }

    try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const itemNames = ingredients.join(', ');
        const prompt = `You are a creative home cook. Based on the following ingredients: ${itemNames}, suggest a simple and delicious recipe. The recipe should be easy to follow for a beginner. Format the response in Markdown with a title, a short description, an ingredient list, and step-by-step instructions.`;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt
        });
        
        res.status(200).json({ recipe: response.text });

    } catch (error) {
        console.error("Error generating recipe from Gemini API:", error);
        res.status(500).json({ message: "Sorry, I couldn't come up with a recipe right now. Please try again later." });
    }
};

module.exports = {
    suggestRecipe,
};