const { getDatabase } = require('../config/database');

class Behavior {
  // Create a new behavior
  static create(data) {
    return new Promise((resolve, reject) => {
      const db = getDatabase();
      
      const tags = Array.isArray(data.tags) ? JSON.stringify(data.tags) : null;
      const envFactors = data.metadata?.environmentalFactors 
        ? JSON.stringify(data.metadata.environmentalFactors) 
        : null;

      const query = `
        INSERT INTO behaviors (
          species, behavior, context, source_url, source_site_name,
          confidence, tags, environmental_factors, seasonality,
          social_interaction, raw_text,
          domain_classification, nutrition_indicators, environment_indicators,
          health_indicators, behavioral_interaction_type, mental_state_indicators
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `;

      db.run(query, [
        data.species,
        data.behavior,
        data.context || null,
        data.source?.url || null,
        data.source?.siteName || null,
        data.confidence || 0,
        tags,
        envFactors,
        data.metadata?.seasonality || null,
        data.metadata?.socialInteraction || null,
        data.rawText || null,
        // Five Domains Model fields
        data.domainClassification || null,
        data.nutritionIndicators || null,
        data.environmentIndicators || null,
        data.healthIndicators || null,
        data.behavioralInteractionType || null,
        data.mentalStateIndicators || null
      ], function(err) {
        if (err) {
          reject(err);
          return;
        }
        Behavior.findById(this.lastID)
          .then(resolve)
          .catch(reject);
      });
    });
  }

  // Create multiple behaviors
  static async createMany(dataArray) {
    const results = [];
    for (const data of dataArray) {
      try {
        const result = await this.create(data);
        results.push(result);
      } catch (err) {
        console.error('Error creating behavior:', err);
      }
    }
    return results;
  }

  // Find behavior by ID
  static findById(id) {
    return new Promise((resolve, reject) => {
      const db = getDatabase();
      db.get('SELECT * FROM behaviors WHERE id = ?', [id], (err, row) => {
        if (err) {
          reject(err);
          return;
        }
        resolve(row ? this._formatBehavior(row) : null);
      });
    });
  }

  // Find all behaviors with filters
  static findAll(options = {}) {
    return new Promise((resolve, reject) => {
      const db = getDatabase();
      const { species, tag, page = 1, limit = 20, sortBy = 'scraped_at', order = 'DESC' } = options;
      
      let query = 'SELECT * FROM behaviors WHERE 1=1';
      const params = [];

      if (species) {
        query += ' AND species LIKE ?';
        params.push(`%${species}%`);
      }

      if (tag) {
        query += ' AND tags LIKE ?';
        params.push(`%${tag}%`);
      }

      query += ` ORDER BY ${sortBy} ${order.toUpperCase()}`;
      query += ' LIMIT ? OFFSET ?';
      params.push(limit, (page - 1) * limit);

      db.all(query, params, (err, rows) => {
        if (err) {
          reject(err);
          return;
        }
        resolve(rows.map(row => this._formatBehavior(row, true)));
      });
    });
  }

  // Count behaviors with filters
  static count(options = {}) {
    return new Promise((resolve, reject) => {
      const db = getDatabase();
      const { species, tag } = options;
      
      let query = 'SELECT COUNT(*) as count FROM behaviors WHERE 1=1';
      const params = [];

      if (species) {
        query += ' AND species LIKE ?';
        params.push(`%${species}%`);
      }

      if (tag) {
        query += ' AND tags LIKE ?';
        params.push(`%${tag}%`);
      }

      db.get(query, params, (err, row) => {
        if (err) {
          reject(err);
          return;
        }
        resolve(row.count);
      });
    });
  }

  // Find by species
  static findBySpecies(species) {
    return new Promise((resolve, reject) => {
      const db = getDatabase();
      db.all(
        'SELECT * FROM behaviors WHERE species LIKE ? ORDER BY scraped_at DESC',
        [`%${species}%`],
        (err, rows) => {
          if (err) {
            reject(err);
            return;
          }
          resolve(rows.map(row => this._formatBehavior(row, true)));
        }
      );
    });
  }

