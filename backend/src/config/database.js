const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');

let db = null;

const initDatabase = () => {
  return new Promise((resolve, reject) => {
    try {
      // Get database path from environment or use default
      const dbPath = process.env.DATABASE_PATH || path.join(__dirname, '../../../data/animal-behavior.db');
      
      // Ensure data directory exists
      const dataDir = path.dirname(dbPath);
      if (!fs.existsSync(dataDir)) {
        fs.mkdirSync(dataDir, { recursive: true });
      }

      // Initialize database
      db = new sqlite3.Database(dbPath, (err) => {
        if (err) {
          console.error(`❌ SQLite Connection Error: ${err.message}`);
          reject(err);
          return;
        }
        
        console.log(`✅ SQLite Database Connected: ${dbPath}`);
        
        // Create behaviors table with Five Domains Model structure
        db.run(`
          CREATE TABLE IF NOT EXISTS behaviors (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            species TEXT NOT NULL,
            behavior TEXT NOT NULL,
            context TEXT,
            source_url TEXT,
            source_site_name TEXT,
            confidence REAL DEFAULT 0,
            tags TEXT,
            
            -- Five Domains Model fields
            domain_classification TEXT,
            nutrition_indicators TEXT,
            environment_indicators TEXT,
            health_indicators TEXT,
            behavioral_interaction_type TEXT,
            mental_state_indicators TEXT,
            
            -- Legacy fields (kept for backward compatibility)
            environmental_factors TEXT,
            seasonality TEXT,
            social_interaction TEXT,
            
            raw_text TEXT,
            scraped_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
          )
        `, (err) => {
          if (err) {
            console.error('Error creating behaviors table:', err);
            reject(err);
            return;
          }
          
          // Create users table for authentication
          db.run(`
            CREATE TABLE IF NOT EXISTS users (
              id INTEGER PRIMARY KEY AUTOINCREMENT,
              username TEXT UNIQUE NOT NULL,
              email TEXT UNIQUE NOT NULL,
              password_hash TEXT NOT NULL,
              created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
              last_login DATETIME
            )
          `, (err) => {
            if (err) {
              console.error('Error creating users table:', err);
              reject(err);
              return;
            }
            
            // Create indexes
            db.run('CREATE INDEX IF NOT EXISTS idx_species ON behaviors(species)');
            db.run('CREATE INDEX IF NOT EXISTS idx_scraped_at ON behaviors(scraped_at)');
            db.run('CREATE INDEX IF NOT EXISTS idx_source_site ON behaviors(source_site_name)');
            db.run('CREATE INDEX IF NOT EXISTS idx_username ON users(username)');
            db.run('CREATE INDEX IF NOT EXISTS idx_email ON users(email)');
            
            resolve(db);
          });
        });
      });
    } catch (error) {
      console.error(`❌ SQLite Connection Error: ${error.message}`);
      reject(error);
    }
  });
};

const getDatabase = () => {
  if (!db) {
    throw new Error('Database not initialized. Call initDatabase() first.');
  }
  return db;
};

const closeDatabase = () => {
  if (db) {
    db.close((err) => {
      if (err) {
        console.error('Error closing database:', err.message);
      } else {
        console.log('✅ SQLite Database Connection Closed');
      }
    });
  }
};

module.exports = { initDatabase, getDatabase, closeDatabase };
