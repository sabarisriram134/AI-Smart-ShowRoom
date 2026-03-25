const axios = require("axios");
const dotenv = require("dotenv");

dotenv.config();

const AI_ENGINE_URL = process.env.AI_ENGINE_URL || "http://localhost:8000";

// ============= PRIORITY PREDICTION SERVICES =============

/**
 * Predict service priority with enhanced analysis
 */
const predictPriority = async (priorityData) => {
  try {
    const response = await axios.post(`${AI_ENGINE_URL}/api/predict/priority`, priorityData);
    return {
      success: true,
      data: response.data,
      timestamp: new Date(),
    };
  } catch (error) {
    console.error("Priority prediction error:", error.message);
    return {
      success: false,
      error: error.message,
      fallback: {
        priority_level: "MEDIUM",
        priority_score: 0.5,
        confidence: 0.6,
      },
    };
  }
};

/**
 * Batch priority predictions
 */
const predictPriorityBatch = async (prioritiesData) => {
  try {
    const response = await axios.post(`${AI_ENGINE_URL}/api/predict/priority/batch`, prioritiesData);
    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    console.error("Batch priority prediction error:", error.message);
    return {
      success: false,
      error: error.message,
    };
  }
};

// ============= RISK PREDICTION SERVICES =============

/**
 * Predict vehicle maintenance risk with detailed analysis
 */
const predictRisk = async (riskData) => {
  try {
    const response = await axios.post(`${AI_ENGINE_URL}/api/predict/risk`, riskData);
    return {
      success: true,
      data: response.data,
      timestamp: new Date(),
    };
  } catch (error) {
    console.error("Risk prediction error:", error.message);
    return {
      success: false,
      error: error.message,
      fallback: {
        risk_level: "MEDIUM",
        risk_score: 0.5,
        confidence: 0.6,
      },
    };
  }
};

/**
 * Batch risk predictions
 */
const predictRiskBatch = async (risksData) => {
  try {
    const response = await axios.post(`${AI_ENGINE_URL}/api/predict/risk/batch`, risksData);
    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    console.error("Batch risk prediction error:", error.message);
    return {
      success: false,
      error: error.message,
    };
  }
};

// ============= CHATBOT SERVICES =============

/**
 * Process chatbot message
 */
const processChat = async (message, customerId = null, vehicleId = null, context = null) => {
  try {
    const chatRequest = {
      message,
      customer_id: customerId,
      vehicle_id: vehicleId,
      context: context || {},
    };

    const response = await axios.post(`${AI_ENGINE_URL}/api/chat`, chatRequest);
    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    console.error("Chatbot error:", error.message);
    return {
      success: false,
      error: error.message,
      fallback: {
        response: "Sorry, I'm having trouble processing your request. Please try again.",
        intent: "error",
        suggestions: ["Talk to support", "Try again", "Browse FAQ"],
      },
    };
  }
};

/**
 * Set chatbot conversation context
 */
const setChatContext = async (customerId, contextData) => {
  try {
    const request = {
      customer_id: customerId,
      vehicle_issues: contextData.vehicle_issues || [],
      budget_range: contextData.budget_range || {},
      preferences: contextData.preferences || {},
      conversation_history: contextData.conversation_history || [],
    };

    const response = await axios.post(`${AI_ENGINE_URL}/api/chat/context`, request);
    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    console.error("Chat context error:", error.message);
    return {
      success: false,
      error: error.message,
    };
  }
};

// ============= RECOMMENDATION SERVICES =============

/**
 * Get AI vehicle recommendations
 */
const getVehicleRecommendations = async (recommendationData) => {
  try {
    const response = await axios.post(`${AI_ENGINE_URL}/api/recommend/vehicles`, recommendationData);
    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    console.error("Recommendation error:", error.message);
    return {
      success: false,
      error: error.message,
    };
  }
};

// ============= SALES PREDICTION SERVICES =============

/**
 * Predict sales trends
 */
const predictSales = async (salesData) => {
  try {
    const response = await axios.post(`${AI_ENGINE_URL}/api/predict/sales`, salesData);
    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    console.error("Sales prediction error:", error.message);
    return {
      success: false,
      error: error.message,
    };
  }
};

// ============= AI ENGINE STATUS =============

/**
 * Check AI Engine health
 */
const getAIEngineStatus = async () => {
  try {
    const response = await axios.get(`${AI_ENGINE_URL}/health`);
    return {
      success: true,
      data: response.data,
      online: true,
    };
  } catch (error) {
    console.error("AI Engine health check failed:", error.message);
    return {
      success: false,
      error: error.message,
      online: false,
    };
  }
};

module.exports = {
  // Priority predictions
  predictPriority,
  predictPriorityBatch,

  // Risk predictions
  predictRisk,
  predictRiskBatch,

  // Chatbot services
  processChat,
  setChatContext,

  // Recommendations
  getVehicleRecommendations,

  // Sales predictions
  predictSales,

  // Engine status
  getAIEngineStatus,
};
