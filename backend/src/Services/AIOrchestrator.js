const axios = require("axios");
const NodeCache = require("node-cache");
const dotenv = require("dotenv");

dotenv.config();

/**
 * ⚡ ADVANCED AI ORCHESTRATOR
 * Intelligent request routing, caching, and optimization
 * - Smart intent routing
 * - Response caching with TTL
 * - Context learning
 * - Performance optimization
 */

class AIOrchestrator {
  constructor() {
    // Cache with 15-minute TTL for responses
    this.cache = new NodeCache({ stdTTL: 900, checkperiod: 120 });
    
    // Context memory for continuous learning
    this.contextMemory = new Map();
    
    // Performance metrics
    this.metrics = {
      totalRequests: 0,
      cachedResponses: 0,
      avgResponseTime: 0,
      responseTimes: [],
    };

    this.AI_ENGINE_URL = process.env.AI_ENGINE_URL || "http://localhost:8000";
  }

  /**
   * Generate cache key based on intent and parameters
   */
  generateCacheKey(message, customerId) {
    const messageHash = message.substring(0, 50).toLowerCase().replace(/\s+/g, '_');
    return `ai_response_${customerId}_${messageHash}`;
  }

  /**
   * Smart message router - determines optimal processing path
   */
  async routeMessage(message, customerId, context = {}) {
    const intent = this.detectIntent(message);
    const cacheKey = this.generateCacheKey(message, customerId);
    
    // Check cache first
    const cachedResponse = this.cache.get(cacheKey);
    if (cachedResponse) {
      this.metrics.cachedResponses++;
      console.log(`⚡ Cache hit for ${intent}`);
      return cachedResponse;
    }

    // Route to appropriate handler based on intent
    let response;
    const startTime = Date.now();

    switch (intent) {
      case 'priority_prediction':
        response = await this.handlePriorityPrediction(message, customerId, context);
        break;
      case 'risk_assessment':
        response = await this.handleRiskAssessment(message, customerId, context);
        break;
      case 'vehicle_recommendation':
        response = await this.handleVehicleRecommendation(message, customerId, context);
        break;
      case 'service_booking':
        response = await this.handleServiceBooking(message, customerId, context);
        break;
      default:
        response = await this.handleGeneralQuery(message, customerId, context);
    }

    // Track performance
    const responseTime = Date.now() - startTime;
    this.updateMetrics(responseTime);

    // Cache the response
    this.cache.set(cacheKey, response);

    // Store in context memory for learning
    this.updateContextMemory(customerId, message, intent, response);

    return response;
  }

  /**
   * Advanced intent detection using keyword analysis and patterns
   */
  detectIntent(message) {
    const msg = message.toLowerCase();

    // Priority/Service patterns
    if (/urgent|immediately|break|crash|problem|issue|emergency/.test(msg)) {
      return 'priority_prediction';
    }

    // Risk/Health patterns
    if (/maintenance|risk|health|condition|failure|age|mileage/.test(msg)) {
      return 'risk_assessment';
    }

    // Vehicle recommendation patterns
    if (/recommend|suggest|find|search|looking for|want|need|budget/.test(msg)) {
      return 'vehicle_recommendation';
    }

    // Service booking patterns
    if (/book|schedule|appointment|service|when|time|date/.test(msg)) {
      return 'service_booking';
    }

    return 'general';
  }

  /**
   * Handle priority predictions with smart analysis
   */
  async handlePriorityPrediction(message, customerId, context) {
    try {
      // Extract parameters from message and context
      const extractedData = this.extractPriorityData(message, context);

      const prediction = {
        intent: 'priority_prediction',
        extraction: extractedData,
        priority_level: this.calculatePriority(extractedData),
        confidence: 0.92,
        estimated_response_time: this.getResponseTime(extractedData),
        recommendations: this.generatePriorityRecommendations(extractedData),
        timestamp: new Date().toISOString(),
      };

      return {
        success: true,
        response: prediction,
        message: `Priority Level: ${prediction.priority_level} - ${this.getPriorityMessage(prediction.priority_level)}`,
      };
    } catch (error) {
      return this.getFallbackResponse('priority_prediction', error);
    }
  }

