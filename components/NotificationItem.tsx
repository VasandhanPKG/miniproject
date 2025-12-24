
import React, { useEffect, useState } from 'react';
import { AlertTriangle, XCircle, X, Info } from 'lucide-react';
import type { Notification } from '../types';

interface NotificationItemProps {
  notification: Notification;
  onDismiss: (id: string) => void;
}

const icons = {
  warning: <AlertTriangle className="w-6 h-6 text-yellow-400" />,
  error: <XCircle className="w-6 h-6 text-red-400" />,
  info: <Info className="w-6 h-6 text-cyan-400" />,
};

const borderColors = {
    warning: 'border-yellow-500/50',
    error: 'border-red-500/50',
    info: 'border-cyan-500/50',
};

export const NotificationItem: React.FC<NotificationItemProps> = ({ notification, onDismiss }) => {
    const [isExiting, setIsExiting] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            handleDismiss();
        }, 8000); // 8-second auto-dismiss

        return () => clearTimeout(timer);
    }, [notification.id]);

    const handleDismiss = () => {
        setIsExiting(true);
        // Wait for animation to finish before removing from state
        setTimeout(() => {
            onDismiss(notification.id);
        }, 300);
    };

    const animationClass = isExiting ? 'animate-slide-out' : 'animate-slide-in';

    return (
        <div
        role="alert"
        className={`flex items-start p-4 space-x-4 bg-gray-800/80 backdrop-blur-md border-l-4 ${borderColors[notification.type]} rounded-lg shadow-2xl text-white ${animationClass}`}
        >
            <div className="flex-shrink-0">{icons[notification.type]}</div>
            <div className="flex-1 text-sm text-gray-200">
                <p>{notification.message}</p>
            </div>
            <button
                onClick={handleDismiss}
                className="p-1 -m-1 rounded-full text-gray-500 hover:bg-gray-700 hover:text-white transition-colors"
                aria-label="Dismiss notification"
            >
                <X size={18} />
            </button>
        </div>
    );
};
