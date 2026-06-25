const taskService = require('../services/taskService');

const taskController = {
  // @desc    Get all tasks for logged in user with filters
  // @route   GET /api/tasks
  // @access  Private
  getTasks: async (req, res, next) => {
    try {
      const { search, status, sort } = req.query;
      const tasks = await taskService.getTasks(req.user.id, { search, status, sort });
      
      res.json({
        success: true,
        tasks
      });
    } catch (error) {
      next(error);
    }
  },

  // @desc    Create a new task
  // @route   POST /api/tasks
  // @access  Private
  createTask: async (req, res, next) => {
    try {
      const { title, description, status } = req.body;

      // Server-side validation
      if (!title || !title.trim()) {
        res.status(400);
        throw new Error('Task title is required');
      }

      if (status && !['Pending', 'In Progress', 'Completed'].includes(status)) {
        res.status(400);
        throw new Error('Invalid task status. Must be Pending, In Progress, or Completed.');
      }

      const task = await taskService.createTask({
        title,
        description,
        status,
        userId: req.user.id
      });

      res.status(201).json({
        success: true,
        task
      });
    } catch (error) {
      next(error);
    }
  },

  // @desc    Update an existing task
  // @route   PUT /api/tasks/:id
  // @access  Private
  updateTask: async (req, res, next) => {
    try {
      const { id } = req.params;
      const { title, description, status } = req.body;

      // Check if task exists and user owns it
      const task = await taskService.getTaskById(id, req.user.id);
      if (!task) {
        res.status(404);
        throw new Error('Task not found or unauthorized');
      }

      // Validations
      if (title !== undefined && !title.trim()) {
        res.status(400);
        throw new Error('Task title cannot be empty');
      }

      if (status && !['Pending', 'In Progress', 'Completed'].includes(status)) {
        res.status(400);
        throw new Error('Invalid task status. Must be Pending, In Progress, or Completed.');
      }

      const updatedTask = await taskService.updateTask(id, req.user.id, {
        title,
        description,
        status
      });

      res.json({
        success: true,
        task: updatedTask
      });
    } catch (error) {
      next(error);
    }
  },

  // @desc    Delete a task
  // @route   DELETE /api/tasks/:id
  // @access  Private
  deleteTask: async (req, res, next) => {
    try {
      const { id } = req.params;

      // Check if task exists and user owns it
      const task = await taskService.getTaskById(id, req.user.id);
      if (!task) {
        res.status(404);
        throw new Error('Task not found or unauthorized');
      }

      const deleted = await taskService.deleteTask(id, req.user.id);
      if (!deleted) {
        res.status(500);
        throw new Error('Could not delete the task');
      }

      res.json({
        success: true,
        message: 'Task deleted successfully'
      });
    } catch (error) {
      next(error);
    }
  },

  // @desc    Get task statistics for dashboard
  // @route   GET /api/tasks/stats
  // @access  Private
  getTaskStats: async (req, res, next) => {
    try {
      const stats = await taskService.getStats(req.user.id);
      
      res.json({
        success: true,
        stats
      });
    } catch (error) {
      next(error);
    }
  }
};

module.exports = taskController;