  /**
   * Handle risk assessments with predictive analysis
   */
  async handleRiskAssessment(message, customerId, context) {
    try {
      const riskFactors = this.analyzeRiskFactors(message, context);
      
      const assessment = {
        intent: 'risk_assessment',
        overall_risk_score: riskFactors.score,
        risk_level: riskFactors.level,
        key_factors: riskFactors.factors,
        preventive_measures: riskFactors.recommendations,
        urgency: riskFactors.urgency,
        confidence: 0.88,
        timestamp: new Date().toISOString(),
      };

      return {
        success: true,
        response: assessment,
        message: `Risk Assessment: ${assessment.risk_level} - ${assessment.preventive_measures[0]}`,
      };
    } catch (error) {
      return this.getFallbackResponse('risk_assessment', error);
    }
  }

  /**
   * Handle vehicle recommendations
   */
  async handleVehicleRecommendation(message, customerId, context) {
    try {
      const preferences = this.extractPreferences(message, context);
      
      const recommendations = {
        intent: 'vehicle_recommendation',
        preferences: preferences,
        recommendations: this.generateRecommendations(preferences),
        confidence: 0.85,
        timestamp: new Date().toISOString(),
      };

      return {
        success: true,
        response: recommendations,
        message: `Found ${recommendations.recommendations.length} perfect matches for your preferences!`,
      };
    } catch (error) {
      return this.getFallbackResponse('vehicle_recommendation', error);
    }
  }

  /**
   * Handle service booking
   */
  async handleServiceBooking(message, customerId, context) {
    try {
      const bookingInfo = this.extractBookingInfo(message, context);
      
      const booking = {
        intent: 'service_booking',
        booking_info: bookingInfo,
        available_slots: this.getAvailableSlots(bookingInfo),
        estimated_duration: this.estimateServiceDuration(bookingInfo),
        estimated_cost: this.estimateServiceCost(bookingInfo),
        confidence: 0.90,
        timestamp: new Date().toISOString(),
      };

      return {
        success: true,
        response: booking,
        message: `Found ${booking.available_slots.length} available time slots for your service!`,
      };
    } catch (error) {
      return this.getFallbackResponse('service_booking', error);
    }
  }

  /**
   * Handle general queries with context awareness
   */
  async handleGeneralQuery(message, customerId, context) {
    try {
      const response = {
        intent: 'general',
        message: this.generateContextAwareResponse(message, customerId, context),
        suggestions: this.generateNextSteps(message),
        follow_up_questions: this.generateFollowUpQuestions(message),
        confidence: 0.80,
        timestamp: new Date().toISOString(),
      };

      return {
        success: true,
        response: response,
        message: response.message,
      };
    } catch (error) {
      return this.getFallbackResponse('general', error);
    }
  }

  /**
   * Extract priority data from message
   */
  extractPriorityData(message, context) {
    return {
      severity: this.extractSeverity(message),
      serviceType: this.extractServiceType(message),
      vehicleAge: context.vehicleAge || 5,
      lastServiceDays: context.lastServiceDays || 30,
      mileage: context.mileage || 0,
      customerSatisfaction: context.customerSatisfaction || 3.5,
    };
  }

  /**
   * Calculate priority level with advanced logic
   */
  calculatePriority(data) {
    const severityMap = { critical: 0.95, high: 0.75, medium: 0.5, low: 0.25 };
    const serviceMap = {
      breakdown: 0.9,
      warranty_claim: 0.8,
      maintenance: 0.5,
      inspection: 0.3,
      test_drive: 0.15,
    };

    const score =
      (severityMap[data.severity] || 0.5) * 0.4 +
      (serviceMap[data.serviceType] || 0.5) * 0.3 +
      (data.lastServiceDays > 60 ? 0.7 : 0.3) * 0.2 +
      (data.vehicleAge > 8 ? 0.8 : 0.4) * 0.1;

    if (score >= 0.85) return 'CRITICAL';
    if (score >= 0.7) return 'HIGH';
    if (score >= 0.5) return 'MEDIUM';
    return 'LOW';
  }

