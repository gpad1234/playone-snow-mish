const Behavior = require('../models/Behavior');
const aiService = require('../services/aiService');

// Get all behaviors with pagination and filtering
exports.getAllBehaviors = async (req, res) => {
  try {
    const { 
      page = 1, 
      limit = 20, 
      species, 
      tag,
      sortBy = 'scraped_at',
      order = 'desc'
    } = req.query;

    const behaviors = await Behavior.findAll({
      species,
      tag,
      page: parseInt(page),
      limit: parseInt(limit),
      sortBy,
      order
    });

    const count = await Behavior.count({ species, tag });

    res.json({
      behaviors,
      totalPages: Math.ceil(count / limit),
      currentPage: parseInt(page),
      totalBehaviors: count
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get behavior by ID
exports.getBehaviorById = async (req, res) => {
  try {
    const behavior = await Behavior.findById(req.params.id);
    
    if (!behavior) {
      return res.status(404).json({ error: 'Behavior not found' });
    }
    
    res.json(behavior);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get behaviors by species
exports.getBehaviorsBySpecies = async (req, res) => {
  try {
    const { species } = req.params;
    const behaviors = await Behavior.findBySpecies(species);
    
    res.json(behaviors);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get unique species list
exports.getSpeciesList = async (req, res) => {
  try {
    const species = await Behavior.getDistinctSpecies();
    res.json(species);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get behavior statistics
exports.getStatistics = async (req, res) => {
  try {
    const stats = await Behavior.getStatistics();
    res.json(stats);
  } catch (error) {
    console.error('Error getting statistics:', error);
    res.status(500).json({ error: error.message });
  }
};

// Get behavior summary using AI
exports.getBehaviorSummary = async (req, res) => {
  try {
    const { species, limit = 50 } = req.query;
    
    const behaviors = species 
      ? await Behavior.findBySpecies(species)
      : await Behavior.findAll({ limit: parseInt(limit) });
    
    if (behaviors.length === 0) {
      return res.status(404).json({ error: 'No behaviors found' });
    }
    
    const summary = await aiService.summarizeBehaviors(behaviors.slice(0, limit));
    
    res.json({ summary, count: behaviors.length });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete behavior by ID
exports.deleteBehavior = async (req, res) => {
  try {
    const result = await Behavior.delete(req.params.id);
    
    if (result.changes === 0) {
      return res.status(404).json({ error: 'Behavior not found' });
    }
    
    res.json({ message: 'Behavior deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
