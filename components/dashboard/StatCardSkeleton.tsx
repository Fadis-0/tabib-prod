
import React from 'react';
import { Card } from '../Card';

export const StatCardSkeleton: React.FC = () => {
  return (
    <Card className="p-5 animate-pulse">
      <div className="flex items-center">
        <div className="w-12 h-12 rounded-lg bg-slate-700 mr-4"></div>
        <div>
          <div className="h-4 rounded bg-slate-700 w-24 mb-2"></div>
          <div className="h-6 rounded bg-slate-700 w-16"></div>
        </div>
      </div>
    </Card>
  );
};
