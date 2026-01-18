const { getDatabase } = require('../config/database');
const bcrypt = require('bcryptjs');

class User {
  static async create(username, email, password) {
    const db = getDatabase();
    
    // Hash password
    const saltRounds = 10;
    const password_hash = await bcrypt.hash(password, saltRounds);
    
    return new Promise((resolve, reject) => {
      db.run(
        `INSERT INTO users (username, email, password_hash) VALUES (?, ?, ?)`,
        [username, email, password_hash],
        function(err) {
          if (err) {
            if (err.message.includes('UNIQUE constraint failed')) {
              reject(new Error('Username or email already exists'));
            } else {
              reject(err);
            }
            return;
          }
          resolve({ id: this.lastID, username, email });
        }
      );
    });
  }

  static async findByUsername(username) {
    const db = getDatabase();
    
    return new Promise((resolve, reject) => {
      db.get(
        `SELECT id, username, email, password_hash, created_at, last_login FROM users WHERE username = ?`,
        [username],
        (err, row) => {
          if (err) {
            reject(err);
            return;
          }
          resolve(row || null);
        }
      );
    });
  }

  static async findByEmail(email) {
    const db = getDatabase();
    
    return new Promise((resolve, reject) => {
      db.get(
        `SELECT id, username, email, password_hash, created_at, last_login FROM users WHERE email = ?`,
        [email],
        (err, row) => {
          if (err) {
            reject(err);
            return;
          }
          resolve(row || null);
        }
      );
    });
  }

  static async findById(id) {
    const db = getDatabase();
    
    return new Promise((resolve, reject) => {
      db.get(
        `SELECT id, username, email, created_at, last_login FROM users WHERE id = ?`,
        [id],
        (err, row) => {
          if (err) {
            reject(err);
            return;
          }
          resolve(row || null);
        }
      );
    });
  }

  static async updateLastLogin(id) {
    const db = getDatabase();
    
    return new Promise((resolve, reject) => {
      db.run(
        `UPDATE users SET last_login = CURRENT_TIMESTAMP WHERE id = ?`,
        [id],
        (err) => {
          if (err) {
            reject(err);
            return;
          }
          resolve();
        }
      );
    });
  }

  static async verifyPassword(plainPassword, hashedPassword) {
    return await bcrypt.compare(plainPassword, hashedPassword);
  }

  static async count() {
    const db = getDatabase();
    
    return new Promise((resolve, reject) => {
      db.get(`SELECT COUNT(*) as count FROM users`, (err, row) => {
        if (err) {
          reject(err);
          return;
        }
        resolve(row.count);
      });
    });
  }
}

module.exports = User;
