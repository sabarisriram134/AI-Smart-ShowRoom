import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, classification_report
import joblib
import os

def train_priority_model():
    """Train priority prediction model"""
    
    print("🚀 Training Priority Model...")
    
    # Load or generate training data
    data_path = '../data/Training_Data.csv'
    
    if not os.path.exists(data_path):
        print("⚠️  No training data found. Generating synthetic data...")
        data = generate_synthetic_priority_data()
    else:
        data = pd.read_csv(data_path)
    
    # Prepare features
    X = data[['service_urgency', 'vehicle_age', 'last_service_days', 'severity_score']]
    y = (data['priority_score'] > 0.5).astype(int)  # Binary: High/Low priority
    
    # Split data
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y
    )
    
    # Train Random Forest
    model = RandomForestClassifier(
        n_estimators=100,
        max_depth=10,
        random_state=42,
        class_weight='balanced'
    )
    model.fit(X_train, y_train)
    
    # Evaluate
    y_pred = model.predict(X_test)
    accuracy = accuracy_score(y_test, y_pred)
    
    print(f"✅ Model Accuracy: {accuracy:.2%}")
    print("\n📊 Classification Report:")
    print(classification_report(y_test, y_pred, target_names=['Low Priority', 'High Priority']))
    
    # Save model
    os.makedirs('../Model', exist_ok=True)
    joblib.dump(model, '../Model/priority_model.pkl')
    print("💾 Model saved to Model/priority_model.pkl")
    
    return model

def generate_synthetic_priority_data(n_samples=1000):
    """Generate synthetic training data"""
    np.random.seed(42)
    
    data = pd.DataFrame({
        'service_urgency': np.random.uniform(0.2, 0.9, n_samples),
        'vehicle_age': np.random.randint(1, 15, n_samples),
        'last_service_days': np.random.randint(30, 730, n_samples),
        'severity_score': np.random.uniform(0.2, 0.95, n_samples)
    })
    
    # Generate target based on weighted logic
    data['priority_score'] = (
        data['service_urgency'] * 0.4 +
        (data['vehicle_age'] / 15) * 0.2 +
        (data['last_service_days'] / 730) * 0.2 +
        data['severity_score'] * 0.2
    )
    
    # Save synthetic data
    os.makedirs('../data', exist_ok=True)
    data.to_csv('../data/Training_Data.csv', index=False)
    
    return data

if __name__ == "__main__":
    train_priority_model()
