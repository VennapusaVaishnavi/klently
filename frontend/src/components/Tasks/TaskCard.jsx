import React from 'react';
import { Calendar, CheckCircle2, Clock, Edit2, Play, Trash2 } from 'lucide-react';

const TaskCard = ({ task, onEdit, onDelete }) => {
  const { title, description, status, createdAt } = task;

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const statusBadges = {
    'Pending': {
      bg: 'bg-rose-50 dark:bg-rose-950/20',
      text: 'text-rose-600 dark:text-rose-455',
      border: 'border-rose-100 dark:border-rose-900/30',
      icon: Clock
    },
    'In Progress': {
      bg: 'bg-amber-50 dark:bg-amber-950/20',
      text: 'text-amber-600 dark:text-amber-455',
      border: 'border-amber-100 dark:border-amber-900/30',
      icon: Play
    },
    'Completed': {
      bg: 'bg-emerald-50 dark:bg-emerald-950/20',
      text: 'text-emerald-600 dark:text-emerald-455',
      border: 'border-emerald-100 dark:border-emerald-900/30',
      icon: CheckCircle2
    }
  };

  const badge = statusBadges[status] || statusBadges.Pending;
  const StatusIcon = badge.icon;

  return (
    <div className="glass group relative flex flex-col justify-between rounded-2xl p-5 border border-slate-200/50 dark:border-slate-800/50 transition-all duration-300 hover:shadow-lg hover:border-slate-350 dark:hover:border-slate-700/80 animate-[slideIn_0.15s_ease-out]">
      <div>
        {/* Top Header Row */}
        <div className="flex items-start justify-between gap-3 mb-2.5">
          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${badge.bg} ${badge.text} ${badge.border}`}>
            <StatusIcon className="w-3.5 h-3.5" />
            {status}
          </span>
          
          {/* Card Actions */}
          <div className="flex items-center gap-1 bg-white/40 dark:bg-slate-900/40 rounded-xl p-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <button
              onClick={() => onEdit(task)}
              className="p-1.5 rounded-lg text-slate-500 hover:text-emerald-600 hover:bg-white dark:hover:bg-slate-800 transition-all"
              title="Edit Task"
            >
              <Edit2 className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => onDelete(task._id)}
              className="p-1.5 rounded-lg text-slate-500 hover:text-rose-500 hover:bg-white dark:hover:bg-slate-800 transition-all"
              title="Delete Task"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Task Details */}
        <h4 className="text-base font-bold text-slate-850 dark:text-slate-100 line-clamp-1 mb-2 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
          {title}
        </h4>
        <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-3 mb-4 leading-relaxed whitespace-pre-line">
          {description || 'No description provided.'}
        </p>
      </div>

      {/* Card Footer */}
      <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800/60 mt-auto">
        <span className="inline-flex items-center gap-1.5 text-xs text-slate-400 dark:text-slate-500">
          <Calendar className="w-3.5 h-3.5" />
          {formatDate(createdAt)}
        </span>
        
        {/* Mobile-visible actions fallback */}
        <div className="flex sm:hidden gap-2">
          <button 
            onClick={() => onEdit(task)} 
            className="text-xs font-semibold text-emerald-650 dark:text-emerald-450 hover:underline"
          >
            Edit
          </button>
          <button 
            onClick={() => onDelete(task._id)} 
            className="text-xs font-semibold text-rose-550 dark:text-rose-450 hover:underline"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
