
import React, { createContext, useContext, useState, useCallback } from 'react';
import { NewIcon as Icon } from './components/NewIcon';

type NotificationType = 'success' | 'error' | 'info' | 'warning';

interface Notification {
    id: number;
    type: NotificationType;
    message: string;
}

interface NotificationContextType {
    addNotification: (type: NotificationType, message: string) => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const useNotification = () => {
    const context = useContext(NotificationContext);
    if (!context) {
        throw new Error('useNotification must be used within a NotificationProvider');
    }
    return context;
};

export const NotificationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [notifications, setNotifications] = useState<Notification[]>([]);

    const addNotification = useCallback((type: NotificationType, message: string) => {
        const id = Date.now();
        setNotifications(prev => [...prev, { id, type, message }]);
        setTimeout(() => {
            setNotifications(prev => prev.filter(n => n.id !== id));
        }, 5000);
    }, []);

    const notificationIcons: Record<NotificationType, React.ComponentProps<typeof Icon>['name']> = {
        success: 'check-circle',
        error: 'x-circle',
        info: 'info',
        warning: 'alert-triangle',
    };

    const notificationColors: Record<NotificationType, string> = {
        success: 'bg-green-500/90',
        error: 'bg-red-500/90',
        info: 'bg-blue-500/90',
        warning: 'bg-yellow-500/90',
    };

    return (
        <NotificationContext.Provider value={{ addNotification }}>
            {children}
            <div className="fixed top-5 left-1/2 -translate-x-1/2 z-[100] space-y-3">
                {notifications.map(notification => (
                    <div 
                        key={notification.id} 
                        className={`flex items-center gap-3 p-4 rounded-lg text-white shadow-lg animate-fade-in-down ${notificationColors[notification.type]}`}>
                        <Icon name={notificationIcons[notification.type]} className="w-6 h-6" />
                        <p>{notification.message}</p>
                    </div>
                ))}
            </div>
        </NotificationContext.Provider>
    );
};
