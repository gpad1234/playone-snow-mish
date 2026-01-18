# Animal Behavior AI - Web Data Retrieval System

A full-stack application that uses AI to retrieve and analyze animal behavior data from the web. Built with React, Node.js, and powered by AI/ML models for natural language processing.

## 🚀 Features

- **🔐 Secure Authentication**: JWT-based login system to protect API keys
- **Web Scraping**: Automated data collection from nature websites, scientific journals, and forums
- **AI Processing**: NLP-powered extraction of animal behavior insights from unstructured text
- **Data Visualization**: Interactive charts and filtering for behavior patterns
- **Real-time Updates**: Live data fetching and processing
- **Structured Storage**: SQLite database for efficient data management

## 📋 Tech Stack

### Backend
- Node.js & Express
- Puppeteer (web scraping)
- OpenAI API (NLP processing)
- SQLite (database)
- TensorFlow.js (optional ML)

### Frontend
- React
- Axios (API calls)
- Chart.js / D3.js (data visualization)
- Material-UI (UI components)

## 🛠️ Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd snow-mish1
```

2. Install all dependencies:
```bash
npm run install:all
```

3. Set up environment variables:

Create `.env` file in the root directory (already created):
```env
PORT=5000
DATABASE_PATH=./data/animal-behavior.db
OPENAI_API_KEY=your_openai_api_key_here
NODE_ENV=development

# Authentication (REQUIRED for production)
JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_EXPIRES_IN=24h
```

**🔐 For Production:** Generate a secure JWT secret:
```bash
./generate-jwt-secret.sh
```

4. Run the application:
```bash
npm run dev
```

The backend will run on `http://localhost:5000` and frontend on `http://localhost:3000`

## 🔐 Authentication

The system now includes secure authentication to protect the OpenAI API keys:

### First Time Setup
1. Start the application and navigate to `http://localhost:3000`
2. You'll see the login/register page
3. Click "Register" tab to create an account
4. Enter username (≥3 chars), email, and password (≥6 chars)
5. After registration, you'll be automatically logged in

### Features
- ✅ JWT-based authentication
- ✅ Bcrypt password hashing
- ✅ Protected scraping endpoints
- ✅ Automatic token management
- ✅ Session persistence

**📖 For detailed authentication documentation, see [AUTH_SETUP.md](AUTH_SETUP.md)**

## 📁 Project Structure

```
.
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   └── utils/
│   └── server.js
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── services/
│       └── App.js
└── package.json
```

## 🔧 API Endpoints

### Public Endpoints
- `GET /api/behaviors` - Get all animal behaviors
- `GET /api/behaviors/:id` - Get specific behavior
- `GET /api/behaviors/species/:species` - Filter by species
- `GET /api/behaviors/stats` - Get behavior statistics

### Authentication Endpoints
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (requires auth)

### Protected Endpoints (Require Authentication)
- `POST /api/scrape` - Trigger web scraping (protected)
- `POST /api/scrape/multiple` - Scrape multiple URLs (protected)

## 🎯 Usage

1. Navigate to the frontend at `http://localhost:3000`
2. Register/Login with your credentials
3. Enter a URL to scrape animal behavior data (e.g., wildlife articles)
4. View extracted behaviors in the dashboard
5. Filter by species or other attributes
6. Analyze behavior patterns with visualizations

## 📊 Data Structure

Animal behavior data is structured as:
```json
{
  "species": "Wolf",
  "behavior": "Pack hunting",
  "context": "Winter season, prey scarcity",
  "source": "nature.com",
  "timestamp": "2026-01-12",
  "confidence": 0.95
}
```

## 🚀 Deployment

### Docker
```bash
docker-compose up --build
```

### Manual Deployment
1. Build frontend: `cd frontend && npm run build`
2. Deploy backend to your preferred hosting service
3. Set production environment variables (including JWT_SECRET)
4. Review [DEPLOYMENT_CHECKLIST.md](DEPLOYMENT_CHECKLIST.md)
5. Enable HTTPS (required for secure token transmission)

## 📚 Documentation

- **[TECH_SPEC.md](TECH_SPEC.md)** - Complete technical specification
- **[AUTH_SETUP.md](AUTH_SETUP.md)** - Authentication setup guide
- **[DEPLOYMENT_CHECKLIST.md](DEPLOYMENT_CHECKLIST.md)** - Pre-deployment checklist
- **[IMPLEMENTATION_SUMMARY.md](IMPLEMENTATION_SUMMARY.md)** - Recent changes summary

## 🤝 Contributing

Contributions welcome! Please read the contributing guidelines before submitting PRs.

## 📝 License

MIT License - see LICENSE file for details

## ⚠️ Legal Notice

Ensure compliance with website terms of service and robots.txt when scraping data. This project is for educational purposes.