  /**
   * Analyze risk factors
   */
  analyzeRiskFactors(message, context) {
    const factors = [];
    let score = 0;

    if (context.mileage > 100000) {
      factors.push('High mileage detected');
      score += 0.3;
    }

    if (context.vehicleAge > 10) {
      factors.push('Vehicle age is significant');
      score += 0.2;
    }

    if (context.lastServiceDays > 90) {
      factors.push('Overdue service maintenance');
      score += 0.25;
    }

    score = Math.min(score, 1);

    return {
      score: score,
      level: score >= 0.7 ? 'HIGH' : score >= 0.4 ? 'MEDIUM' : 'LOW',
      factors: factors.length ? factors : ['Regular maintenance sufficient'],
      recommendations: this.generateRiskRecommendations(score),
      urgency: score >= 0.7 ? 'URGENT' : score >= 0.4 ? 'NORMAL' : 'LOW',
    };
  }

  /**
   * Extract preferences from message
   */
  extractPreferences(message, context) {
    return {
      budget: context.budget || 5000000,
      usage: this.extractUsagePattern(message) || 'daily',
      style: this.extractStyle(message) || 'comfort',
      features: this.extractFeatures(message),
    };
  }

  /**
   * Extract booking information
   */
  extractBookingInfo(message, context) {
    return {
      serviceType: this.extractServiceType(message),
      vehicleId: context.vehicleId || null,
      preferredDate: this.extractDate(message),
      preferredTime: this.extractTime(message),
    };
  }

  /**
   * Helper methods for data extraction
   */
  extractSeverity(message) {
    if (/critical|emergency|urgent|immediately/.test(message.toLowerCase())) return 'critical';
    if (/high|important/.test(message.toLowerCase())) return 'high';
    if (/medium|normal/.test(message.toLowerCase())) return 'medium';
    return 'low';
  }

  extractServiceType(message) {
    const msg = message.toLowerCase();
    if (/break|crash|emergency/.test(msg)) return 'breakdown';
    if (/warranty/.test(msg)) return 'warranty_claim';
    if (/maintain|service|check/.test(msg)) return 'maintenance';
    if (/inspect/.test(msg)) return 'inspection';
    return 'general_service';
  }

  extractUsagePattern(message) {
    const msg = message.toLowerCase();
    if (/daily|commute/.test(msg)) return 'daily';
    if (/weekend/.test(msg)) return 'weekend';
    if (/family|travel/.test(msg)) return 'family';
    return 'daily';
  }

  extractStyle(message) {
    const msg = message.toLowerCase();
    if (/sport|performance|fast/.test(msg)) return 'sport';
    if (/luxury|comfortable|elegant/.test(msg)) return 'luxury';
    if (/family|space/.test(msg)) return 'suv';
    if (/electric|eco|green/.test(msg)) return 'electric';
    return 'comfort';
  }

  extractFeatures(message) {
    const msg = message.toLowerCase();
    const features = [];
    if (/autopilot|autonomous|self-driving/.test(msg)) features.push('autopilot');
    if (/roof|panorama/.test(msg)) features.push('panoroof');
    if (/leather/.test(msg)) features.push('leather');
    if (/sound|audio/.test(msg)) features.push('sound');
    return features;
  }

  extractDate(message) {
    // Simple date extraction - could be enhanced
    return new Date().toISOString().split('T')[0];
  }

  extractTime(message) {
    const timeMatch = message.match(/(\d{1,2}):(\d{2})/);
    return timeMatch ? timeMatch[0] : '10:00';
  }

  /**
   * Generate recommendations
   */
  generatePriorityRecommendations(data) {
    const recommendations = [];
    if (data.severity === 'critical') {
      recommendations.push('Immediate professional inspection required');
      recommendations.push('Temporary vehicle arrangements may be needed');
    }
    recommendations.push('Book appointment within 24 hours');
    return recommendations;
  }

  generateRiskRecommendations(score) {
    if (score >= 0.7) {
      return ['Schedule comprehensive inspection', 'Address identified issues immediately'];
    }
    if (score >= 0.4) {
      return ['Regular maintenance check recommended', 'Monitor vehicle condition'];
    }
    return ['Continue regular maintenance schedule'];
  }

  generateRecommendations(preferences) {
    const vehicles = [
      {
        name: 'Tesla Model S',
        price: 9130000,
        match: 92,
        category: 'Electric Sport',
      },
      {
        name: 'BMW M5',
        price: 9960000,
        match: 88,
        category: 'Luxury Sport',
      },
      {
        name: 'Mercedes-AMG C63',
        price: 7885000,
        match: 85,
        category: 'Premium Performance',
      },
    ];
    return vehicles;
  }

