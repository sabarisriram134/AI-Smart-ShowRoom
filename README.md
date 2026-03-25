# SmartShowroom AI (MVP Trans-Logistics)

A comprehensive, full-stack logistics and showroom management system. The platform integrates a modern React frontend with a robust Node.js backend and an intelligent Python AI engine for analytics, recommendations, and intent classification.

## 🚀 Key Features

- **Authentication System**: Secure JWT-based authentication.
- **Dashboard & Analytics**: Real-time tracking and Recharts-based interactive visualizations.
- **AI Smart Advisor**: Integrated AI system (utilizing BERT intent classification) for actionable logistics and showroom recommendations.
- **Responsive Design**: Premium UI/UX featuring Tailwind CSS, Framer Motion, and 3D effects.
- **Service Management**: Complete ticketing, service queue, and inventory management capabilities.

## 📋 Tech Stack

### Frontend (Port 3000)
- React 18
- React Router 6
- Tailwind CSS
- Framer Motion & Recharts
- Axios

### Backend (Port 5000)
- Node.js & Express
- MongoDB (via Mongoose)
- JWT Authentication

### AI Engine (Port 8000)
- Python & FastAPI
- Scikit-Learn & Joblib
- Advanced Intent Classification Models (`priority_model.pkl`, `risk_model.pkl`)

## 📦 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v16.0.0 or higher)
- [Python](https://www.python.org/) 
- MongoDB (running locally or accessed via cluster URI in `.env`)

### Installation & Startup

The project includes convenient PowerShell scripts that automate the entire setup and startup process for all three services.

**1. First-time Setup & Run**
To automatically download all `npm` modules and start the system, open PowerShell from the project root and run:
```powershell
.\install_and_start_all.ps1
```

**2. Standard Startup**
If you have already installed the dependencies, you can launch all services (Frontend, Backend, and AI Engine) in separate terminals by running:
```powershell
.\start-all-services.ps1
```

## 🗺️ System URLs

Once the services are booted, they will be available at:

- **Frontend Application:** [http://localhost:3000](http://localhost:3000)
- **Backend API Server:** [http://localhost:5000](http://localhost:5000)
- **AI Engine Endpoints:** [http://localhost:8000](http://localhost:8000)
- **AI Swagger Documentation:** [http://localhost:8000/docs](http://localhost:8000/docs)

*(Note: Ensure your `.env` files in both frontend and backend are configured appropriately if you are pointing to remote resources.)*

## 📁 Project Structure

```text
AI-SmartShowroom/
├── frontend/            # React UI platform
├── backend/             # Node/Express API server
├── AI-Engine/           # intelligent models & FastAPI server
├── ...                  # PowerShell runner scripts
└── README.md            # You are here!
```

---
*Developed for MVP Trans-Logistics.*
