import type { ReactNode } from 'react';
import { BookIcon } from './icons';

interface EmptyStateProps {
  message: string;
  action?: ReactNode;
}

export function EmptyState({ message, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center gap-6 py-28 text-center">
      <BookIcon className="size-20 text-primary" />
      <p className="text-caption text-secondary">{message}</p>
      {action}
    </div>
  );
}
