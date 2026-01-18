# Authentication Setup Guide

## Overview

The Animal Behavior AI system now includes JWT-based authentication to protect the OpenAI API keys before deployment.

## Key Features

✅ **User Registration & Login** - Secure account creation and authentication  
✅ **JWT Token Authentication** - Industry-standard token-based auth  
✅ **Password Hashing** - Bcrypt with 10 salt rounds  
✅ **Protected Endpoints** - Scraping routes require authentication  
✅ **Auto Token Management** - Frontend automatically handles tokens  
✅ **Session Persistence** - Users stay logged in across page refreshes  

## Quick Start

### 1. Set Environment Variables

Add to `backend/.env` or root `.env`:

```env
# Required for production
JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_EXPIRES_IN=24h
```

⚠️ **IMPORTANT:** Change `JWT_SECRET` to a strong random string before deploying to production!

Generate a secure secret:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### 2. Install Dependencies

Backend dependencies already added to package.json:
```bash
cd backend
npm install
```

### 3. Start the Application

```bash
# Start backend (will create users table automatically)
cd backend
npm run dev

# Start frontend (in another terminal)
cd frontend
npm start
```

### 4. First Time Setup

1. Navigate to http://localhost:3000
2. You'll see the login/register page
3. Click "Register" tab and create an account
4. After registration, you'll be automatically logged in

## Authentication Flow

### Registration
1. User submits username (≥3 chars), email, and password (≥6 chars)
2. Password is hashed with bcrypt
3. User stored in database
4. JWT token generated and returned
5. Token stored in localStorage
6. User redirected to main app

### Login
1. User submits username and password
2. Password verified against hash
3. JWT token generated
4. Token stored in localStorage
5. User redirected to main app

### Using the App
- All scraping operations now require authentication
- Token automatically added to API requests
- Session persists across page refreshes
- Token expires after 24 hours (configurable)
- Expired tokens trigger automatic logout

## Protected Endpoints

These endpoints now require authentication:
- `POST /api/scrape` - Single URL scraping
- `POST /api/scrape/multiple` - Multiple URL scraping

Public endpoints (no auth required):
- `GET /api/behaviors` - View behaviors
- `GET /api/behaviors/:id` - View single behavior
- `GET /api/behaviors/stats` - View statistics
- `POST /api/auth/register` - Create account
- `POST /api/auth/login` - Login

## Database Schema

New `users` table created automatically:

```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  last_login DATETIME
);
```

## API Usage Examples

### Register
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "johndoe",
    "email": "john@example.com",
    "password": "securepass123"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "johndoe",
    "password": "securepass123"
  }'
```

### Scrape (Protected)
```bash
curl -X POST http://localhost:5000/api/scrape \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "url": "https://example.com/animal-behavior"
  }'
```

## Security Best Practices

### Before Production Deployment

1. **Change JWT_SECRET**: Generate a strong random secret
   ```bash
   node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
   ```

2. **Use HTTPS**: Always use HTTPS in production to protect tokens in transit

3. **Environment Variables**: Never commit `.env` files to version control

4. **Database Backup**: Regularly backup the SQLite database including user data

5. **Consider Enhancements**:
   - Add email verification
   - Implement password reset
   - Use httpOnly cookies instead of localStorage
   - Add rate limiting on auth endpoints
   - Implement token refresh mechanism

## Troubleshooting

### "Invalid token" errors
- Token might be expired (default 24h)
- User should logout and login again
- Check JWT_SECRET is same between restarts

### Can't register user
- Check username is ≥3 characters
- Check password is ≥6 characters
- Check email is valid format
- Username and email must be unique

### Database errors
- Ensure `data/` directory is writable
- Delete `data/animal-behavior.db` to reset (loses all data)
- Check file permissions

## Files Modified

### Backend
- ✅ `backend/package.json` - Added bcryptjs & jsonwebtoken
- ✅ `backend/src/config/database.js` - Added users table creation
- ✅ `backend/src/models/User.js` - New user model
- ✅ `backend/src/middleware/auth.js` - New JWT auth middleware
- ✅ `backend/src/controllers/authController.js` - New auth endpoints
- ✅ `backend/src/routes/authRoutes.js` - New auth routes
- ✅ `backend/src/routes/scrapeRoutes.js` - Protected with auth
- ✅ `backend/server.js` - Added auth routes

### Frontend
- ✅ `frontend/src/components/AuthPage.js` - New login/register UI
- ✅ `frontend/src/services/api.js` - Auto token management
- ✅ `frontend/src/App.js` - Auth state management & routing

### Documentation
- ✅ `TECH_SPEC.md` - Comprehensive auth documentation

## Support

For issues or questions:
1. Check the TECH_SPEC.md for detailed technical documentation
2. Review error messages in browser console and server logs
3. Verify environment variables are set correctly
4. Ensure all dependencies are installed

---

**Last Updated:** January 16, 2026
