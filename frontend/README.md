# MVP Trans-Logistics Frontend

A modern, feature-rich React-based frontend for the MVP Trans-Logistics platform. This application provides intelligent logistics management with AI-powered analytics, real-time tracking, and premium UI/UX design.

## 🚀 Key Features

- **Authentication System**: JWT-based authentication with persistent login
- **Dashboard**: Real-time shipment tracking, fleet analytics, and quick actions
- **AI Smart Advisor**: Chat interface with AI-powered logistics recommendations
- **Responsive Design**: Mobile-first approach optimized for all devices
- **Modern UI/UX**: Dark theme with smooth animations and 3D effects
- **Data Visualization**: Interactive charts and analytics using Recharts
- **Protected Routes**: Route-level access control based on authentication
- **Real-time Updates**: Live shipment tracking and status updates
- **Service Management**: Queue management, ticket support, and service tracking

## 📋 Tech Stack

- **React 18.2.0** - UI framework
- **React Router 6** - Client-side routing
- **Axios** - HTTP client with interceptors
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Smooth animations
- **Recharts** - Data visualization
- **Three.js** - 3D particle effects
- **Lucide React** - Icon library

## 📦 Installation

### Prerequisites

- Node.js v16.0.0 or higher
- npm v8.0.0 or higher
- Git (optional)

### Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment:**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` with your configuration:
   ```env
   REACT_APP_API_URL=http://localhost:5000/api
   REACT_APP_AI_ENGINE_URL=http://localhost:8000
   PORT=3000
   ```

3. **Start development server:**
   ```bash
   npm start
   ```
   
   The app will open at `http://localhost:3000`

## 🗂️ Project Structure

```
frontend/
├── public/
│   └── index.html
├── src/
│   ├── api/
│   │   ├── apiClient.js          # Axios instance with interceptors
│   │   └── geminiService.js      # AI integration
│   ├── components/
│   │   ├── Charts.jsx            # Data visualization
│   │   ├── Navbar.jsx            # Navigation
│   │   ├── Sidebar.jsx           # Dashboard sidebar
│   │   ├── ProtectedRoute.jsx    # Route protection
│   │   └── SmartAdvisor.jsx      # AI chat
│   ├── Context/
│   │   └── AuthContext.jsx       # Global auth state
│   ├── Pages/
│   │   ├── Home.jsx              # Landing page
│   │   ├── Login.jsx             # Auth page
│   │   ├── Dashboard.jsx         # Main dashboard
│   │   ├── Profile.jsx           # User profile
│   │   ├── BuyingAssistant.jsx   # AI advisor
│   │   ├── ComparisionBoard.jsx  # Comparison tools
│   │   ├── Sales.jsx             # Analytics
│   │   ├── ServiceQueue.jsx      # Services
│   │   ├── Tickets.jsx           # Support
│   │   └── InventoryManager.jsx  # Fleet management
│   ├── App.jsx
│   ├── index.js
│   └── index.css
├── package.json
├── tailwind.config.js
├── .env.example
└── README.md
```

## 🔐 Authentication

The app uses JWT tokens for authentication:

1. User logs in with email/password
2. Backend returns JWT token
3. Token stored in localStorage
4. Token automatically attached to API requests
5. Auto-redirect to login on token expiry (401)

```javascript
const { login, logout, user, isAuthenticated } = useAuth();

// Login
const result = await login(email, password);

// Logout
logout();
```

## 🛣️ Routes

| Route | Type | Description |
|-------|------|-------------|
| `/` | Public | Landing page |
| `/login` | Public | Login/Register |
| `/dashboard` | Protected | Main dashboard |
| `/profile` | Protected | User profile |
| `/buying-assistant` | Protected | AI advisor |
| `/comparison` | Protected | Comparison board |
| `/sales` | Protected | Sales analytics |
| `/service-queue` | Protected | Service queue |
| `/tickets` | Protected | Support tickets |
| `/inventory` | Protected | Fleet management |

## 🎨 Customization

### Colors

Edit `tailwind.config.js`:

```javascript
colors: {
  primary: '#3d3d8e',      // Brand color
  accent: {
    blue: '#00D4FF',
    green: '#00FF41',
    orange: '#FFA500',
  },
  dark: {
    DEFAULT: '#0a0a0f',
    light: '#0f0f1a',
    lighter: '#1a1a2e',
  }
}
```

### API Configuration

Update `.env`:
```env
REACT_APP_API_URL=https://your-api.com/api
REACT_APP_AI_ENGINE_URL=https://your-ai-engine.com
```

## 📱 Available Scripts

```bash
npm start          # Start development server
npm test           # Run tests
npm run build      # Production build
npm run eject      # Eject from CRA (irreversible)
```

## 🚀 Deployment

### Vercel
```bash
vercel
```

### Netlify
```bash
npm run build
netlify deploy --prod --dir=build
```

### Traditional Server
```bash
npm run build
# Upload build/ folder to your server
# Configure for SPA routing
```

## 🔧 Development

- **Hot Reload**: Changes automatically refresh
- **DevTools**: React DevTools browser extension
- **Console**: Check browser console for errors
- **Network Tab**: Monitor API calls
- **Responsive Testing**: Test on different breakpoints

## 📊 API Endpoints

The app expects these backend endpoints:

### Authentication
- `POST /auth/login` - User login
- `POST /auth/register` - User registration
- `GET /auth/me` - Get current user

### AI Services
- `POST /ai/logistics-recommendation`
- `POST /ai/optimize-route`
- `POST /ai/predict-demand`
- `POST /ai/chat`

### Data
- `GET /shipments`
- `GET /fleet`
- `GET /analytics`
- `POST /tickets`

## 🐛 Troubleshooting

**Port 3000 already in use:**
```bash
PORT=3001 npm start
```

**Module not found:**
```bash
rm -rf node_modules package-lock.json
npm install
```

**API calls failing:**
- Check `.env` has correct `REACT_APP_API_URL`
- Verify backend server is running
- Check browser console for CORS errors

**Build fails:**
```bash
rm -rf node_modules/.cache
npm update
```

## 🔒 Security

- JWT token management
- Protected routes
- Auto-logout on expiry
- Input validation
- Environment variables for sensitive data
- XSS protection
- CORS headers support

## 📚 Additional Resources

- See [SETUP.md](./SETUP.md) for detailed setup guide
- Check [.env.example](./.env.example) for configuration
- Review code comments for implementation details

## 🌐 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers

## 📄 License

MIT License - Free to use and modify

## 👥 Credits

- Design: MVP Logistics
- Icons: Lucide React
- Animations: Framer Motion
- UI: Tailwind CSS
- Charts: Recharts

## 📞 Support

For issues or questions:
- Check [SETUP.md](./SETUP.md)
- Review code comments
- Check browser console
- Verify backend API running

---

**Last Updated:** February 2026  
**Version:** 1.0.0
