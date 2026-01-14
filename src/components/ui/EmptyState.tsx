import React from 'react';
import { cn } from '@/lib/utils';
import { FileSearch, Users, History, Search } from 'lucide-react';
import Button from './Button';

interface EmptyStateProps {
  icon?: 'search' | 'users' | 'history' | 'file';
  title: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  className?: string;
}

const EmptyState: React.FC<EmptyStateProps> = ({
  icon = 'search',
  title,
  description,
  action,
  className
}) => {
  const icons = {
    search: Search,
    users: Users,
    history: History,
    file: FileSearch
  };

  const Icon = icons[icon];

  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center py-12 px-4 text-center',
        className
      )}
    >
      <div className="w-16 h-16 rounded-full bg-[#4a90a4]/10 flex items-center justify-center mb-4">
        <Icon className="w-8 h-8 text-[#4a90a4]" />
      </div>
      <h3 className="text-lg font-semibold text-[#1e3a5f] mb-2">{title}</h3>
      {description && (
        <p className="text-[#6c757d] max-w-sm mb-4">{description}</p>
      )}
      {action && (
        <Button onClick={action.onClick} variant="primary">
          {action.label}
        </Button>
      )}
    </div>
  );
};

export default EmptyState;
