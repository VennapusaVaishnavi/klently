const Task = require('../models/Task');
const { getDbMode } = require('../config/db');

// In-Memory Database Store for Tasks
const inMemoryTasks = [];
let nextTaskId = 1;

const taskService = {
  // Create a new task
  createTask: async ({ title, description, status, userId }) => {
    const isInMemory = getDbMode();

    if (isInMemory) {
      const newTask = {
        _id: String(nextTaskId++),
        user: String(userId),
        title: title.trim(),
        description: (description || '').trim(),
        status: status || 'Pending',
        createdAt: new Date(),
        updatedAt: new Date()
      };
      inMemoryTasks.push(newTask);
      return { ...newTask };
    } else {
      const newTask = new Task({
        user: userId,
        title,
        description,
        status
      });
      return await newTask.save();
    }
  },

  // Get all tasks for a specific user with filters, search, and sorting
  getTasks: async (userId, { search, status, sort }) => {
    const isInMemory = getDbMode();

    if (isInMemory) {
      let filtered = inMemoryTasks.filter(t => t.user === String(userId));

      // Filter by status
      if (status && ['Pending', 'In Progress', 'Completed'].includes(status)) {
        filtered = filtered.filter(t => t.status === status);
      }

      // Search by title or description
      if (search) {
        const query = search.toLowerCase();
        filtered = filtered.filter(t => 
          t.title.toLowerCase().includes(query) || 
          t.description.toLowerCase().includes(query)
        );
      }

      // Sort by date
      if (sort === 'oldest') {
        filtered.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
      } else {
        // default: newest first
        filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      }

      return filtered.map(t => ({ ...t }));
    } else {
      const query = { user: userId };

      if (status && ['Pending', 'In Progress', 'Completed'].includes(status)) {
        query.status = status;
      }

      if (search) {
        query.$or = [
          { title: { $regex: search, $options: 'i' } },
          { description: { $regex: search, $options: 'i' } }
        ];
      }

      const sortOption = sort === 'oldest' ? { createdAt: 1 } : { createdAt: -1 };
      return await Task.find(query).sort(sortOption);
    }
  },

  // Get task by ID and verify owner
  getTaskById: async (id, userId) => {
    const isInMemory = getDbMode();

    if (isInMemory) {
      const task = inMemoryTasks.find(t => t._id === String(id) && t.user === String(userId));
      return task ? { ...task } : null;
    } else {
      return await Task.findOne({ _id: id, user: userId });
    }
  },

  // Update a task
  updateTask: async (id, userId, { title, description, status }) => {
    const isInMemory = getDbMode();

    if (isInMemory) {
      const index = inMemoryTasks.findIndex(t => t._id === String(id) && t.user === String(userId));
      if (index === -1) return null;

      const updatedTask = {
        ...inMemoryTasks[index],
        title: title !== undefined ? title.trim() : inMemoryTasks[index].title,
        description: description !== undefined ? description.trim() : inMemoryTasks[index].description,
        status: status !== undefined ? status : inMemoryTasks[index].status,
        updatedAt: new Date()
      };

      inMemoryTasks[index] = updatedTask;
      return { ...updatedTask };
    } else {
      const updateData = {};
      if (title !== undefined) updateData.title = title;
      if (description !== undefined) updateData.description = description;
      if (status !== undefined) updateData.status = status;

      return await Task.findOneAndUpdate(
        { _id: id, user: userId },
        { $set: updateData },
        { new: true, runValidators: true }
      );
    }
  },

  // Delete a task
  deleteTask: async (id, userId) => {
    const isInMemory = getDbMode();

    if (isInMemory) {
      const index = inMemoryTasks.findIndex(t => t._id === String(id) && t.user === String(userId));
      if (index === -1) return false;

      inMemoryTasks.splice(index, 1);
      return true;
    } else {
      const result = await Task.deleteOne({ _id: id, user: userId });
      return result.deletedCount > 0;
    }
  },

  // Get task statistics for the dashboard
  getStats: async (userId) => {
    const isInMemory = getDbMode();

    if (isInMemory) {
      const userTasks = inMemoryTasks.filter(t => t.user === String(userId));
      
      const total = userTasks.length;
      const pending = userTasks.filter(t => t.status === 'Pending').length;
      const inProgress = userTasks.filter(t => t.status === 'In Progress').length;
      const completed = userTasks.filter(t => t.status === 'Completed').length;

      return { total, pending, inProgress, completed };
    } else {
      const stats = await Task.aggregate([
        { $match: { user: new require('mongoose').Types.ObjectId(userId) } },
        {
          $group: {
            _id: '$status',
            count: { $sum: 1 }
          }
        }
      ]);

      const result = {
        total: 0,
        pending: 0,
        inProgress: 0,
        completed: 0
      };

      stats.forEach(item => {
        if (item._id === 'Pending') result.pending = item.count;
        if (item._id === 'In Progress') result.inProgress = item.count;
        if (item._id === 'Completed') result.completed = item.count;
      });

      result.total = result.pending + result.inProgress + result.completed;
      return result;
    }
  }
};

module.exports = taskService;
