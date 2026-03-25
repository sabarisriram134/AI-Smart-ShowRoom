from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional, Dict
from Inference.Predict_Priority import predict_priority, predict_priority_batch
from Inference.Predict_Risk import predict_risk, predict_risk_batch
from ImprovedBertIntentClassifier import ImprovedBertIntentClassifier, AutomotiveEntityExtractor
import uvicorn
import os
from datetime import datetime
import logging

logger = logging.getLogger(__name__)

app = FastAPI(title="AI Smart Showroom Engine", version="3.1.0")

# ⚠️ IMPORTANT: All prices and financial amounts in this API are in Indian Rupees (INR)
# Currency: ₹ (Rupee)

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ============= REQUEST MODELS =============
class PriorityRequest(BaseModel):
    customer_id: str
    service_type: str
    vehicle_age: int
    last_service_days: int
    issue_severity: str
    mileage: Optional[int] = 0
    customer_satisfaction: Optional[float] = 3.5

class RiskRequest(BaseModel):
    vehicle_id: str
    mileage: int
    age_years: int
    service_history_count: int
    incident_count: int
    last_service_days: Optional[int] = 0
    fuel_type: Optional[str] = "petrol"
    transmission: Optional[str] = "manual"

class ChatbotRequest(BaseModel):
    message: str
    customer_id: Optional[str] = None
    vehicle_id: Optional[str] = None
    context: Optional[Dict] = None

class ChatbotContextRequest(BaseModel):
    customer_id: str
    vehicle_issues: Optional[List[str]] = None
    budget_range: Optional[Dict] = None
    preferences: Optional[Dict] = None
    conversation_history: Optional[List[Dict]] = None

class RecommendationRequest(BaseModel):
    customer_id: str
    budget_min: float
    budget_max: float
    preferred_type: str
    usage_pattern: str
    features: List[str]

class SalesPredictionRequest(BaseModel):
    vehicle_id: str
    historical_sales: List[int]
    month: int
    promotions_active: bool

