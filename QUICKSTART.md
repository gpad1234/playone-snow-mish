# 🚀 Quick Start Guide

Get the Animal Behavior AI system up and running in 5 minutes!

## Prerequisites

- Node.js 18+ installed
- npm or yarn
- OpenAI API key ([get one here](https://platform.openai.com/api-keys))

## 1️⃣ Clone & Install (2 min)

```bash
# Clone the repository
git clone <your-repo-url>
cd snow-mish1

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

## 2️⃣ Configure Environment (1 min)

Create a `.env` file in the **root directory** OR **backend directory**:

```bash
# Copy this template
PORT=5000
DATABASE_PATH=./data/animal-behavior.db
OPENAI_API_KEY=sk-proj-your-key-here
NODE_ENV=development
JWT_SECRET=temp-secret-for-development-only
JWT_EXPIRES_IN=24h
```

⚠️ **For development**, you can use `JWT_SECRET=temp-secret-for-development-only`

🔐 **For production**, generate a secure secret:
```bash
./generate-jwt-secret.sh
```

## 3️⃣ Start the Application (30 sec)

**Option A: Using npm scripts from root**
```bash
# From root directory
npm run dev
```

**Option B: Manual start**
```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend (in a new terminal)
cd frontend
npm start
```

The app will automatically open at `http://localhost:3000` 🎉

## 4️⃣ First Login (1 min)

1. You'll see a **Login/Register** page
2. Click the **"Register"** tab
3. Create your account:
   - Username: Choose any (≥3 characters)
   - Email: Your email address
   - Password: Choose a password (≥6 characters)
4. Click **"Register"** button
5. You're automatically logged in! 🎊

## 5️⃣ Try It Out (30 sec)

1. **Paste a URL** with animal behavior content
   - Example: Any article about wildlife, animals, nature
   - Try: Wikipedia animal pages, nature blogs, wildlife sites

2. Click **"Scrape URL"**

3. Watch the AI extract behavior data! 🤖

4. View the results in the dashboard

## 🎯 What's Next?

### Explore Features
- ✅ View all extracted behaviors
- ✅ Filter by species
- ✅ See statistics dashboard
- ✅ Scrape multiple URLs at once

### Customize
- Modify AI prompts in `backend/src/services/aiService.js`
- Adjust UI in `frontend/src/components/`
- Add new scraping sources
- Enhance data visualization

### Deploy
When ready for production:
1. Follow [DEPLOYMENT_CHECKLIST.md](DEPLOYMENT_CHECKLIST.md)
2. Generate secure JWT_SECRET
3. Enable HTTPS
4. Configure production environment

## 🆘 Troubleshooting

### Port Already in Use
```bash
# Change ports in .env
PORT=5001  # Backend
# Frontend: Change in package.json
```

### OpenAI API Errors
- Verify your API key is correct
- Check you have credits/billing enabled
- Ensure key has proper permissions

### Database Errors
```bash
# Reset database (deletes all data)
rm backend/data/animal-behavior.db
# Restart backend - it will recreate the database
```

### Authentication Not Working
- Check JWT_SECRET is set in .env
- Clear browser localStorage
- Check browser console for errors

### Can't Login/Register
- Ensure backend is running on port 5000
- Check backend console for errors
- Verify CORS is properly configured

## 📊 Example URLs to Test

Try these URLs for scraping:
- Wildlife articles from National Geographic
- Animal behavior sections on Wikipedia
- Nature documentary transcripts
- Scientific articles about animals
- Zoo or aquarium animal information pages

## 💡 Tips

1. **Development Mode**: Use simple JWT_SECRET
2. **Browser Console**: Check for helpful error messages (F12)
3. **Backend Logs**: Watch terminal for scraping progress
4. **Database**: Located in `backend/data/animal-behavior.db`
5. **Logout**: Click user icon in top-right corner

## 📚 Learn More

- **[README.md](README.md)** - Main documentation
- **[TECH_SPEC.md](TECH_SPEC.md)** - Technical details
- **[AUTH_SETUP.md](AUTH_SETUP.md)** - Authentication guide

## ✅ Success Checklist

You're all set when you can:
- [ ] Backend running without errors
- [ ] Frontend loads at localhost:3000
- [ ] Successfully register a new account
- [ ] Successfully login with credentials
- [ ] Scrape a URL and see results
- [ ] View behaviors in the dashboard
- [ ] Filter by species

---

**🎉 Congratulations! You're ready to discover animal behaviors with AI!**

Need help? Check the troubleshooting section above or review the detailed documentation.
