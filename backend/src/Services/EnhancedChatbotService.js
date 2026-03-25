const AIOrchestrator = require('./AIOrchestrator');
const axios = require('axios');
const dotenv = require('dotenv');

dotenv.config();

/**
 * ⚡ ENHANCED CHATBOT SERVICE
 * Uses AIOrchestrator for intelligent routing and caching
 * - Multi-turn conversation support
 * - Context learning
 * - Fallback mechanisms
 */

class EnhancedChatbotService {
  constructor() {
    this.orchestrator = new AIOrchestrator();
    this.conversationHistory = new Map();
    this.userProfiles = new Map();
  }

  /**
   * Process message with full context
   */
  async processMessage(message, customerId, vehicleId = null, context = null) {
    try {
      // Build comprehensive context
      const fullContext = {
        ...context,
        vehicleId,
        timestamp: new Date().toISOString(),
      };

      // Add user profile if exists
      if (this.userProfiles.has(customerId)) {
        const profile = this.userProfiles.get(customerId);
        Object.assign(fullContext, profile);
      }

      // Route through intelligent orchestrator
      const orchestratedResponse = await this.orchestrator.routeMessage(
        message,
        customerId,
        fullContext
      );

      // Enhance response with conversational elements
      const enhancedResponse = {
        response: orchestratedResponse.response.message || orchestratedResponse.response,
        intent: orchestratedResponse.response.intent,
        confidence: orchestratedResponse.response.confidence || 0.85,
        timestamp: new Date().toISOString(),
        follow_up: orchestratedResponse.response.follow_up_questions || [],
        suggestions: orchestratedResponse.response.suggestions || [],
        conversation_id: this.getOrCreateConversation(customerId),
      };

      // Store in conversation history
      this.addToConversationHistory(customerId, {
        role: 'user',
        content: message,
        timestamp: new Date(),
      });

      this.addToConversationHistory(customerId, {
        role: 'assistant',
        content: enhancedResponse,
        timestamp: new Date(),
      });

      return {
        success: true,
        data: enhancedResponse,
      };
    } catch (error) {
      console.error('Chatbot service error:', error);
      return {
        success: false,
        message: 'Error processing message',
        data: {
          response: "I'm having trouble right now. Please try again or contact support.",
          intent: 'error',
          suggestions: ['Retry', 'Contact Support'],
        },
      };
    }
  }

  /**
   * Get or create conversation ID
   */
  getOrCreateConversation(customerId) {
    if (!this.conversationHistory.has(customerId)) {
      this.conversationHistory.set(customerId, {
        id: `conv_${customerId}_${Date.now()}`,
        messages: [],
        startTime: new Date(),
      });
    }
    return this.conversationHistory.get(customerId).id;
  }

  /**
   * Add message to conversation history
   */
  addToConversationHistory(customerId, message) {
    if (this.conversationHistory.has(customerId)) {
      const conv = this.conversationHistory.get(customerId);
      conv.messages.push(message);
      // Keep only last 100 messages
      if (conv.messages.length > 100) {
        conv.messages.shift();
      }
    }
  }

  /**
   * Update user profile for better personalization
   */
  updateUserProfile(customerId, profileData) {
    if (!this.userProfiles.has(customerId)) {
      this.userProfiles.set(customerId, {});
    }
    const profile = this.userProfiles.get(customerId);
    Object.assign(profile, profileData);
  }

  /**
   * Get conversation history
   */
  getConversationHistory(customerId) {
    if (this.conversationHistory.has(customerId)) {
      return this.conversationHistory.get(customerId).messages;
    }
    return [];
  }

  /**
   * Get orchestrator metrics
   */
  getPerformanceMetrics() {
    return {
      orchestrator: this.orchestrator.getMetrics(),
      conversationsSessions: this.conversationHistory.size,
      userProfiles: this.userProfiles.size,
    };
  }

  /**
   * Clear old conversations (cleanup)
   */
  clearOldConversations(maxAgeMinutes = 60) {
    const now = new Date();
    for (const [customerId, conv] of this.conversationHistory.entries()) {
      const age = (now - conv.startTime) / (1000 * 60);
      if (age > maxAgeMinutes) {
        this.conversationHistory.delete(customerId);
      }
    }
  }
}

module.exports = EnhancedChatbotService;