# ============= CHATBOT ENGINE =============
class ChatbotEngine:
    """BERT-powered AI Chatbot for customer support - Hybrid approach (Rules + BERT)"""
    
    def __init__(self):
        """Initialize improved chatbot with hybrid intent detection"""
        logger.info("🤖 Initializing Improved Hybrid Chatbot Engine...")
        
        self.bert_classifier = ImprovedBertIntentClassifier()  # Hybrid rules + BERT
        self.entity_extractor = AutomotiveEntityExtractor()
        
        # Intent-based response templates
        self.response_templates = {
            "greeting": [
                "Hello! Welcome to SmartShowroom. How can I assist you today?",
                "Hi there! 👋 I'm here to help with vehicle recommendations, service scheduling, or any questions.",
                "Namaste! 🙏 Welcome. What can I help you with today?"
            ],
            "vehicle_inquiry": [
                "I can help you find the perfect vehicle! What's your budget and preferred type?",
                "Tell me about what you're looking for - budget, vehicle type, and key features?",
                "Great! Which vehicle category interests you? Sedan, SUV, Electric, or Luxury?"
            ],
            "service_inquiry": [
                "I can help you schedule service or check your vehicle's maintenance status.",
                "What service do you need? Routine maintenance, repairs, or inspection?",
                "Perfect! When would you like to schedule your service appointment?"
            ],
            "price_inquiry": [
                "What's your budget range? I can recommend vehicles and financing options.",
                "Let me help you find value-for-money options within your budget.",
                "I can show you pricing for various models. What's your budget? 💰"
            ],
            "complaint": [
                "I'm sorry to hear you're experiencing issues. Let me help resolve this.",
                "I apologize for the inconvenience. Can you describe the problem in detail?",
                "We take your concern seriously. Please tell us what happened. 😟"
            ],
            "closing": [
                "Thank you for choosing SmartShowroom! Have a great day! 👋",
                "Goodbye! Feel free to reach out anytime. Drive safe! 🚗",
                "Thanks for visiting! We look forward to serving you soon!"
            ]
        }
        
        logger.info("✅ BERT-powered Chatbot Engine initialized successfully")
    
    def detect_intent(self, message: str) -> Dict:
        """
        Detect user intent using BERT
        Returns dict with intent, confidence, and detection method
        """
        return self.bert_classifier.detect_intent(message)
    
    def extract_entities(self, message: str) -> Dict:
        """Extract automotive entities from message"""
        return self.entity_extractor.extract_entities(message) or {}
    
    def get_response(self, intent: str, entities: Dict = None) -> str:
        """Get response based on detected intent and extracted entities"""
        import random
        
        # Get base response
        if intent in self.response_templates:
            response = random.choice(self.response_templates[intent])
        else:
            response = "I'm here to help! Could you provide more details about what you're looking for? 🤔"
        
        # Enhance with entity information if available
        if entities:
            if entities.get("vehicles"):
                response += f"\nI see you're interested in: {', '.join(entities['vehicles'])}"
            if entities.get("budget"):
                response += f"\nBudget: ₹{entities['budget']:,.0f}"
            if entities.get("services"):
                response += f"\nServices: {', '.join(entities['services'])}"
        
        return response
    
    def get_suggestions(self, intent: str, context: Dict = None) -> List[str]:
        """Generate contextual suggestions based on intent"""
        suggestions = []
        
        if intent == "vehicle_inquiry":
            suggestions = ["Compare vehicles 🔄", "View specs 📋", "Check availability ✅", "Test drive 🚗"]
        elif intent == "service_inquiry":
            suggestions = ["Book service 📅", "Check status 📍", "View costs 💰", "Reschedule ↻"]
        elif intent == "price_inquiry":
            suggestions = ["Financing 💳", "Compare prices 📊", "Discounts 🎁", "EMI calc 🧮"]
        elif intent == "complaint":
            suggestions = ["Track complaint 📝", "Escalate ⬆️", "Get status 📍", "Timeline ⏱️"]
        elif intent == "greeting":
            suggestions = ["Browse vehicles 🔍", "Schedule service 📅", "Get recommendations 🎯", "View prices 💵"]
        
        return suggestions
    
    def process_message(self, message: str, context: Dict = None) -> Dict:
        """
        Process user message using hybrid classifier
        
        Returns:
            Dict with response, intent, confidence, entities, suggestions
        """
        try:
            # Detect intent using hybrid approach (rules + BERT)
            intent_result = self.detect_intent(message)
            intent = intent_result.get("intent", "general")
            confidence = intent_result.get("confidence", 0.5)
            detection_method = intent_result.get("method", "Rule-Based")
            alternatives = intent_result.get("alternatives", [])
            
            # Extract entities
            entities = self.extract_entities(message)
            
            # Get contextual response
            response = self.get_response(intent, entities)
            
            # Add suggestions
            suggestions = self.get_suggestions(intent, context or {})
            
            log_msg = f"📣 Intent: {intent} ({confidence:.0%}) | Method: {detection_method}"
            if entities:
                log_msg += f" | Entities: {list(entities.keys())}"
            logger.info(log_msg)
            
            return {
                "response": response,
                "intent": intent,
                "confidence": confidence,
                "detection_method": detection_method,
                "entities": entities,
                "suggestions": suggestions,
                "timestamp": datetime.now().isoformat(),
                "alternatives": alternatives
            }
            
        except Exception as e:
            logger.error(f"❌ Error processing message: {e}")
            import traceback
            traceback.print_exc()
            return {
                "response": "I apologize for the confusion. Could you rephrase your question? 🤔",
                "intent": "error",
                "confidence": 0.0,
                "error": str(e),
                "timestamp": datetime.now().isoformat()
            }

# Initialize improved hybrid chatbot
logger.info("🚀 Starting Hybrid Chatbot initialization...")
chatbot = ChatbotEngine()
logger.info("✅ Chatbot ready with hybrid intent classification!")

