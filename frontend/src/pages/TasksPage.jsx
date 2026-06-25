import React, { useEffect, useState, useCallback } from 'react';
import { useToast } from '../context/ToastContext';
import api, { getErrorMessage } from '../services/api';
import TaskFilters from '../components/Tasks/TaskFilters';
import TaskList from '../components/Tasks/TaskList';
import Modal from '../components/Common/Modal';
import TaskForm from '../components/Tasks/TaskForm';
import { Plus, CheckSquare } from 'lucide-react';

const TasksPage = () => {
  const { showToast } = useToast();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formLoading, setFormLoading] = useState(false);

  // Filters State
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortBy, setSortBy] = useState('newest');

  // Modal States
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editTaskData, setEditTaskData] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteTaskId, setDeleteTaskId] = useState(null);

  // Fetch tasks
  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true);
      // Construct API query params
      const params = {};
      if (search.trim()) params.search = search;
      if (statusFilter !== 'All') params.status = statusFilter;
      if (sortBy) params.sort = sortBy;

      const response = await api.get('/tasks', { params });
      if (response.data.success) {
        setTasks(response.data.tasks);
      }
    } catch (error) {
      showToast(getErrorMessage(error), 'error');
    } finally {
      setLoading(false);
    }
  }, [search, statusFilter, sortBy, showToast]);

  // Debounced search trigger (optional, we can trigger on input change immediately or wait)
  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      fetchTasks();
    }, 250); // Small debounce to prevent overloading in-memory/DB requests while typing

    return () => clearTimeout(delayDebounce);
  }, [search, statusFilter, sortBy]);

  // Create task submit
  const handleCreateTask = async (taskData) => {
    setFormLoading(true);
    try {
      const response = await api.post('/tasks', taskData);
      if (response.data.success) {
        showToast('Project task logged successfully!', 'success');
        setIsAddModalOpen(false);
        fetchTasks();
      }
    } catch (error) {
      showToast(getErrorMessage(error), 'error');
    } finally {
      setFormLoading(false);
    }
  };

  // Edit task setup & submit
  const handleEditInit = (task) => {
    setEditTaskData(task);
  };

  const handleEditSubmit = async (taskData) => {
    setFormLoading(true);
    try {
      const response = await api.put(`/tasks/${editTaskData._id}`, taskData);
      if (response.data.success) {
        showToast('Task updated successfully!', 'success');
        setEditTaskData(null);
        fetchTasks();
      }
    } catch (error) {
      showToast(getErrorMessage(error), 'error');
    } finally {
      setFormLoading(false);
    }
  };

  // Delete task setup & confirm
  const handleDeleteInit = (id) => {
    setDeleteTaskId(id);
    setIsDeleteModalOpen(true);
  };

  const handleDeleteConfirm = async () => {
    try {
      const response = await api.delete(`/tasks/${deleteTaskId}`);
      if (response.data.success) {
        showToast('Task removed from dashboard.', 'success');
        setIsDeleteModalOpen(false);
        setDeleteTaskId(null);
        fetchTasks();
      }
    } catch (error) {
      showToast(getErrorMessage(error), 'error');
    }
  };

  const hasActiveFilters = search.trim() !== '' || statusFilter !== 'All';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 animate-[fadeIn_0.3s_ease-out]">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-850 dark:text-white flex items-center gap-2 tracking-tight">
            <CheckSquare className="w-6 h-6 text-emerald-500" />
            Project Task Workspace
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Search, filter, organize, and edit your project goals.
          </p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-semibold text-sm shadow-md shadow-emerald-500/20 transition-all hover:scale-[1.02] active:scale-[0.98] self-start sm:self-center"
        >
          <Plus className="w-4 h-4" />
          Add Task
        </button>
      </div>

      {/* Filters bar */}
      <TaskFilters
        search={search}
        setSearch={setSearch}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        sortBy={sortBy}
        setSortBy={setSortBy}
      />

      {/* Tasks listing area */}
      <div className="space-y-4">
        <TaskList
          tasks={tasks}
          loading={loading}
          onEdit={handleEditInit}
          onDelete={handleDeleteInit}
          hasActiveFilters={hasActiveFilters}
        />
      </div>

      {/* Add Task Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add New Project Task"
      >
        <TaskForm
          onSubmit={handleCreateTask}
          loading={formLoading}
          onCancel={() => setIsAddModalOpen(false)}
        />
      </Modal>

      {/* Edit Task Modal */}
      <Modal
        isOpen={!!editTaskData}
        onClose={() => setEditTaskData(null)}
        title="Edit Project Task"
      >
        <TaskForm
          onSubmit={handleEditSubmit}
          initialData={editTaskData}
          loading={formLoading}
          onCancel={() => setEditTaskData(null)}
        />
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        title="Delete Task Confirmation"
      >
        <div className="space-y-4">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Are you absolutely sure you want to delete this project task? This action is permanent and cannot be undone.
          </p>
          <div className="flex justify-end gap-3 pt-2">
            <button
              onClick={() => setIsDeleteModalOpen(false)}
              className="px-4 py-2 text-sm font-semibold rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleDeleteConfirm}
              className="px-4 py-2 text-sm font-semibold text-white rounded-xl bg-rose-500 hover:bg-rose-600 transition-colors"
            >
              Delete
            </button>
          </div>
        </div>
      </Modal>

    </div>
  );
};

export default TasksPage;