  // Get distinct species
  static getDistinctSpecies() {
    return new Promise((resolve, reject) => {
      const db = getDatabase();
      db.all('SELECT DISTINCT species FROM behaviors ORDER BY species', [], (err, rows) => {
        if (err) {
          reject(err);
          return;
        }
        resolve(rows.map(row => row.species));
      });
    });
  }

  // Get statistics
  static getStatistics() {
    return new Promise((resolve, reject) => {
      const db = getDatabase();
      
      const queries = [
        () => new Promise((res, rej) => 
          db.get('SELECT COUNT(*) as count FROM behaviors', [], (err, row) => 
            err ? rej(err) : res(row.count)
          )
        ),
        () => new Promise((res, rej) => 
          db.get('SELECT COUNT(DISTINCT species) as count FROM behaviors', [], (err, row) => 
            err ? rej(err) : res(row.count)
          )
        ),
        () => new Promise((res, rej) => 
          db.get('SELECT COUNT(DISTINCT source_site_name) as count FROM behaviors WHERE source_site_name IS NOT NULL', [], (err, row) => 
            err ? rej(err) : res(row.count)
          )
        ),
        () => new Promise((res, rej) => 
          db.all(`SELECT species as _id, COUNT(*) as count FROM behaviors GROUP BY species ORDER BY count DESC LIMIT 10`, [], (err, rows) => 
            err ? rej(err) : res(rows)
          )
        ),
        () => new Promise((res, rej) => 
          db.all('SELECT tags FROM behaviors WHERE tags IS NOT NULL', [], (err, rows) => 
            err ? rej(err) : res(rows)
          )
        )
      ];

      Promise.all(queries.map(q => q()))
        .then(([totalBehaviors, uniqueSpecies, uniqueSources, topSpecies, allTags]) => {
          const tagCounts = {};
          
          allTags.forEach(row => {
            try {
              const tags = JSON.parse(row.tags);
              tags.forEach(tag => {
                tagCounts[tag] = (tagCounts[tag] || 0) + 1;
              });
            } catch (e) {
              // Skip invalid JSON
            }
          });

          const topTags = Object.entries(tagCounts)
            .map(([tag, count]) => ({ _id: tag, count }))
            .sort((a, b) => b.count - a.count)
            .slice(0, 10);

          resolve({
            totalBehaviors,
            uniqueSpecies,
            uniqueSources,
            topSpecies,
            topTags
          });
        })
        .catch(reject);
    });
  }

  // Delete behavior by ID
  static delete(id) {
    return new Promise((resolve, reject) => {
      const db = getDatabase();
      db.run('DELETE FROM behaviors WHERE id = ?', [id], function(err) {
        if (err) {
          reject(err);
          return;
        }
        resolve({ changes: this.changes });
      });
    });
  }

  // Format behavior object
  static _formatBehavior(row, excludeRawText = false) {
    if (!row) return null;

    const behavior = {
      _id: row.id,
      id: row.id,
      species: row.species,
      behavior: row.behavior,
      context: row.context,
      source: {
        url: row.source_url,
        siteName: row.source_site_name
      },
      confidence: row.confidence,
      tags: row.tags ? JSON.parse(row.tags) : [],
      // Five Domains Model structure
      fiveDomains: {
        primaryDomain: row.domain_classification,
        nutritionIndicators: row.nutrition_indicators ? JSON.parse(row.nutrition_indicators) : null,
        environmentIndicators: row.environment_indicators ? JSON.parse(row.environment_indicators) : null,
        healthIndicators: row.health_indicators ? JSON.parse(row.health_indicators) : null,
        behavioralInteractionType: row.behavioral_interaction_type,
        mentalStateIndicators: row.mental_state_indicators ? JSON.parse(row.mental_state_indicators) : null
      },
      metadata: {
        environmentalFactors: row.environmental_factors ? JSON.parse(row.environmental_factors) : [],
        seasonality: row.seasonality,
        socialInteraction: row.social_interaction
      },
      scrapedAt: row.scraped_at,
      createdAt: row.created_at,
      updatedAt: row.updated_at
    };

    if (!excludeRawText && row.raw_text) {
      behavior.rawText = row.raw_text;
    }

    return behavior;
  }
}

module.exports = Behavior;
