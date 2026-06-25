import React from 'react';
import { Search, Filter, SortAsc } from 'lucide-react';

const TaskFilters = ({
  search,
  setSearch,
  statusFilter,
  setStatusFilter,
  sortBy,
  setSortBy
}) => {
  return (
    <div className="glass flex flex-col md:flex-row items-center justify-between gap-4 p-4 rounded-2xl border border-slate-205/50 dark:border-slate-805/50 mb-6">
      
      {/* Search Input */}
      <div className="relative w-full md:max-w-md">
        <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-400 dark:text-slate-500">
          <Search className="w-4.5 h-4.5" />
        </span>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search projects by title or description..."
          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 text-slate-850 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10 transition-all duration-200"
        />
      </div>

      {/* Filters & Sorting */}
      <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
        {/* Status Dropdown */}
        <div className="flex items-center gap-2 flex-grow sm:flex-grow-0 min-w-[140px]">
          <span className="text-slate-450 dark:text-slate-500">
            <Filter className="w-4 h-4" />
          </span>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 text-slate-700 dark:text-slate-200 text-sm font-semibold outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10 transition-all"
          >
            <option value="All">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
        </div>

        {/* Sort Dropdown */}
        <div className="flex items-center gap-2 flex-grow sm:flex-grow-0 min-w-[140px]">
          <span className="text-slate-455 dark:text-slate-500">
            <SortAsc className="w-4 h-4" />
          </span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 text-slate-700 dark:text-slate-200 text-sm font-semibold outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10 transition-all"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
          </select>
        </div>
      </div>

    </div>
  );
};

export default TaskFilters;
