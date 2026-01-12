# Technical Specification - Animal Behavior AI System

## 1. System Overview

### 1.1 Purpose
A full-stack web application that autonomously discovers, extracts, and analyzes animal behavior data from web sources using AI-powered natural language processing.

### 1.2 High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                       Frontend Layer                         │
│  React SPA (Port 3000)                                      │
│  - Material-UI Components                                   │
│  - Chart.js Visualizations                                  │
│  - Axios HTTP Client                                        │
└──────────────────────┬──────────────────────────────────────┘
                       │ REST API
                       │ HTTP/JSON
┌──────────────────────▼──────────────────────────────────────┐
│                      Backend Layer                           │
│  Express.js Server (Port 5000)                              │
│  ┌─────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │  Controllers │  │   Services   │  │    Models    │      │
│  │  - Behavior  │  │  - Scraper   │  │  - Behavior  │      │
│  │  - Scrape    │  │  - AI/NLP    │  │              │      │
│  └──────┬──────┘  └──────┬───────┘  └──────┬───────┘      │
└─────────┼─────────────────┼──────────────────┼──────────────┘
          │                 │                  │
          │        ┌────────▼────────┐         │
          │        │ External APIs   │         │
          │        │ - OpenAI GPT-4o │         │
          │        │ - Web Sources   │         │
          │        └─────────────────┘         │
          │                                     │
          │         ┌───────────────────────────▼──┐
          └────────►│   SQLite Database           │
                    │   animal-behavior.db        │
                    └─────────────────────────────┘
