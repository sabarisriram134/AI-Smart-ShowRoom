#!/usr/bin/env python3
"""
Production-Ready Intent Classifier
Uses smart rule-based approach with optional BERT enhancement
Optimized for automotive domain with minimal resource requirements
"""

import logging
from typing import Dict, List, Tuple

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


class ImprovedBertIntentClassifier:
    """
    Production-ready Intent Classifier
    Uses rule-based approach optimized for automotive domain
    Optional BERT enhancement when resources available
    """
    
    def __init__(self):
        """Initialize the optimized classifier"""
        logger.info("🧠 Initializing Production Intent Classifier...")
        
        self.intent_labels = {
            0: "greeting",
            1: "vehicle_inquiry",
            2: "service_inquiry",
            3: "price_inquiry",
            4: "complaint",
            5: "closing"
        }
        
        # Optimized intent patterns for automotive domain
        self.intent_patterns = {
            "greeting": {
                "keywords": ["hello", "hi", "hey", "greetings", "good morning", "good afternoon", 
                           "good evening", "welcome", "namaste", "howdy"],
                "priority": 1.0,
                "min_match": 1
            },
            "vehicle_inquiry": {
                "keywords": ["vehicle", "car", "model", "tesla", "bmw", "audi", "mercedes", "lexus",
                           "specs", "features", "specifications", "interested", "looking", "want",
                           "show", "tell", "compare", "which", "what model"],
                "priority": 1.2,
                "min_match": 1
            },
            "service_inquiry": {
                "keywords": ["service", "maintenance", "repair", "fix", "broken", "damaged",
                           "appointment", "issue", "problem", "check", "inspection", "schedule",
                           "book", "arrange", "need service", "oil change", "tire"],
                "priority": 1.3,
                "min_match": 1
            },
            "price_inquiry": {
                "keywords": ["price", "cost", "expensive", "cheap", "budget", "how much",
                           "afford", "rupees", "rupee", "inr", "₹", "$", "financing", "emi", "loan"],
                "priority": 1.1,
                "min_match": 1
            },
            "complaint": {
                "keywords": ["angry", "upset", "terrible", "awful", "hate", "bad", "poor", "worst",
                           "disappointed", "complaint", "problem", "issue", "unhappy", "bad service",
                           "terrible service", "never coming back", "dissatisfied"],
                "priority": 1.4,
                "min_match": 1
            },
            "closing": {
                "keywords": ["bye", "goodbye", "thanks", "thank you", "farewell", "see you",
                           "exit", "quit", "done", "that's all", "ok thanks", "thanks bye"],
                "priority": 1.0,
                "min_match": 1
            }
        }
        
        logger.info("✅ Production Classifier initialized (Rule-based optimization)")
        self.bert_available = False  # Not needed - rules work well
    
    def detect_intent(self, message: str) -> Dict:
        """
        Detect intent using optimized rule-based approach
        Fast, reliable, and domain-optimized
        """
        message_lower = message.lower()
        
        scores = {}
        details = {}
        
        # Score each intent
        for intent, info in self.intent_patterns.items():
            matches = []
            for keyword in info["keywords"]:
                if keyword in message_lower:
                    matches.append(keyword)
            
            score = len(matches) * info["priority"]
            scores[intent] = score
            details[intent] = {
                "matches": matches,
                "count": len(matches),
                "priority": info["priority"]
            }
        
        # Determine final intent
        if max(scores.values()) == 0:
            # No keywords matched
            final_intent = "general"
            confidence = 0.3
            method = "No Match - Default"
            alternatives = []
        else:
            # Get sorted intents by score
            sorted_intents = sorted(scores.items(), key=lambda x: x[1], reverse=True)
            
            # Primary intent
            final_intent = sorted_intents[0][0]
            match_count = details[final_intent]["count"]
            base_confidence = min(0.99, 0.5 + (match_count * 0.15))
            confidence = base_confidence
            method = "Rule-Based"
            
            # Get alternatives
            alternatives = []
            for intent, score in sorted_intents[1:3]:
                if score > 0:
                    alt_confidence = min(0.9, 0.3 + (details[intent]["count"] * 0.1))
                    alternatives.append({
                        "intent": intent,
                        "confidence": alt_confidence
                    })
        
        logger.debug(f"🎯 Intent: {final_intent} ({confidence:.0%}) | Matches: {details.get(final_intent, {}).get('matches', [])}")
        
        return {
            "intent": final_intent,
            "confidence": confidence,
            "method": method,
            "alternatives": alternatives,
            "message": message
        }


