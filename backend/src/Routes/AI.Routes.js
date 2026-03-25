const express = require("express");
const {
  predictPriority,
  predictPriorityBatch,
  predictRisk,
  predictRiskBatch,
  chatMessage,
  setChatContext,
  getRecommendations,
  predictSales,
  getAIStatus,
} = require("../Controllers/AI.Controller.js");
const {
  improvedChatMessage,
  batchChatMessages,
  updateUserContext,
  getConversationHistory,
  getAIMetrics,
  clearOldConversations,
} = require("../Controllers/ImprovedAI.Controller.js");
const { authMiddleware } = require("../Middleware/auth.Middleware.js");

const router = express.Router();

// ============= HEALTH CHECK =============
router.get("/status", getAIStatus);

// ============= PRIORITY PREDICTIONS =============
router.post("/predict-priority", authMiddleware, predictPriority);
router.post("/predict-priority/batch", authMiddleware, predictPriorityBatch);

// ============= RISK PREDICTIONS =============
router.post("/predict-risk", authMiddleware, predictRisk);
router.post("/predict-risk/batch", authMiddleware, predictRiskBatch);

// ============= ENHANCED CHATBOT ENDPOINTS (⚡ IMPROVED) =============
// Use improvedChatMessage for better performance and intelligence
router.post("/chat", improvedChatMessage);
router.post("/chat/batch", batchChatMessages);
router.post("/chat/context", updateUserContext);
router.get("/chat/history", getConversationHistory);

// Legacy endpoints for backward compatibility
router.post("/chat/context/legacy", authMiddleware, setChatContext);

// ============= PERFORMANCE MONITORING =============
router.get("/metrics", getAIMetrics);
router.post("/maintenance/clear-conversations", clearOldConversations);

// ============= RECOMMENDATIONS =============
router.post("/recommend/vehicles", authMiddleware, getRecommendations);

// ============= SALES PREDICTION =============
router.post("/predict-sales", authMiddleware, predictSales);

module.exports = router;
