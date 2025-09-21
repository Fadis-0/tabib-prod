
import React from 'react';

export const DoctorCardSkeleton: React.FC = () => {
  return (
    <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-5 flex flex-col sm:flex-row gap-5 animate-pulse">
      <div className="w-full sm:w-32 h-32 rounded-lg bg-slate-700"></div>
      <div className="flex-1">
        <div className="h-6 rounded bg-slate-700 w-3/4 mb-3"></div>
        <div className="h-4 rounded bg-slate-700 w-1/2 mb-4"></div>
        <div className="flex items-center gap-2 mb-4">
          <div className="w-5 h-5 rounded-full bg-slate-700"></div>
          <div className="h-4 rounded bg-slate-700 w-1/4"></div>
        </div>
        <div className="h-4 rounded bg-slate-700 w-full mb-2"></div>
        <div className="h-4 rounded bg-slate-700 w-5/6"></div>
      </div>
      <div className="w-full sm:w-48 flex flex-col justify-between items-end gap-3 pt-3 sm:pt-0 border-t sm:border-t-0 sm:border-l border-slate-700/50 mt-4 sm:mt-0 sm:pl-5">
        <div className="h-8 rounded bg-slate-700 w-3/4"></div>
        <div className="h-10 rounded-lg bg-slate-700 w-full"></div>
      </div>
    </div>
  );
};