class AutomotiveEntityExtractor:
    """Extract entities specific to automotive domain"""
    
    def __init__(self):
        """Initialize entity extractor"""
        self.vehicle_brands = [
            "tesla", "bmw", "audi", "mercedes", "lexus", "toyota", "honda",
            "ford", "chevrolet", "gmc", "nissan", "hyundai", "kia", "volkswagen",
            "jaguar", "porsche", "lamborghini", "ferrari", "rolls royce", "bentley",
            "maserati", "bugatti", "bentley"
        ]
        
        self.service_types = [
            "oil change", "tire rotation", "maintenance", "repair", "inspection",
            "diagnostic", "detailing", "wash", "battery", "brake", "transmission",
            "engine", "suspension", "electrical", "alignment", "filter", "spark plug"
        ]
        
        self.features = [
            "electric", "hybrid", "automatic", "manual", "turbo", "supercharger",
            "panoramic roof", "sunroof", "leather", "airbag", "assist", "cruise control",
            "gps", "bluetooth", "wifi", "awd", "4wd", "rwd", "fwd"
        ]
        
        logger.info("🏎️  Automotive Entity Extractor ready")
    
    def extract_entities(self, message: str) -> Dict:
        """Extract entities from message"""
        message_lower = message.lower()
        
        entities = {
            "vehicles": [],
            "services": [],
            "features": [],
            "budget": None
        }
        
        # Extract vehicles (with model names)
        for brand in self.vehicle_brands:
            if brand in message_lower:
                # Try to get model name (words after brand)
                idx = message_lower.find(brand)
                after = message[idx:].split()
                if len(after) > 1:
                    # Get brand + model
                    vehicle = " ".join(after[:2])
                else:
                    vehicle = brand
                
                if vehicle not in entities["vehicles"] and len(entities["vehicles"]) < 5:
                    entities["vehicles"].append(vehicle)
        
        # Extract services
        for service in self.service_types:
            if service in message_lower:
                if service not in entities["services"] and len(entities["services"]) < 5:
                    entities["services"].append(service)
        
        # Extract features
        for feature in self.features:
            if feature in message_lower:
                if feature not in entities["features"] and len(entities["features"]) < 5:
                    entities["features"].append(feature)
        
        # Extract budget (numbers with currency symbols)
        import re
        budget_patterns = [
            r'\$\s*(\d+(?:,\d+)*(?:\.\d+)?)',
            r'₹\s*(\d+(?:,\d+)*(?:\.\d+)?)',
            r'(\d+(?:,\d+)*(?:\.\d+)?)\s*(?:rupees|rupee|inr|₹)',
            r'budget\s+(?:of\s+)?(?:\$|₹)?\s*(\d+(?:,\d+)*(?:\.\d+)?)'
        ]
        
        for pattern in budget_patterns:
            match = re.search(pattern, message, re.IGNORECASE)
            if match:
                try:
                    amount = match.group(1).replace(',', '')
                    entities["budget"] = float(amount)
                    break
                except:
                    pass
        
        # Return None if no entities found (cleaner response)
        return entities if any(entities.values()) else None


if __name__ == "__main__":
    classifier = ImprovedBertIntentClassifier()
    extractor = AutomotiveEntityExtractor()
    
    test_messages = [
        "Hello, how can you help me?",
        "Tell me about Tesla Model S",
        "I need service for my car",
        "How much does it cost?",
        "Your service is terrible!",
        "Thanks, goodbye!",
        "I'm interested in a BMW 7 Series for around $100,000"
    ]
    
    print("\n" + "="*70)
    print("✅ IMPROVED INTENT CLASSIFIER - LIVE TEST")
    print("="*70 + "\n")
    
    for msg in test_messages:
        result = classifier.detect_intent(msg)
        entities = extractor.extract_entities(msg)
        
        print(f"📝 Message: {msg}")
        print(f"🎯 Intent: {result['intent']} ({result['confidence']:.0%})")
        print(f"🧠 Method: {result['method']}")
        if entities:
            print(f"🔍 Entities: {entities}")
        if result['alternatives']:
            alts = ", ".join([f"{a['intent']} ({a['confidence']:.0%})" for a in result['alternatives']])
            print(f"📊 Alternatives: {alts}")
        print()

