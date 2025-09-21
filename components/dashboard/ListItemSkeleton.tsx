import React from 'react';
import { Card } from '../Card';

export const ListItemSkeleton: React.FC = () => {
    return (
        <Card className="p-4 flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="flex items-center gap-4 flex-1">
                <div className="w-12 h-12 rounded-full bg-slate-700 animate-pulse"></div>
                <div>
                    <div className="h-4 w-24 bg-slate-700 rounded animate-pulse mb-2"></div>
                    <div className="h-3 w-32 bg-slate-700 rounded animate-pulse"></div>
                </div>
            </div>
            <div className="flex items-center gap-4 text-sm w-full sm:w-auto">
                <div className="h-4 w-20 bg-slate-700 rounded animate-pulse"></div>
                <div className="h-4 w-16 bg-slate-700 rounded animate-pulse"></div>
            </div>
            <div className="flex items-center gap-4 w-full sm:w-auto">
                <div className="h-6 w-20 bg-slate-700 rounded-full animate-pulse"></div>
                <div className="h-8 w-8 bg-slate-700 rounded-full animate-pulse"></div>
            </div>
        </Card>
    );
};