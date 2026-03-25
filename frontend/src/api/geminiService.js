import axios from 'axios';

const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent';
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

export const getCarRecommendations = async (userPreferences) => {
  if (!API_KEY) {
    console.warn('Gemini API key not configured. Using mock data.');
    return getMockRecommendations(userPreferences);
  }

  try {
    const prompt = buildRecommendationPrompt(userPreferences);

    const response = await axios.post(
      `${GEMINI_API_URL}?key=${API_KEY}`,
      {
        contents: [
          {
            parts: [
              {
                text: prompt,
              },
            ],
          },
        ],
      }
    );

    return parseGeminiResponse(response.data);
  } catch (error) {
    console.error('Error fetching from Gemini API:', error);
    // Fallback to mock data on API error
    return getMockRecommendations(userPreferences);
  }
};

const buildRecommendationPrompt = (preferences) => {
  return `You are an expert automotive advisor for a luxury car dealership. 
Based on the following customer preferences, recommend 3 specific vehicle models with explanations:

Budget: ₹${preferences.budget}
Usage Pattern: ${preferences.usage}
Style Preference: ${preferences.style}
Annual Mileage: ${preferences.mileage}

For each recommendation, provide:
1. Vehicle Name and Model
2. Expected Price
3. Match Score (0-100)
4. Key Features matching their needs
5. Why this car is perfect for them

Format your response as JSON with this structure:
{
  "recommendations": [
    {
      "name": "Model Name",
      "category": "Category",
      "price": 0,
      "matchScore": 0,
      "features": ["feature1", "feature2"],
      "reasoning": "Why this is recommended"
    }
  ]
}`;
};

const parseGeminiResponse = (data) => {
  try {
    const content = data.candidates[0].content.parts[0].text;
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]).recommendations;
    }
  } catch (error) {
    console.error('Error parsing Gemini response:', error);
  }
  return getMockRecommendations();
};

const getMockRecommendations = (preferences = {}) => {
  const recommendations = [
    {
      id: 1,
      name: 'Tesla Model S Plaid',
      category: 'Electric Sport',
      price: 9130000, // ₹91.3L
      image: '🔋',
      match: 92,
      specs: { '0-60': '2.1s', range: '405 mi', power: '1,020 hp' },
      features: ['Advanced Autopilot', 'Premium Audio', 'Heated Seats', 'OTA Updates'],
      reasoning: 'Perfect for tech-savvy buyers seeking cutting-edge performance and environmental consciousness.',
      limited: true,
    },
    {
      id: 2,
      name: 'BMW M5 Competition',
      category: 'Luxury Sport',
      price: 9960000, // ₹99.6L
      image: '🏁',
      match: 88,
      specs: { '0-60': '3.0s', range: '450 mi', power: '625 hp' },
      features: ['M Sport Package', 'Panoramic Roof', 'Premium Leather', 'Harman Kardon Audio'],
      reasoning: 'Combines luxury, performance, and German engineering for the discerning driver.',
    },
    {
      id: 3,
      name: 'Mercedes-AMG C63',
      category: 'Premium Performance',
      price: 7885000, // ₹78.85L
      image: '⭐',
      match: 85,
      specs: { '0-60': '3.4s', range: '400 mi', power: '503 hp' },
      features: ['AMG Styling', 'Comfort Package', 'Driver Assistance', ' Premium Climate'],
      reasoning: 'Delivers exceptional handling, luxury appointments, and timeless design.',
      limited: true,
    },
    {
      id: 4,
      name: 'Porsche 911 Carrera',
      category: 'Legendary Sport',
      price: 9545000, // ₹95.45L
      image: '🚨',
      match: 82,
      specs: { '0-60': '3.5s', range: '380 mi', power: '443 hp' },
      features: ['Sports Seats', 'Ceramic Brakes', 'Active Suspension', 'Bose Audio'],
      reasoning: 'An iconic choice for enthusiasts who value heritage, performance, and pure driving pleasure.',
    },
  ];

  if (preferences.budget) {
    return recommendations.filter((car) => car.price <= preferences.budget + 1660000); // +₹16.6L tolerance
  }

  return recommendations;
};

export const analyzeInventory = async (inventory) => {
  if (!API_KEY) {
    return getDefaultAnalysis(inventory);
  }

  try {
    const prompt = `Analyze this car inventory and provide business recommendations:
${JSON.stringify(inventory, null, 2)}

Provide strategic insights on:
1. Which models are likely to sell best
2. Pricing recommendations
3. Marketing suggestions
4. Inventory adjustments needed

Format as JSON.`;

    const response = await axios.post(
      `${GEMINI_API_URL}?key=${API_KEY}`,
      {
        contents: [
          {
            parts: [
              {
                text: prompt,
              },
            ],
          },
        ],
      }
    );

    return JSON.parse(response.data.candidates[0].content.parts[0].text);
  } catch (error) {
    console.error('Error analyzing inventory:', error);
    return getDefaultAnalysis(inventory);
  }
};

const getDefaultAnalysis = (inventory) => {
  return {
    insights: [
      'Premium segment vehicles command higher margins and smaller inventory turnover times',
      'Electric vehicles show increasing demand with better customer satisfaction scores',
      'Bundling services with vehicle purchase increases average deal value by 15%',
    ],
    recommendations: [
      'Increase marketing spend on EV segment',
      'Implement dynamic pricing based on demand',
      'Create bundled packages with service agreements',
    ],
  };
};

export default {
  getCarRecommendations,
  analyzeInventory,
};
