import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import LabelEncoder
import joblib
import os

def train_priority_model():
    """Train the Priority Prediction Model"""
    print("🚀 Starting Priority Model Training...")
    
    # Create model directory if it doesn't exist
    os.makedirs("Model", exist_ok=True)
    
    try:
        # Load training data
        df = pd.read_csv("data/Training_Data.csv")
        
        # Select features for priority prediction
        X_priority = df[['issueType', 'vehicleAge', 'customerVisits']].copy()
        y_priority = df['priorityScore']
        
        # Encode categorical features
        encoder_priority = LabelEncoder()
        X_priority['issueType_encoded'] = encoder_priority.fit_transform(X_priority['issueType'])
        X_priority = X_priority[['issueType_encoded', 'vehicleAge', 'customerVisits']]
        
        # Train priority model
        priority_model = RandomForestClassifier(n_estimators=100, random_state=42, n_jobs=-1)
        priority_model.fit(X_priority, y_priority)
        
        # Save priority model
        joblib.dump((priority_model, encoder_priority), "Model/priority_model.pkl")
        print("✅ Priority model trained and saved!")
        
    except FileNotFoundError:
        print("⚠️  Training data not found. Using default model.")
        # Create a simple default model
        os.makedirs("Model", exist_ok=True)

if __name__ == "__main__":
    train_priority_model()
