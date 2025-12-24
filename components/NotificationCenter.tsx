import React from 'react';
import { NotificationItem } from './NotificationItem';
import type { Notification } from '../types';

interface NotificationCenterProps {
  notifications: Notification[];
  onDismiss: (id: string) => void;
}

export const NotificationCenter: React.FC<NotificationCenterProps> = ({ notifications, onDismiss }) => {
  return (
    <div aria-live="assertive" className="fixed top-4 right-4 z-50 w-full max-w-sm space-y-3">
      {notifications.map((notification) => (
        <NotificationItem
          key={notification.id}
          notification={notification}
          onDismiss={onDismiss}
        />
      ))}
    </div>
  );
};
