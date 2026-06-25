import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import api, { getErrorMessage } from '../services/api';
import StatsSummary from '../components/Dashboard/StatsSummary';
import TaskCard from '../components/Tasks/TaskCard';
import Modal from '../components/Common/Modal';
import TaskForm from '../components/Tasks/TaskForm';
import { Plus, ArrowRight, FolderKanban, CheckSquare, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [stats, setStats] = useState(null);
  const [recentTasks, setRecentTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formLoading, setFormLoading] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editTaskData, setEditTaskData] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteTaskId, setDeleteTaskId] = useState(null);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [statsRes, tasksRes] = await Promise.all([
        api.get('/tasks/stats'),
        api.get('/tasks?sort=newest')
      ]);

      if (statsRes.data.success) {
        setStats(statsRes.data.stats);
      }
      if (tasksRes.data.success) {
        setRecentTasks(tasksRes.data.tasks.slice(0, 3));
      }
    } catch (error) {
      showToast(getErrorMessage(error), 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  // Handle Quick Task Submit
  const handleCreateTask = async (taskData) => {
    setFormLoading(true);
    try {
      const response = await api.post('/tasks', taskData);
      if (response.data.success) {
        showToast('Project task created successfully!', 'success');
        setIsAddModalOpen(false);
        fetchDashboardData();
      }
    } catch (error) {
      showToast(getErrorMessage(error), 'error');
    } finally {
      setFormLoading(false);
    }
  };

  // Quick edits on task card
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
        fetchDashboardData();
      }
    } catch (error) {
      showToast(getErrorMessage(error), 'error');
    } finally {
      setFormLoading(false);
    }
  };

  // Quick delete triggers
  const handleDeleteInit = (id) => {
    setDeleteTaskId(id);
    setIsDeleteModalOpen(true);
  };

  const handleDeleteConfirm = async () => {
    try {
      const response = await api.delete(`/tasks/${deleteTaskId}`);
      if (response.data.success) {
        showToast('Task deleted successfully!', 'success');
        setIsDeleteModalOpen(false);
        setDeleteTaskId(null);
        fetchDashboardData();
      }
    } catch (error) {
      showToast(getErrorMessage(error), 'error');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-[fadeIn_0.3s_ease-out]">
      
      {/* Welcome Banner */}
      <div className="glass relative rounded-3xl p-6 sm:p-8 border border-slate-200/50 dark:border-slate-800/50 overflow-hidden shadow-sm">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 dark:bg-emerald-500/5 rounded-full filter blur-3xl opacity-30 -mr-16 -mt-16" />
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-450 bg-emerald-50 dark:bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-200/30">
              <Sparkles className="w-3.5 h-3.5" />
              Welcome back, Student
            </div>
            <h1 className="text-3xl font-extrabold text-slate-850 dark:text-white leading-tight">
              Hello, {user?.name}!
            </h1>
            <p className="text-sm text-slate-505 dark:text-slate-400">
              Here is an overview of your mini projects and tasks. Keep up the good work!
            </p>
          </div>

          <button
            onClick={() => setIsAddModalOpen(true)}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-semibold text-sm shadow-md shadow-emerald-500/20 transition-all hover:scale-[1.02] active:scale-[0.98] select-none"
          >
            <Plus className="w-4 h-4" />
            Quick Add Project
          </button>
        </div>
      </div>

      {/* Metrics Section */}
      <div className="space-y-3.5">
        <h3 className="text-lg font-bold text-slate-800 dark:text-slate-205 flex items-center gap-2">
          Project Metrics
        </h3>
        <StatsSummary stats={stats} loading={loading} />
      </div>

      {/* Grid: Recent Tasks & Welcome Instructions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        
        {/* Recent Tasks list */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2">
              <CheckSquare className="w-5 h-5 text-emerald-500" />
              Recent Tasks
            </h3>
            <Link 
              to="/tasks" 
              className="text-xs font-bold text-emerald-650 dark:text-emerald-450 hover:text-emerald-700 dark:hover:text-emerald-350 flex items-center gap-1 transition-colors"
            >
              View All Tasks
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {loading ? (
            <div className="space-y-4">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="glass h-24 rounded-2xl animate-pulse border border-slate-200/50 dark:border-slate-800/50" />
              ))}
            </div>
          ) : recentTasks.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-4">
              {recentTasks.map(task => (
                <TaskCard
                  key={task._id}
                  task={task}
                  onEdit={handleEditInit}
                  onDelete={handleDeleteInit}
                />
              ))}
            </div>
          ) : (
            <div className="glass flex flex-col items-center justify-center p-8 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 text-center min-h-[200px]">
              <FolderKanban className="w-8 h-8 text-slate-400 dark:text-slate-650 mb-3 animate-float" />
              <p className="text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
                No active tasks
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xs">
                You don't have any projects logged yet. Click "Quick Add Project" to record your school work.
              </p>
            </div>
          )}
        </div>

        {/* Informational Widget Card */}
        <div className="glass rounded-3xl p-6 border border-slate-200/50 dark:border-slate-800/50 space-y-4">
          <h3 className="text-md font-bold text-slate-850 dark:text-white">
            Mini Project Portal Guide
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
            Kently helps students catalog their assignments, mini-projects, and targets. You can create a card for each project, keep notes in description, and transition them as they progress.
          </p>
          
          <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800/60 text-xs text-slate-500 dark:text-slate-400">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
              <span><strong>Pending:</strong> Tasks not yet started.</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
              <span><strong>In Progress:</strong> Active work underway.</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span><strong>Completed:</strong> Submitted and finalized.</span>
            </div>
          </div>
        </div>

      </div>

      {/* Create Task Modal */}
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

export default Dashboard;
