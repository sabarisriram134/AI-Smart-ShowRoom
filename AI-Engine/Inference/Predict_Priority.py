import joblib
import numpy as np
import os
from datetime import datetime
from typing import Dict, Tuple

# Model path
MODEL_PATH = os.path.join(os.path.dirname(__file__), '../Model/priority_model.pkl')

def load_model():
    """Load trained model if available"""
    try:
        if os.path.exists(MODEL_PATH):
            return joblib.load(MODEL_PATH)
        return None
    except Exception as e:
        print(f"Error loading model: {e}")
        return None

model = load_model()

def predict_priority(service_type: str, vehicle_age: int, last_service_days: int, 
                     issue_severity: str, mileage: int = 0, customer_satisfaction: float = 3.5) -> Dict:
    """
    Enhanced priority prediction with multi-factor analysis
    
    Args:
        service_type: breakdown, maintenance, inspection, test_drive, warranty_claim
        vehicle_age: Age in years
        last_service_days: Days since last service (0-5000)
        issue_severity: critical, high, medium, low, none
        mileage: Total kilometers (optional, default 0)
        customer_satisfaction: Previous satisfaction score (0-5)
    
    Returns:
        Dict with priority score, level, recommendations, and ETA
    """
    
    # ========== SEVERITY WEIGHTS ==========
    severity_map = {
        "critical": 0.95,
        "high": 0.75,
        "medium": 0.50,
        "low": 0.25,
        "none": 0.10
    }
    
    # ========== SERVICE TYPE WEIGHTS ==========
    service_map = {
        "breakdown": 0.90,        # Most urgent
        "warranty_claim": 0.80,
        "maintenance": 0.50,
        "inspection": 0.30,
        "test_drive": 0.15
    }
    
    # ========== VEHICLE AGE FACTOR ==========
    # Older vehicles need more frequent service
    age_factor = min(vehicle_age / 12, 1.0)  # Max 1.0 at 12+ years
    
    # ========== SERVICE INTERVAL FACTOR ==========
    # Maximum service interval recommended: 40 days for critical issues
    # 180 days for routine maintenance
    interval_threshold = 180 if issue_severity in ["low", "none"] else 40
    interval_factor = min(last_service_days / interval_threshold, 1.0)
    
    # ========== MILEAGE FACTOR (0-100,000 km) ==========
    ideal_service_km = 10000
    mileage_factor = min(abs(mileage - ideal_service_km) / 50000, 1.0) if mileage > 0 else 0.5
    
    # ========== CUSTOMER SATISFACTION FACTOR ==========
    # Lower satisfaction = higher priority for service quality
    satisfaction_factor = max(0, (5.0 - customer_satisfaction) / 5.0)
    
    # ========== COMPOSITE PRIORITY CALCULATION ==========
    base_severity = severity_map.get(issue_severity.lower(), 0.5)
    base_service = service_map.get(service_type.lower(), 0.4)
    
    # Weighted calculation with multiple factors
    priority_score = (
        base_severity * 0.35 +           # Issue severity: 35%
        base_service * 0.25 +            # Service type: 25%
        interval_factor * 0.20 +         # Service interval: 20%
        age_factor * 0.10 +              # Vehicle age: 10%
        satisfaction_factor * 0.07 +     # Customer satisfaction: 7%
        mileage_factor * 0.03            # Mileage: 3%
    )
    
    # Ensure score is between 0 and 1
    priority_score = max(0, min(priority_score, 1.0))
    
    # ========== PRIORITY LEVEL DETERMINATION ==========
    if priority_score >= 0.85:
        priority_level = "CRITICAL"
        response_time_hours = 1
        estimated_wait = "Immediate"
        icon = "🔴"
    elif priority_score >= 0.70:
        priority_level = "HIGH"
        response_time_hours = 4
        estimated_wait = "< 4 hours"
        icon = "🟠"
    elif priority_score >= 0.50:
        priority_level = "MEDIUM"
        response_time_hours = 24
        estimated_wait = "Today/Tomorrow"
        icon = "🟡"
    elif priority_score >= 0.30:
        priority_level = "LOW"
        response_time_hours = 72
        estimated_wait = "< 3 days"
        icon = "🟢"
    else:
        priority_level = "ROUTINE"
        response_time_hours = 168
        estimated_wait = "< 1 week"
        icon = "⚪"
    
    # ========== RECOMMENDATIONS ==========
    recommendations = []
    
    if last_service_days > 60:
        recommendations.append("Schedule routine maintenance soon")
    
    if issue_severity in ["critical", "high"]:
        recommendations.append("Consider expedited service handling")
    
    if vehicle_age > 8:
        recommendations.append("Comprehensive inspection recommended")
    
    if mileage > 80000 and mileage > 0:
        recommendations.append("Major service may be due")
    
    if customer_satisfaction < 3.0:
        recommendations.append("Service quality improvement plan recommended")
    
    if not recommendations:
        recommendations.append("Routine service - no urgent action required")
    
    # ========== CALCULATE CONFIDENCE SCORE ==========
    # Higher confidence when multiple factors align
    confidence = 0.85 + (0.15 * min(1.0, (last_service_days + vehicle_age + (1 if mileage > 0 else 0)) / 100))
    confidence = min(confidence, 1.0)
    
    return {
        "priority_score": round(priority_score, 3),
        "priority_level": priority_level,
        "icon": icon,
        "confidence": round(confidence, 3),
        "response_time_hours": response_time_hours,
        "estimated_wait": estimated_wait,
        "recommendations": recommendations,
        "factors": {
            "severity_weight": round(base_severity, 3),
            "service_type_weight": round(base_service, 3),
            "service_interval_factor": round(interval_factor, 3),
            "vehicle_age_factor": round(age_factor, 3),
            "mileage_factor": round(mileage_factor, 3),
            "satisfaction_factor": round(satisfaction_factor, 3)
        },
        "metadata": {
            "days_since_service": last_service_days,
            "vehicle_age_years": vehicle_age,
            "issue_severity": issue_severity,
            "service_type": service_type,
            "calculation_method": "Enhanced Multi-Factor Weighted Analysis v2.0"
        }
    }


def predict_priority_batch(requests: list) -> list:
    """Process multiple priority predictions at once for efficiency"""
    results = []
    for req in requests:
        result = predict_priority(
            req.get("service_type", "maintenance"),
            req.get("vehicle_age", 5),
            req.get("last_service_days", 30),
            req.get("issue_severity", "medium"),
            req.get("mileage", 0),
            req.get("customer_satisfaction", 3.5)
        )
        results.append(result)
    return results
