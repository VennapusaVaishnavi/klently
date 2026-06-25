import React from 'react';
import StatCard from './StatCard';
import { ListTodo, Clock, Activity, CheckCircle2 } from 'lucide-react';

const StatsSummary = ({ stats, loading = false }) => {
  const data = [
    {
      title: 'Total Projects/Tasks',
      value: stats?.total || 0,
      icon: ListTodo,
      color: 'blue'
    },
    {
      title: 'Pending',
      value: stats?.pending || 0,
      icon: Clock,
      color: 'rose'
    },
    {
      title: 'In Progress',
      value: stats?.inProgress || 0,
      icon: Activity,
      color: 'amber'
    },
    {
      title: 'Completed',
      value: stats?.completed || 0,
      icon: CheckCircle2,
      color: 'emerald'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {data.map((stat, i) => (
        <StatCard
          key={i}
          title={stat.title}
          value={stat.value}
          icon={stat.icon}
          color={stat.color}
          loading={loading}
        />
      ))}
    </div>
  );
};

export default StatsSummary;
