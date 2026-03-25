import joblib
import numpy as np
import os
from typing import Dict, List

MODEL_PATH = os.path.join(os.path.dirname(__file__), '../Model/risk_model.pkl')

def load_model():
    try:
        if os.path.exists(MODEL_PATH):
            return joblib.load(MODEL_PATH)
        return None
    except Exception as e:
        print(f"Error loading risk model: {e}")
        return None

model = load_model()

def predict_risk(mileage: int, age_years: int, service_history_count: int, 
                 incident_count: int, last_service_days: int = 0, 
                 fuel_type: str = "petrol", transmission: str = "manual") -> Dict:
    """
    Enhanced vehicle maintenance risk prediction with multiple factors
    
    Args:
        mileage: Total kilometers driven (0-300,000+)
        age_years: Vehicle age in years (0-20+)
        service_history_count: Number of previous services (0-200+)
        incident_count: Number of reported incidents/breakdowns (0-50+)
        last_service_days: Days since last service (optional)
        fuel_type: 'petrol', 'diesel', 'hybrid', 'electric'
        transmission: 'manual', 'automatic', 'cvt'
    
    Returns:
        Dict with risk score, level, recommendations, and factors
    """
    
    # ========== MILEAGE RISK CALCULATION ==========
    # Optimal mileage ranges
    if fuel_type == "diesel":
        optimal_mileage_yearly = 15000  # Diesel better for long distances
    elif fuel_type == "electric":
        optimal_mileage_yearly = 12000  # EVs less affected by mileage
    else:
        optimal_mileage_yearly = 12000
    
    expected_mileage = optimal_mileage_yearly * age_years
    mileage_deviation = abs(mileage - expected_mileage)
    mileage_risk = min(mileage_deviation / (expected_mileage + 1), 1.0)
    
    # High mileage vehicles require more care
    if mileage > 150000:
        mileage_risk = max(mileage_risk, 0.7)
    
    # ========== AGE RISK CALCULATION ==========
    # Vehicles over 10 years have exponentially increased risk
    if age_years > 15:
        age_risk = 0.95
    elif age_years > 10:
        age_risk = min((age_years - 10) / 5 * 0.5 + 0.5, 1.0)
    else:
        age_risk = age_years / 20
    
    # ========== SERVICE HISTORY RISK ==========
    # Ideal service frequency: at least every 6 months or 10,000 km
    ideal_services = max(age_years * 2, mileage // 10000)
    if service_history_count == 0:
        service_risk = 0.95
    else:
        service_risk = 1.0 - min(service_history_count / (ideal_services + 1), 1.0)
    
    # ========== INCIDENT RISK ==========
    # Each incident increases risk exponentially
    if incident_count == 0:
        incident_risk = 0.0
    elif incident_count <= 2:
        incident_risk = incident_count * 0.15
    else:
        incident_risk = min(0.30 + (incident_count - 2) * 0.15, 1.0)
    
    # ========== SERVICE INTERVAL RISK ==========
    service_interval_risk = 0.0
    if last_service_days > 0:
        # Overdue service increases risk
        if last_service_days > 180:
            service_interval_risk = 0.8
        elif last_service_days > 120:
            service_interval_risk = 0.5
        elif last_service_days > 60:
            service_interval_risk = 0.2
    
    # ========== TRANSMISSION TYPE RISK ==========
    transmission_risk = {
        "cvt": 0.35,         # Higher reliability issues
        "automatic": 0.25,
        "manual": 0.15       # Lower risk, simpler mechanics
    }
    trans_risk = transmission_risk.get(transmission.lower(), 0.2)
    
    # ========== FUEL TYPE RISK ==========
    fuel_risk = {
        "electric": 0.1,     # Lower maintenance
        "hybrid": 0.2,
        "diesel": 0.25,
        "petrol": 0.3        # Standard risk
    }
    fuel_risk_val = fuel_risk.get(fuel_type.lower(), 0.25)
    
    # ========== COMPOSITE RISK CALCULATION ==========
    risk_score = (
        mileage_risk * 0.25 +            # Mileage: 25%
        age_risk * 0.25 +                # Age: 25%
        service_risk * 0.20 +            # Service history: 20%
        incident_risk * 0.20 +           # Incidents: 20%
        service_interval_risk * 0.05 +   # Service interval: 5%
        (trans_risk + fuel_risk_val) * 0.025  # transmission/fuel: 5%
    )
    
    risk_score = max(0, min(risk_score, 1.0))
    
    # ========== RISK LEVEL DETERMINATION ==========
    if risk_score >= 0.80:
        risk_level = "CRITICAL"
        recommendation_level = "Immediate inspection required"
        color = "🔴"
    elif risk_score >= 0.60:
        risk_level = "HIGH"
        recommendation_level = "Schedule urgent service"
        color = "🟠"
    elif risk_score >= 0.40:
        risk_level = "MEDIUM"
        recommendation_level = "Service recommended soon"
        color = "🟡"
    elif risk_score >= 0.20:
        risk_level = "LOW"
        recommendation_level = "Routine maintenance"
        color = "🟢"
    else:
        risk_level = "MINIMAL"
        recommendation_level = "Normal monitoring"
        color = "🟢"
    
    # ========== DETAILED RECOMMENDATIONS ==========
    recommendations = []
    
    if mileage_risk > 0.6:
        if mileage > expected_mileage:
            recommendations.append("High mileage detected - recommend comprehensive inspection")
        else:
            recommendations.append("Unusual low mileage - may indicate idle vehicle, check battery health")
    
    if age_risk > 0.5:
        recommendations.append(f"Vehicle is {age_years} years old - major service due")
        recommendations.append("Consider full diagnostic check for hidden issues")
    
    if service_risk > 0.6:
        recommendations.append(f"Only {service_history_count} services recorded - establish regular maintenance")
        recommendations.append("Create preventive maintenance plan")
    
    if incident_count > 2:
        recommendations.append(f"Multiple incidents ({incident_count}) reported - detailed assessment needed")
        recommendations.append("Review mechanical repairs and parts history")
    
    if last_service_days > 120:
        recommendations.append(f"Last service {last_service_days} days ago - overdue for maintenance")
    
    if fuel_type == "electric" and age_years > 5:
        recommendations.append("Battery health check recommended for aging EV")
    
    if not recommendations:
        recommendations.append("Vehicle in good condition - continue regular maintenance")
    
    # ========== COST IMPACT ESTIMATE ==========
    # Estimate potential repair costs based on risk
    if risk_level == "CRITICAL":
        estimated_cost_inr = 50000  # Major repairs
    elif risk_level == "HIGH":
        estimated_cost_inr = 25000  # Significant repairs
    elif risk_level == "MEDIUM":
        estimated_cost_inr = 10000  # Routine maintenance
    else:
        estimated_cost_inr = 3000   # Minor service
    
    return {
        "risk_score": round(risk_score, 3),
        "risk_level": risk_level,
        "color": color,
        "recommendation": recommendation_level,
        "estimated_cost_inr": estimated_cost_inr,
        "confidence": round(0.80 + (0.20 * min(1.0, service_history_count / 10)), 3),
        "detailed_recommendations": recommendations,
        "risk_factors": {
            "mileage_risk": round(mileage_risk, 3),
            "age_risk": round(age_risk, 3),
            "service_history_risk": round(service_risk, 3),
            "incident_risk": round(incident_risk, 3),
            "service_interval_risk": round(service_interval_risk, 3),
            "transmission_risk": round(trans_risk, 3),
            "fuel_type_risk": round(fuel_risk_val, 3)
        },
        "vehicle_profile": {
            "mileage": mileage,
            "age_years": age_years,
            "service_count": service_history_count,
            "incident_count": incident_count,
            "fuel_type": fuel_type,
            "transmission": transmission,
            "expected_mileage": int(expected_mileage),
            "last_service_days": last_service_days
        },
        "metadata": {
            "calculation_method": "Enhanced Multi-Factor Risk Assessment v2.0",
            "factors_considered": 7
        }
    }


def predict_risk_batch(requests: List[Dict]) -> List[Dict]:
    """Process multiple risk predictions at once"""
    results = []
    for req in requests:
        result = predict_risk(
            req.get("mileage", 0),
            req.get("age_years", 5),
            req.get("service_history_count", 10),
            req.get("incident_count", 0),
            req.get("last_service_days", 0),
            req.get("fuel_type", "petrol"),
            req.get("transmission", "manual")
        )
        results.append(result)
    return results
