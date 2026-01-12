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
        
        // Create behaviors table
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
            console.error('Error creating table:', err);
            reject(err);
            return;
          }
          
          // Create indexes
          db.run('CREATE INDEX IF NOT EXISTS idx_species ON behaviors(species)');
          db.run('CREATE INDEX IF NOT EXISTS idx_scraped_at ON behaviors(scraped_at)');
          db.run('CREATE INDEX IF NOT EXISTS idx_source_site ON behaviors(source_site_name)');
          
          resolve(db);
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
