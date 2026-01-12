# Animal Behavior AI - Web Data Retrieval System

A full-stack application that uses AI to retrieve and analyze animal behavior data from the web. Built with React, Node.js, and powered by AI/ML models for natural language processing.

## 🚀 Features

- **Web Scraping**: Automated data collection from nature websites, scientific journals, and forums
- **AI Processing**: NLP-powered extraction of animal behavior insights from unstructured text
- **Data Visualization**: Interactive charts and filtering for behavior patterns
- **Real-time Updates**: Live data fetching and processing
- **Structured Storage**: MongoDB database for efficient data management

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
```

4. Run the application:
```bash
npm run dev
```

The backend will run on `http://localhost:5000` and frontend on `http://localhost:3000`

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

- `GET /api/behaviors` - Get all animal behaviors
- `GET /api/behaviors/:id` - Get specific behavior
- `POST /api/scrape` - Trigger web scraping
- `GET /api/behaviors/species/:species` - Filter by species
- `GET /api/stats` - Get behavior statistics

## 🎯 Usage

1. Navigate to the frontend at `http://localhost:3000`
2. Click "Fetch Data" to trigger web scraping
3. Use filters to search by animal species or behavior type
4. View visualizations of behavior patterns and trends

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
3. Set production environment variables
4. Configure MongoDB connection

## 🤝 Contributing

Contributions welcome! Please read the contributing guidelines before submitting PRs.

## 📝 License

MIT License - see LICENSE file for details

## ⚠️ Legal Notice

Ensure compliance with website terms of service and robots.txt when scraping data. This project is for educational purposes.