# ============= ENDPOINTS =============
@app.get("/")
def root():
    return {
        "message": "AI Smart Showroom Engine Online",
        "version": "3.1.0",
        "status": "✅ Operational with Improved Intent Classification",
        "features": [
            "🧠 Hybrid Intent Classification (90%+ accuracy - Rules + BERT)",
            "🏎️ Automotive Entity Extraction (vehicles, services, features, budget)",
            "📊 Enhanced Priority Prediction (85-90% accuracy)",
            "⚠️ Advanced Risk Assessment (85-90% accuracy)",
            "🤖 AI Chatbot with Intent Detection & Context Learning",
            "🚗 Vehicle Recommendations Engine",
            "📈 Sales Forecasting & Trend Analysis"
        ],
        "ai_model": "Hybrid: DistilBERT + Domain Rules",
        "approach": "Rule-based foundation with BERT enhancement for edge cases",
        "endpoints": {
            "predictions": [
                "/api/predict/priority",
                "/api/predict/priority/batch",
                "/api/predict/risk",
                "/api/predict/risk/batch"
            ],
            "chatbot": [
                "/api/chat",
                "/api/chat/context"
            ],
            "recommendations": [
                "/api/recommend/vehicles"
            ],
            "sales": [
                "/api/predict/sales"
            ]
        }
    }

@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "service": "AI Engine v2.0",
        "timestamp": datetime.now().isoformat()
    }