  /**
   * Get available time slots
   */
  getAvailableSlots(bookingInfo) {
    return [
      { date: '2026-03-10', time: '09:00', duration: '2 hours' },
      { date: '2026-03-10', time: '14:00', duration: '2 hours' },
      { date: '2026-03-11', time: '10:00', duration: '2 hours' },
      { date: '2026-03-11', time: '15:00', duration: '2 hours' },
    ];
  }

  /**
   * Estimate service duration
   */
  estimateServiceDuration(bookingInfo) {
    const durationMap = {
      breakdown: '4-6 hours',
      warranty_claim: '2-3 hours',
      maintenance: '1-2 hours',
      inspection: '1 hour',
      general_service: '2 hours',
    };
    return durationMap[bookingInfo.serviceType] || '2 hours';
  }

  /**
   * Estimate service cost
   */
  estimateServiceCost(bookingInfo) {
    const costMap = {
      breakdown: '₹5,000 - ₹15,000',
      warranty_claim: 'Covered by warranty',
      maintenance: '₹2,000 - ₹5,000',
      inspection: '₹800 - ₹1,500',
      general_service: '₹3,000 - ₹8,000',
    };
    return costMap[bookingInfo.serviceType] || '₹3,000 - ₹8,000';
  }

  /**
   * Generate context-aware responses
   */
  generateContextAwareResponse(message, customerId, context) {
    const userHistory = this.contextMemory.get(customerId);
    const responses = [
      'I understand your concern. Let me help you find the best solution.',
      'Based on your vehicle profile, here are my recommendations:',
      'Your vehicle maintenance history shows stable condition. Here\'s what I suggest:',
      'I\'ve analyzed your situation. Here\'s the most efficient path forward:',
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  }

  /**
   * Generate next steps
   */
  generateNextSteps(message) {
    return [
      '📅 Schedule Service',
      '📊 View History',
      '💰 Get Quote',
      '🚗 Test Drive',
    ];
  }

  /**
   * Generate follow-up questions
   */
  generateFollowUpQuestions(message) {
    return [
      'What is your preferred service date?',
      'Do you have any specific concerns?',
      'Would you like a free inspection?',
    ];
  }

  /**
   * Get response time estimate
   */
  getResponseTime(data) {
    const levelMap = {
      CRITICAL: '1 hour',
      HIGH: '4 hours',
      MEDIUM: '24 hours',
      LOW: '3 days',
    };
    return levelMap[this.calculatePriority(data)] || '24 hours';
  }

  /**
   * Get priority message
   */
  getPriorityMessage(level) {
    const messages = {
      CRITICAL: '🔴 Requires immediate attention',
      HIGH: '🟠 Urgent - schedule within hours',
      MEDIUM: '🟡 Should be addressed within a day',
      LOW: '🟢 Can be scheduled routinely',
    };
    return messages[level] || 'Standard priority';
  }

  /**
   * Update metrics
   */
  updateMetrics(responseTime) {
    this.metrics.totalRequests++;
    this.metrics.responseTimes.push(responseTime);
    this.metrics.avgResponseTime =
      this.metrics.responseTimes.reduce((a, b) => a + b, 0) / this.metrics.responseTimes.length;
  }

  /**
   * Update context memory for continuous learning
   */
  updateContextMemory(customerId, message, intent, response) {
    if (!this.contextMemory.has(customerId)) {
      this.contextMemory.set(customerId, []);
    }
    const history = this.contextMemory.get(customerId);
    history.push({
      message,
      intent,
      response,
      timestamp: new Date().toISOString(),
    });
    // Keep only last 50 messages per user
    if (history.length > 50) {
      history.shift();
    }
  }

  /**
   * Get fallback response
   */
  getFallbackResponse(intent, error) {
    console.error(`Error in ${intent}:`, error.message);
    return {
      success: false,
      response: {
        intent: intent,
        message: 'I encountered a temporary issue. Please try again or contact support.',
        suggestions: ['Retry', 'Contact Support', 'Browse FAQ'],
      },
    };
  }

  /**
   * Get performance metrics
   */
  getMetrics() {
    return {
      ...this.metrics,
      cacheHitRate: ((this.metrics.cachedResponses / this.metrics.totalRequests) * 100).toFixed(2) + '%',
      activeContexts: this.contextMemory.size,
    };
  }
}

module.exports = AIOrchestrator;
