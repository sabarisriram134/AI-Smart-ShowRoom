import pandas as pd
import numpy as np
from sklearn.ensemble import GradientBoostingClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, roc_auc_score
import joblib
import os

def train_risk_model():
    """Train vehicle risk prediction model"""
    
    print("🚀 Training Risk Model...")
    
    # Generate synthetic data
    data = generate_synthetic_risk_data()
    
    # Features
    X = data[['mileage', 'age_years', 'service_count', 'incidents']]
    y = (data['risk_score'] > 0.5).astype(int)
    
    # Split
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42
    )
    
    # Train Gradient Boosting
    model = GradientBoostingClassifier(
        n_estimators=100,
        learning_rate=0.1,
        max_depth=5,
        random_state=42
    )
    model.fit(X_train, y_train)
    
    # Evaluate
    y_pred = model.predict(X_test)
    y_proba = model.predict_proba(X_test)[:, 1]
    
    accuracy = accuracy_score(y_test, y_pred)
    auc = roc_auc_score(y_test, y_proba)
    
    print(f"✅ Accuracy: {accuracy:.2%}")
    print(f"✅ AUC-ROC: {auc:.3f}")
    
    # Save
    os.makedirs('../Model', exist_ok=True)
    joblib.dump(model, '../Model/risk_model.pkl')
    print("💾 Model saved to Model/risk_model.pkl")
    
    return model

def generate_synthetic_risk_data(n_samples=1000):
    np.random.seed(42)
    
    data = pd.DataFrame({
        'mileage': np.random.randint(5000, 250000, n_samples),
        'age_years': np.random.randint(1, 20, n_samples),
        'service_count': np.random.randint(0, 30, n_samples),
        'incidents': np.random.randint(0, 8, n_samples)
    })
    
    data['risk_score'] = (
        (data['mileage'] / 200000) * 0.3 +
        (data['age_years'] / 15) * 0.25 +
        (1 - data['service_count'] / 30) * 0.2 +
        (data['incidents'] / 8) * 0.25
    )
    
    return data

if __name__ == "__main__":
    train_risk_model()
