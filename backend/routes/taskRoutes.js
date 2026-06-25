const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');
const { protect } = require('../middleware/authMiddleware');

// Protect all task routes
router.use(protect);

router.route('/')
  .get(taskController.getTasks)
  .post(taskController.createTask);

router.route('/stats')
  .get(taskController.getTaskStats);

router.route('/:id')
  .put(taskController.updateTask)
  .delete(taskController.deleteTask);

module.exports = router;