```

## 2. Technology Stack

### 2.1 Backend
| Component | Technology | Version | Purpose |
|-----------|-----------|---------|----------|
| Runtime | Node.js | 22.21.0 | JavaScript execution environment |
| Framework | Express.js | 4.18.2 | Web server and API routing |
| Database | SQLite | - | Embedded relational database |
| DB Driver | sqlite3 | 5.1.7 | Node.js SQLite interface |
| Web Scraping | Puppeteer | 21.7.0 | Headless browser for dynamic sites |
| HTML Parsing | Cheerio | 1.0.0-rc.12 | Fast HTML/XML parser |
| AI/NLP | OpenAI API | 4.24.1 | GPT-4o-mini for text extraction |
| HTTP Client | Axios | 1.6.2 | External API requests |

### 2.2 Frontend
| Component | Technology | Version | Purpose |
|-----------|-----------|---------|----------|
| Framework | React | 18.2.0 | UI component library |
| UI Components | Material-UI | 5.15.0 | Design system |
| Charts | Chart.js | 4.4.1 | Data visualization |
| Chart Integration | react-chartjs-2 | 5.2.0 | React wrapper for Chart.js |
| HTTP Client | Axios | 1.6.2 | API communication |
| Routing | React Router | 6.x | Client-side navigation |

### 2.3 DevOps
| Component | Technology | Purpose |
|-----------|-----------|---------|
| Containerization | Docker | Application isolation |
| Orchestration | Docker Compose | Multi-container management |
| Web Server | Nginx | Static file serving, reverse proxy |
| Process Manager | Nodemon | Development auto-reload |

## 3. Database Schema

### 3.1 SQLite Schema Definition

```sql
CREATE TABLE behaviors (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  species TEXT NOT NULL,
  behavior TEXT NOT NULL,
  context TEXT,
  source_url TEXT NOT NULL,
  source_site_name TEXT,
  confidence REAL DEFAULT 0.0,
  tags TEXT,                      -- JSON array stored as text
  environmental_factors TEXT,     -- JSON array stored as text
  seasonality TEXT,
  social_interaction TEXT,
  raw_text TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_species ON behaviors(species);
CREATE INDEX idx_source_url ON behaviors(source_url);
CREATE INDEX idx_created_at ON behaviors(created_at);
```

### 3.2 Data Model

**Behavior Entity**
```typescript
interface Behavior {
  id: number;
  species: string;              // e.g., "Wolf", "Dolphin"
  behavior: string;             // Description of behavior
  context: string;              // Environmental/situational context
  source_url: string;           // Original data source
  source_site_name: string;     // Domain name
  confidence: number;           // AI confidence score (0.0-1.0)
  tags: string[];               // Categorization tags
  environmental_factors: string[]; // Environmental influences
  seasonality: string;          // Seasonal patterns
  social_interaction: string;   // Social behavior type
  raw_text: string;             // Original scraped text (max 500 chars)
  created_at: Date;
  updated_at: Date;
}
```

## 4. API Specification

### 4.1 Base URL
```
http://localhost:5000/api
```

### 4.2 Endpoints

#### 4.2.1 Health Check
```http
GET /health
```
**Response:** `200 OK`
```json
{
  "status": "healthy",
  "timestamp": "2026-01-12T10:30:00Z"
}
```

#### 4.2.2 Get All Behaviors
```http
GET /api/behaviors
```
**Query Parameters:**
- `page` (number, default: 1) - Page number
- `limit` (number, default: 50) - Items per page
- `species` (string, optional) - Filter by species
- `tags` (string, optional) - Filter by tag

**Response:** `200 OK`
```json
{
  "data": [
    {
      "id": 1,
      "species": "Wolf",
      "behavior": "Howling in chorus at dawn",
      "context": "Pack coordination and territory marking",
      "source_url": "https://example.com/wolf-behavior",
      "source_site_name": "example.com",
      "confidence": 0.92,
      "tags": ["vocalization", "social"],
      "environmental_factors": ["dawn", "pack-size-6"],
      "seasonality": "year-round",
      "social_interaction": "pack coordination",
      "raw_text": "Wolves howl together at dawn...",
      "created_at": "2026-01-12T08:15:00Z",
      "updated_at": "2026-01-12T08:15:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 50,
    "total": 150,
    "totalPages": 3
  }
}
```

#### 4.2.3 Get Behavior by ID
```http
GET /api/behaviors/:id
```
**Response:** `200 OK` or `404 Not Found`

#### 4.2.4 Get Statistics
```http
GET /api/behaviors/stats
```
**Response:** `200 OK`
```json
{
  "totalBehaviors": 150,
  "uniqueSpecies": 42,
  "averageConfidence": 0.87,
  "topSpecies": [
    { "species": "Wolf", "count": 23 },
    { "species": "Dolphin", "count": 18 }
  ],
  "recentBehaviors": 45
}
```

#### 4.2.5 Scrape Single URL
```http
POST /api/scrape
Content-Type: application/json
```
**Request Body:**
```json
{
  "url": "https://example.com/animal-behavior"
}
```
**Response:** `200 OK`
```json
{
  "success": true,
  "behaviorCount": 3,
  "url": "https://example.com/animal-behavior"
}
```

#### 4.2.6 Scrape Multiple URLs
```http
POST /api/scrape/multiple
Content-Type: application/json
```
**Request Body:**
```json
{
  "urls": [
    "https://example.com/wolves",
    "https://example.com/dolphins"
  ]
}
```
**Response:** `200 OK`
```json
{
  "success": true,
  "totalBehaviors": 7,
  "results": [
    {
      "url": "https://example.com/wolves",
      "behaviorCount": 4,
      "status": "success"
    },
    {
      "url": "https://example.com/dolphins",
      "behaviorCount": 3,
      "status": "success"
    }
  ]
}
```

## 5. Backend Architecture

### 5.1 Directory Structure
```
backend/
├── src/
│   ├── config/
│   │   └── database.js          # SQLite connection & init
│   ├── controllers/
│   │   ├── behaviorController.js # Behavior CRUD operations
│   │   └── scrapeController.js   # Scraping orchestration
│   ├── models/
│   │   └── Behavior.js           # Data access layer
│   ├── routes/
│   │   ├── behaviorRoutes.js     # Behavior endpoints
│   │   └── scrapeRoutes.js       # Scraping endpoints
│   ├── services/
│   │   ├── aiService.js          # OpenAI integration
│   │   └── scraperService.js     # Web scraping logic
│   └── utils/
│       └── helpers.js            # Utility functions
├── data/
│   └── animal-behavior.db        # SQLite database file
├── server.js                     # Application entry point
├── package.json
└── .env                          # Environment variables
```

### 5.2 Service Layer Details

#### 5.2.1 Scraper Service
**File:** `src/services/scraperService.js`

**Responsibilities:**
- Detect dynamic vs. static sites
- Use Puppeteer for JavaScript-heavy sites
- Use Cheerio for static HTML parsing
- Extract main content text
- Handle errors gracefully

**Key Methods:**
```javascript
class ScraperService {
  async scrapeUrl(url)
  // Returns: { text: string, url: string }
  
  async isJavaScriptSite(url)
  // Returns: boolean
  
  async scrapeWithPuppeteer(url)
  // Returns: string (text content)
  
  async scrapeWithCheerio(url)
  // Returns: string (text content)
}
```

#### 5.2.2 AI Service
**File:** `src/services/aiService.js`

**Responsibilities:**
- Interface with OpenAI GPT-4o-mini
- Extract structured behavior data from text
- Handle API errors and retries
- Validate AI responses

**Key Methods:**
```javascript
class AIService {
  async extractBehaviorData(text, sourceUrl)
  // Input: Raw text, source URL
  // Returns: Array<BehaviorData>
  // Uses: OpenAI chat.completions.create()
  // Model: gpt-4o-mini
  // Temperature: 0.3 (deterministic)
  // Response format: JSON object
}
```

**AI Prompt Structure:**
```
System Role: "You are an expert zoologist and data extraction specialist."

User Prompt:
- Analyze text for animal behavior
- Extract: species, behavior, context, tags, metadata
- Return JSON with "behaviors" array
- Include confidence scores
```

### 5.3 Data Flow

**Scraping Workflow:**
```
1. User submits URLs via frontend
   ↓
2. POST /api/scrape/multiple
   ↓
3. scrapeController.scrapeMultiple()
   ↓
4. For each URL:
   a. scraperService.scrapeUrl(url)
   b. aiService.extractBehaviorData(text, url)
   c. Behavior.create(behaviorData)
   ↓
5. Return aggregated results
```

**Data Retrieval Workflow:**
```
1. Frontend requests behaviors
   ↓
2. GET /api/behaviors?page=1&limit=50
   ↓
3. behaviorController.getAllBehaviors()
   ↓
4. Behavior.findAll(filters, pagination)
   ↓
5. Return paginated results
```

## 6. Frontend Architecture

### 6.1 Directory Structure
```
frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── BehaviorList.js      # Display behavior cards
│   │   ├── FilterPanel.js       # Search/filter controls
│   │   ├── ScrapeForm.js        # URL input form
│   │   └── Statistics.js        # Dashboard charts
│   ├── services/
│   │   └── api.js               # Axios API client
│   ├── App.js                   # Main application
│   ├── App.css
│   └── index.js
├── package.json
└── .env
```

### 6.2 Component Hierarchy

```
App
├── Statistics
│   └── Chart.js (Bar chart)
├── ScrapeForm
│   ├── TextField (URL input)
│   ├── Button (Submit)
│   └── Alert (Success/Error)
├── FilterPanel
│   ├── TextField (Search)
│   └── Select (Species filter)
└── BehaviorList
    └── BehaviorCard[] (Grid of behaviors)
        ├── Card
        ├── CardContent
        └── Chip[] (Tags)
```

### 6.3 State Management

**App.js State:**
```javascript
const [behaviors, setBehaviors] = useState([]);
const [filteredBehaviors, setFilteredBehaviors] = useState([]);
const [statistics, setStatistics] = useState({});
const [loading, setLoading] = useState(false);
const [searchTerm, setSearchTerm] = useState('');
const [selectedSpecies, setSelectedSpecies] = useState('');
```

**Data Flow:**
1. Component mounts → `fetchBehaviors()`
2. User scrapes → `handleScrape()` → refetch data
3. User filters → update `filteredBehaviors`
4. Statistics auto-calculate from `behaviors`

### 6.4 API Service

**File:** `src/services/api.js`

```javascript
const API_BASE_URL = 'http://localhost:5000/api';

export const behaviorAPI = {
  getAll: (params) => axios.get(`${API_BASE_URL}/behaviors`, { params }),
  getById: (id) => axios.get(`${API_BASE_URL}/behaviors/${id}`),
  getStats: () => axios.get(`${API_BASE_URL}/behaviors/stats`)
};

export const scrapeAPI = {
  scrapeOne: (url) => axios.post(`${API_BASE_URL}/scrape`, { url }),
  scrapeMultiple: (urls) => axios.post(`${API_BASE_URL}/scrape/multiple`, { urls })
};
```

## 7. AI/ML Integration

### 7.1 OpenAI Configuration

**Model:** `gpt-4o-mini`
**Temperature:** `0.3` (low for consistency)
**Response Format:** JSON object
**Max Tokens:** Default (auto-calculated)

### 7.2 Extraction Strategy

**Input:** Raw text (max 3000 characters)
**Output:** Structured JSON

**JSON Schema:**
```json
{
  "behaviors": [
    {
      "species": "string",
      "behavior": "string",
      "context": "string",
      "tags": ["string"],
      "metadata": {
        "environmentalFactors": ["string"],
        "seasonality": "string",
        "socialInteraction": "string"
      },
      "confidence": 0.0-1.0
    }
  ]
}
```

### 7.3 Error Handling

- **401 Unauthorized:** Invalid API key
- **429 Rate Limited:** Exponential backoff
- **500 Server Error:** Return empty array, log error
- **Parse Error:** Return empty array, log response

## 8. Environment Configuration

### 8.1 Backend .env
```env
# Server
PORT=5000
NODE_ENV=development

# Database
DATABASE_PATH=./data/animal-behavior.db

# OpenAI
OPENAI_API_KEY=sk-proj-...

# Optional
LOG_LEVEL=info
```

### 8.2 Frontend .env
```env
REACT_APP_API_URL=http://localhost:5000/api
```

## 9. Deployment

### 9.1 Docker Setup

**docker-compose.yml:**
```yaml
version: '3.8'
services:
  backend:
    build: ./backend
    ports:
      - "5000:5000"
    environment:
      - DATABASE_PATH=/app/data/animal-behavior.db
      - OPENAI_API_KEY=${OPENAI_API_KEY}
    volumes:
      - ./data:/app/data

  frontend:
    build: ./frontend
    ports:
      - "80:80"
    depends_on:
      - backend
```

### 9.2 Deployment Script

**deploy.sh:**
1. Build Docker images
2. Run database migrations
3. Start containers
4. Health checks
5. Verify API connectivity

## 10. Testing Strategy

### 10.1 Unit Tests
- Model methods (CRUD operations)
- Service functions (scraping, AI extraction)
- API utilities

### 10.2 Integration Tests
- API endpoint responses
- Database operations
- OpenAI API integration

### 10.3 E2E Tests
- Complete scraping workflow
- Frontend user interactions
- Data visualization rendering

### 10.4 Test Tools
- Jest (unit/integration)
- Supertest (API testing)
- React Testing Library (component tests)

## 11. Performance Considerations

### 11.1 Backend Optimizations
- Database indexing on `species`, `created_at`
- Connection pooling (though SQLite is single-connection)
- Pagination for large datasets
- Async/await throughout

### 11.2 Frontend Optimizations
- React.memo for expensive components
- Debounced search inputs
- Virtual scrolling for large lists
- Code splitting with React.lazy

### 11.3 Scraping Optimizations
- Parallel URL processing with Promise.all()
- Request rate limiting
- Cache scraped content (optional)
- Timeout configurations

## 12. Security

### 12.1 API Security
- CORS configured for frontend origin
- Input validation on all endpoints
- SQL injection prevention (parameterized queries)
- Rate limiting on scraping endpoints

### 12.2 Environment Security
- `.env` excluded from version control
- API keys never exposed to frontend
- HTTPS in production
- Helmet.js for HTTP headers

## 13. Monitoring & Logging

### 13.1 Backend Logging
- Request/response logging
- Error stack traces
- AI extraction metrics
- Database query performance

### 13.2 Metrics
- Scraping success rate
- AI extraction accuracy
- API response times
- Database query times

## 14. Future Enhancements

### 14.1 Planned Features
- Video URL processing with computer vision
- User authentication and saved searches
- Export data to CSV/JSON
- Advanced filtering (date ranges, confidence thresholds)
- Real-time scraping with WebSockets
- Scheduled scraping jobs

### 14.2 Scalability
- Migrate to PostgreSQL for multi-user support
- Redis caching layer
- Message queue for scraping jobs (Bull/Redis)
- Horizontal scaling with load balancer

---

**Document Version:** 1.0  
**Last Updated:** January 12, 2026  
**Maintained By:** Development Team
