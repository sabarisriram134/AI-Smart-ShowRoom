"""Train all ML models"""
from train_priority import train_priority_model
from train_risk import train_risk_model

def train_all_models():
    print("="*50)
    print("🤖 AI SMART SHOWROOM - MODEL TRAINING")
    print("="*50)
    
    # Train Priority Model
    print("\n1️⃣  PRIORITY MODEL")
    print("-"*50)
    train_priority_model()
    
    # Train Risk Model
    print("\n2️⃣  RISK MODEL")
    print("-"*50)
    train_risk_model()
    
    print("\n" + "="*50)
    print("✅ ALL MODELS TRAINED SUCCESSFULLY!")
    print("="*50)

if __name__ == "__main__":
    train_all_models()
