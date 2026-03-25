const axios = require("axios");
const dotenv = require("dotenv");
const AIServices = require("../Services/AI.Services");

dotenv.config();

const AI_ENGINE_URL = process.env.AI_ENGINE_URL || "http://localhost:8000";

// ============= PRIORITY PREDICTION CONTROLLERS =============

/**
 * Predict service priority
 */
const predictPriority = async (req, res) => {
  try {
    const { customer_id, service_type, vehicle_age, last_service_days, issue_severity, mileage, customer_satisfaction } = req.body;

    // Validate inputs
    if (!service_type || !customer_id) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields: service_type, customer_id",
      });
    }

    const priorityData = {
      customer_id,
      service_type,
      vehicle_age: vehicle_age || 5,
      last_service_days: last_service_days || 30,
      issue_severity: issue_severity || "medium",
      mileage: mileage || 0,
      customer_satisfaction: customer_satisfaction || 3.5,
    };

    const result = await AIServices.predictPriority(priorityData);

    if (result.success) {
      res.status(200).json({
        success: true,
        message: "Priority prediction successful",
        data: result.data,
      });
    } else {
      res.status(500).json({
        success: false,
        message: "Priority prediction failed",
        error: result.error,
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error processing priority prediction",
      error: error.message,
    });
  }
};

/**
 * Batch priority predictions
 */
const predictPriorityBatch = async (req, res) => {
  try {
    const { priorities } = req.body;

    if (!Array.isArray(priorities) || priorities.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid input: priorities should be a non-empty array",
      });
    }

    const result = await AIServices.predictPriorityBatch(priorities);

    if (result.success) {
      res.status(200).json({
        success: true,
        message: `Processed ${result.data.total_predictions} priority predictions`,
        data: result.data,
      });
    } else {
      res.status(500).json({
        success: false,
        message: "Batch prediction failed",
        error: result.error,
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error processing batch predictions",
      error: error.message,
    });
  }
};

// ============= RISK PREDICTION CONTROLLERS =============

/**
 * Predict vehicle maintenance risk
 */
const predictRisk = async (req, res) => {
  try {
    const { vehicle_id, mileage, age_years, service_history_count, incident_count, last_service_days, fuel_type, transmission } = req.body;

    if (!vehicle_id || mileage === undefined) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields: vehicle_id, mileage",
      });
    }

    const riskData = {
      vehicle_id,
      mileage,
      age_years: age_years || 5,
      service_history_count: service_history_count || 10,
      incident_count: incident_count || 0,
      last_service_days: last_service_days || 0,
      fuel_type: fuel_type || "petrol",
      transmission: transmission || "manual",
    };

    const result = await AIServices.predictRisk(riskData);

    if (result.success) {
      res.status(200).json({
        success: true,
        message: "Risk prediction successful",
        data: result.data,
      });
    } else {
      res.status(500).json({
        success: false,
        message: "Risk prediction failed",
        error: result.error,
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error processing risk prediction",
      error: error.message,
    });
  }
};

/**
 * Batch risk predictions
 */
const predictRiskBatch = async (req, res) => {
  try {
    const { risks } = req.body;

    if (!Array.isArray(risks) || risks.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid input: risks should be a non-empty array",
      });
    }

    const result = await AIServices.predictRiskBatch(risks);

    if (result.success) {
      res.status(200).json({
        success: true,
        message: `Processed ${result.data.total_predictions} risk predictions`,
        data: result.data,
      });
    } else {
      res.status(500).json({
        success: false,
        message: "Batch prediction failed",
        error: result.error,
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error processing batch predictions",
      error: error.message,
    });
  }
};

// ============= CHATBOT CONTROLLERS =============

/**
 * Process chatbot message
 */
