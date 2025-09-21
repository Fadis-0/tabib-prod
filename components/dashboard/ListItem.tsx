
import React, { ReactNode } from 'react';
import { Card } from '../Card';

interface ListItemProps {
    avatar: ReactNode;
    title: ReactNode;
    subtitle: ReactNode;
    details: ReactNode;
    actions?: ReactNode;
    onClick?: () => void;
}

export const ListItem: React.FC<ListItemProps> = ({ avatar, title, subtitle, details, actions, onClick }) => {
    return (
        <Card 
            className="p-4 flex flex-col sm:flex-row items-start sm:items-center gap-4 hover:border-cyan-500/30 transition-colors duration-300 cursor-pointer"
            onClick={onClick}
        >
            <div className="flex items-center gap-4 flex-1">
                {avatar}
                <div>
                    <div className="font-bold text-white">{title}</div>
                    <div className="text-sm text-slate-400">{subtitle}</div>
                </div>
            </div>
            <div className="flex items-center gap-4 text-sm w-full sm:w-auto">
                {details}
            </div>
            {actions && (
                <div className="flex items-center gap-4 w-full sm:w-auto">
                    {actions}
                </div>
            )}
        </Card>
    );
};
