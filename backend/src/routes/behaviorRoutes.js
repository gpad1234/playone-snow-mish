const express = require('express');
const router = express.Router();
const behaviorController = require('../controllers/behaviorController');

// GET routes
router.get('/', behaviorController.getAllBehaviors);
router.get('/stats', behaviorController.getStatistics);
router.get('/summary', behaviorController.getBehaviorSummary);
router.get('/species', behaviorController.getSpeciesList);
router.get('/species/:species', behaviorController.getBehaviorsBySpecies);
router.get('/:id', behaviorController.getBehaviorById);

// DELETE routes
router.delete('/:id', behaviorController.deleteBehavior);

module.exports = router;