const chatMessage = async (req, res) => {
  try {
    const { message, customer_id, vehicle_id, context } = req.body;

    if (!message) {
      return res.status(400).json({
        success: false,
        message: "Message is required",
      });
    }

    const result = await AIServices.processChat(message, customer_id, vehicle_id, context);

    if (result.success) {
      res.status(200).json({
        success: true,
        data: result.data,
      });
    } else {
      res.status(500).json({
        success: false,
        message: "Chatbot processing failed",
        data: result.fallback,
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error processing chatbot message",
      error: error.message,
    });
  }
};

/**
 * Set chatbot context
 */
const setChatContext = async (req, res) => {
  try {
    const { customer_id, vehicle_issues, budget_range, preferences, conversation_history } = req.body;

    if (!customer_id) {
      return res.status(400).json({
        success: false,
        message: "customer_id is required",
      });
    }

    const contextData = {
      vehicle_issues: vehicle_issues || [],
      budget_range: budget_range || {},
      preferences: preferences || {},
      conversation_history: conversation_history || [],
    };

    const result = await AIServices.setChatContext(customer_id, contextData);

    if (result.success) {
      res.status(200).json({
        success: true,
        message: "Chat context set successfully",
        data: result.data,
      });
    } else {
      res.status(500).json({
        success: false,
        message: "Failed to set chat context",
        error: result.error,
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error setting chat context",
      error: error.message,
    });
  }
};

// ============= RECOMMENDATION CONTROLLERS =============

/**
 * Get vehicle recommendations
 */
const getRecommendations = async (req, res) => {
  try {
    const { customer_id, budget_min, budget_max, preferred_type, usage_pattern, features } = req.body;

    if (!customer_id || budget_min === undefined || budget_max === undefined) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields: customer_id, budget_min, budget_max",
      });
    }

    const recommendationData = {
      customer_id,
      budget_min,
      budget_max,
      preferred_type: preferred_type || "sedan",
      usage_pattern: usage_pattern || "mixed",
      features: features || ["performance"],
    };

    const result = await AIServices.getVehicleRecommendations(recommendationData);

    if (result.success) {
      res.status(200).json({
        success: true,
        data: result.data,
      });
    } else {
      res.status(500).json({
        success: false,
        message: "Failed to get recommendations",
        error: result.error,
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error getting recommendations",
      error: error.message,
    });
  }
};

// ============= SALES PREDICTION CONTROLLERS =============

/**
 * Predict sales
 */
const predictSales = async (req, res) => {
  try {
    const { vehicle_id, historical_sales, month, promotions_active } = req.body;

    if (!vehicle_id || !Array.isArray(historical_sales) || historical_sales.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields: vehicle_id, historical_sales (non-empty array)",
      });
    }

    const salesData = {
      vehicle_id,
      historical_sales,
      month: month || new Date().getMonth() + 1,
      promotions_active: promotions_active || false,
    };

    const result = await AIServices.predictSales(salesData);

    if (result.success) {
      res.status(200).json({
        success: true,
        data: result.data,
      });
    } else {
      res.status(500).json({
        success: false,
        message: "Failed to predict sales",
        error: result.error,
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error predicting sales",
      error: error.message,
    });
  }
};

// ============= AI ENGINE STATUS =============

/**
 * Get AI Engine status
 */
const getAIStatus = async (req, res) => {
  try {
    const result = await AIServices.getAIEngineStatus();

    if (result.online) {
      res.status(200).json({
        success: true,
        message: "AI Engine is online",
        data: result.data,
      });
    } else {
      res.status(503).json({
        success: false,
        message: "AI Engine is offline",
        error: result.error,
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error checking AI Engine status",
      error: error.message,
    });
  }
};

module.exports = {
  // Priority predictions
  predictPriority,
  predictPriorityBatch,

  // Risk predictions
  predictRisk,
  predictRiskBatch,

  // Chatbot
  chatMessage,
  setChatContext,

  // Recommendations
  getRecommendations,

  // Sales predictions
  predictSales,

  // Status
  getAIStatus,
};
