import React, { useEffect, useState } from 'react';
import Input from '../Common/Input';
import Button from '../Common/Button';

const TaskForm = ({ onSubmit, initialData = null, loading = false, onCancel }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('Pending');
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title || '');
      setDescription(initialData.description || '');
      setStatus(initialData.status || 'Pending');
    } else {
      setTitle('');
      setDescription('');
      setStatus('Pending');
    }
    setErrors({});
  }, [initialData]);

  const validate = () => {
    const tempErrors = {};
    if (!title || !title.trim()) {
      tempErrors.title = 'Project/Task title is required';
    } else if (title.trim().length < 3) {
      tempErrors.title = 'Title must be at least 3 characters long';
    } else if (title.trim().length > 80) {
      tempErrors.title = 'Title cannot exceed 80 characters';
    }

    if (description && description.trim().length > 500) {
      tempErrors.description = 'Description cannot exceed 500 characters';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({ title, description, status });
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      {/* Title */}
      <Input
        label="Project / Task Title"
        placeholder="Enter project name..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        error={errors.title}
        required
      />

      {/* Description */}
      <div className="flex flex-col w-full mb-1">
        <label className="text-sm font-semibold mb-1.5 text-slate-700 dark:text-slate-300">
          Description
        </label>
        <textarea
          placeholder="Describe details, objectives, or instructions..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={4}
          className={`w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all duration-200 resize-none
            ${errors.description ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20' : ''}
          `}
        />
        {errors.description && (
          <p className="text-xs text-rose-500 mt-1 font-medium animate-[slideIn_0.15s_ease-out]">
            {errors.description}
          </p>
        )}
      </div>

      {/* Status (Only show when editing or optional) */}
      <div className="flex flex-col w-full mb-2">
        <label className="text-sm font-semibold mb-1.5 text-slate-700 dark:text-slate-300">
          Status
        </label>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 text-slate-800 dark:text-slate-250 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all text-sm font-medium"
        >
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>
      </div>

      {/* Footer Buttons */}
      <div className="flex items-center justify-end gap-3 mt-4 border-t border-slate-100 dark:border-slate-850 pt-4">
        {onCancel && (
          <Button variant="secondary" onClick={onCancel} disabled={loading}>
            Cancel
          </Button>
        )}
        <Button type="submit" loading={loading}>
          {initialData ? 'Save Changes' : 'Create Project'}
        </Button>
      </div>
    </form>
  );
};

export default TaskForm;
