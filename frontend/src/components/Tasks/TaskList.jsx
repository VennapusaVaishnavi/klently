import React from 'react';
import TaskCard from './TaskCard';
import { FolderOpen, SearchCode } from 'lucide-react';

const TaskList = ({ tasks, loading = false, onEdit, onDelete, hasActiveFilters = false }) => {
  
  // Skeleton Loader for Task Cards
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="glass rounded-2xl p-5 border border-slate-200/50 dark:border-slate-800/50 min-h-[180px] animate-pulse">
            <div className="flex justify-between items-center mb-4">
              <div className="h-5 w-24 bg-slate-200 dark:bg-slate-800 rounded-full" />
              <div className="h-4 w-12 bg-slate-200 dark:bg-slate-800 rounded-full" />
            </div>
            <div className="h-5 w-3/4 bg-slate-200 dark:bg-slate-800 rounded-lg mb-3" />
            <div className="h-4 w-full bg-slate-200 dark:bg-slate-800 rounded-lg mb-2" />
            <div className="h-4 w-5/6 bg-slate-200 dark:bg-slate-800 rounded-lg mb-4" />
            <div className="h-4 w-1/3 bg-slate-200 dark:bg-slate-800 rounded-full mt-4" />
          </div>
        ))}
      </div>
    );
  }

  // Empty state when no tasks are found
  if (tasks.length === 0) {
    return (
      <div className="glass flex flex-col items-center justify-center p-12 text-center rounded-2xl border border-slate-200/50 dark:border-slate-800/50 min-h-[300px]">
        {hasActiveFilters ? (
          <>
            <div className="p-4 rounded-full bg-amber-500/10 text-amber-500 mb-4">
              <SearchCode className="w-10 h-10 animate-pulse" />
            </div>
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200 mb-1">
              No matching tasks found
            </h3>
            <p className="text-slate-500 dark:text-slate-400 max-w-sm text-sm">
              We couldn't find any projects matching your search terms or filters. Try adjusting your filter settings.
            </p>
          </>
        ) : (
          <>
            <div className="p-4 rounded-full bg-emerald-500/10 text-emerald-500 mb-4">
              <FolderOpen className="w-10 h-10 animate-float" />
            </div>
            <h3 className="text-lg font-bold text-slate-850 dark:text-slate-200 mb-1">
              No project tasks yet
            </h3>
            <p className="text-slate-500 dark:text-slate-400 max-w-sm text-sm">
              Your dashboard is clean! Get started on your student mini project by adding your very first task.
            </p>
          </>
        )}
      </div>
    );
  }

  // Display Cards
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {tasks.map((task) => (
        <TaskCard
          key={task._id}
          task={task}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default TaskList;