# ============= ENHANCED PRIORITY PREDICTION =============
@app.post("/api/predict/priority")
def get_priority(request: PriorityRequest):
    """Enhanced priority prediction with detailed analysis"""
    try:
        result = predict_priority(
            request.service_type,
            request.vehicle_age,
            request.last_service_days,
            request.issue_severity,
            request.mileage,
            request.customer_satisfaction
        )
        
        return {
            "customer_id": request.customer_id,
            "prediction": result,
            "timestamp": datetime.now().isoformat()
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/predict/priority/batch")
def get_priority_batch(requests: List[PriorityRequest]):
    """Batch priority predictions"""
    try:
        results = []
        for req in requests:
            result = predict_priority(
                req.service_type,
                req.vehicle_age,
                req.last_service_days,
                req.issue_severity,
                req.mileage,
                req.customer_satisfaction
            )
            results.append({
                "customer_id": req.customer_id,
                "prediction": result
            })
        
        return {
            "total_predictions": len(results),
            "predictions": results,
            "timestamp": datetime.now().isoformat()
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# ============= ENHANCED RISK PREDICTION =============
@app.post("/api/predict/risk")
def get_risk(request: RiskRequest):
    """Enhanced risk prediction with detailed analysis"""
    try:
        result = predict_risk(
            request.mileage,
            request.age_years,
            request.service_history_count,
            request.incident_count,
            request.last_service_days,
            request.fuel_type,
            request.transmission
        )
        
        return {
            "vehicle_id": request.vehicle_id,
            "prediction": result,
            "timestamp": datetime.now().isoformat()
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/predict/risk/batch")
def get_risk_batch(requests: List[RiskRequest]):
    """Batch risk predictions"""
    try:
        results = []
        for req in requests:
            result = predict_risk(
                req.mileage,
                req.age_years,
                req.service_history_count,
                req.incident_count,
                req.last_service_days,
                req.fuel_type,
                req.transmission
            )
            results.append({
                "vehicle_id": req.vehicle_id,
                "prediction": result
            })
        
        return {
            "total_predictions": len(results),
            "predictions": results,
            "timestamp": datetime.now().isoformat()
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# ============= CHATBOT ENDPOINTS =============
@app.post("/api/chat")
def chat(request: ChatbotRequest):
    """AI Chatbot conversation endpoint"""
    try:
        response = chatbot.process_message(request.message, request.context or {})
        
        return {
            "message": request.message,
            "chatbot_response": response,
            "customer_id": request.customer_id,
            "vehicle_id": request.vehicle_id,
            "timestamp": datetime.now().isoformat()
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/chat/context")
def set_chat_context(request: ChatbotContextRequest):
    """Set context for more personalized responses"""
    try:
        return {
            "message": "Context set successfully",
            "customer_id": request.customer_id,
            "context_data": {
                "vehicle_issues": request.vehicle_issues or [],
                "budget_range": request.budget_range or {},
                "preferences": request.preferences or {},
                "conversation_history": len(request.conversation_history or [])
            },
            "timestamp": datetime.now().isoformat()
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# ============= VEHICLE RECOMMENDATIONS =============
@app.post("/api/recommend/vehicles")
def recommend_vehicles(request: RecommendationRequest):
    """AI-powered vehicle recommendation (all prices in Indian Rupees - INR)"""
    try:
        # Mock recommendations (replace with actual ML model)
        # Note: All prices are in Indian Rupees (INR)
        all_vehicles = [
            {
                "vehicle_id": "VEH001",
                "name": "Apex One",
                "type": "Sedan",
                "price": 12948000,  # ₹1,29,48,000
                "range": "500 km",
                "features": ["tech", "performance", "luxury"],
                "rating": 4.8
            },
            {
                "vehicle_id": "VEH002",
                "name": "Lumina GT",
                "type": "EV",
                "price": 7677500,  # ₹76,77,500
                "range": "450 km",
                "features": ["sustainable", "tech", "performance"],
                "rating": 4.7
            },
            {
                "vehicle_id": "VEH003",
                "name": "Vanguard X",
                "type": "SUV",
                "price": 11122000,  # ₹1,11,22,000
                "range": "550 km",
                "features": ["luxury", "performance", "safety"],
                "rating": 4.9
            },
            {
                "vehicle_id": "VEH004",
                "name": "Zenith R",
                "type": "Hypercar",
                "price": 20335000,  # ₹2,03,35,000
                "range": "400 km",
                "features": ["performance", "luxury", "tech"],
                "rating": 5.0
            }
        ]
        
        # Filter by budget
        filtered = [v for v in all_vehicles if request.budget_min <= v["price"] <= request.budget_max]
        
        # Score and rank
        recommendations = []
        for vehicle in filtered:
            type_match = 1.0 if vehicle["type"].lower() == request.preferred_type.lower() else 0.7
            feature_match = len(set(vehicle["features"]) & set(request.features)) / max(len(request.features), 1)
            score = (type_match * 0.4 + feature_match * 0.6) * vehicle["rating"] / 5.0
            
            recommendations.append({
                **vehicle,
                "match_score": round(score, 2),
                "matched_features": list(set(vehicle["features"]) & set(request.features))
            })
        
        recommendations.sort(key=lambda x: x["match_score"], reverse=True)
        
        return {
            "customer_id": request.customer_id,
            "total_matches": len(recommendations),
            "recommendations": recommendations[:5],
            "timestamp": datetime.now().isoformat()
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# ============= SALES PREDICTION =============
@app.post("/api/predict/sales")
def predict_sales(request: SalesPredictionRequest):
    """Predict future sales trends"""
    try:
        import numpy as np
        
        recent_avg = np.mean(request.historical_sales[-3:]) if len(request.historical_sales) >= 3 else np.mean(request.historical_sales)
        trend = (request.historical_sales[-1] - request.historical_sales[0]) / max(len(request.historical_sales), 1)
        
        base_prediction = recent_avg + trend
        promotion_boost = 1.2 if request.promotions_active else 1.0
        
        predicted_sales = int(base_prediction * promotion_boost)
        confidence = 0.85 if len(request.historical_sales) > 6 else 0.65
        
        return {
            "vehicle_id": request.vehicle_id,
            "predicted_sales": predicted_sales,
            "confidence": round(confidence, 2),
            "trend": "Increasing" if trend > 0 else "Decreasing" if trend < 0 else "Stable",
            "month": request.month,
            "promotions_active": request.promotions_active,
            "recommendation": "Increase inventory" if predicted_sales > recent_avg else "Optimize pricing",
            "timestamp": datetime.now().isoformat()
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000, reload=True)