import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ToastNotification = ({ notifications, onDismiss, onAction }) => {
  const [visibleNotifications, setVisibleNotifications] = useState([]);

  useEffect(() => {
    setVisibleNotifications(notifications.slice(0, 5)); // Show max 5 notifications
  }, [notifications]);

  const getToastIcon = (type) => {
    switch (type) {
      case 'success':
        return 'CheckCircle';
      case 'error':
        return 'AlertCircle';
      case 'warning':
        return 'AlertTriangle';
      case 'info':
        return 'Info';
      default:
        return 'Bell';
    }
  };

  const getToastColor = (type) => {
    switch (type) {
      case 'success':
        return 'bg-success text-success-foreground border-success';
      case 'error':
        return 'bg-error text-error-foreground border-error';
      case 'warning':
        return 'bg-warning text-warning-foreground border-warning';
      case 'info':
        return 'bg-primary text-primary-foreground border-primary';
      default:
        return 'bg-card text-foreground border-border';
    }
  };

  const getToastAnimation = (type) => {
    switch (type) {
      case 'success':
        return 'animate-fade-in';
      case 'error':
        return 'animate-heartbeat';
      case 'warning':
        return 'animate-fade-in';
      default:
        return 'animate-fade-in';
    }
  };

  const handleDismiss = (notificationId) => {
    setVisibleNotifications(prev => 
      prev.filter(notification => notification.id !== notificationId)
    );
    onDismiss && onDismiss(notificationId);
  };

  const handleAction = (notificationId, action) => {
    onAction && onAction(notificationId, action);
    handleDismiss(notificationId);
  };

  const formatTimestamp = (timestamp) => {
    const now = new Date();
    const notificationTime = new Date(timestamp);
    const diffInSeconds = Math.floor((now - notificationTime) / 1000);

    if (diffInSeconds < 60) return 'Just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
    return notificationTime.toLocaleDateString();
  };

  return (
    <div className="fixed top-20 right-4 z-toast space-y-3 max-w-sm w-full">
      <AnimatePresence>
        {visibleNotifications.map((notification, index) => (
          <motion.div
            key={notification.id}
            initial={{ opacity: 0, x: 300, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 300, scale: 0.9 }}
            transition={{ 
              duration: 0.4, 
              delay: index * 0.1,
              type: "spring",
              stiffness: 300,
              damping: 30
            }}
            className={`
              relative p-4 rounded-lg border shadow-lg backdrop-blur-sm
              ${getToastColor(notification.type)}
              ${getToastAnimation(notification.type)}
            `}
          >
            {/* Progress Bar for Auto-dismiss */}
            {notification.autoDismiss && (
              <motion.div
                className="absolute top-0 left-0 h-1 bg-white/30 rounded-t-lg"
                initial={{ width: '100%' }}
                animate={{ width: '0%' }}
                transition={{ 
                  duration: notification.duration || 5,
                  ease: "linear"
                }}
                onAnimationComplete={() => handleDismiss(notification.id)}
              />
            )}

            <div className="flex items-start space-x-3">
              {/* Icon */}
              <div className="flex-shrink-0 mt-0.5">
                <Icon 
                  name={getToastIcon(notification.type)} 
                  size={20}
                  className={notification.type === 'error' ? 'animate-heartbeat' : ''}
                />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h4 className="font-medium text-sm mb-1">
                      {notification.title}
                    </h4>
                    <p className="text-sm opacity-90 leading-relaxed">
                      {notification.message}
                    </p>
                    
                    {/* Timestamp */}
                    <p className="text-xs opacity-75 mt-2">
                      {formatTimestamp(notification.timestamp)}
                    </p>

                    {/* Actions */}
                    {notification.actions && notification.actions.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-3">
                        {notification.actions.map((action) => (
                          <Button
                            key={action.id}
                            variant="ghost"
                            size="xs"
                            onClick={() => handleAction(notification.id, action)}
                            className="h-6 px-2 text-xs bg-white/20 hover:bg-white/30 border-white/30"
                          >
                            {action.label}
                          </Button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Dismiss Button */}
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDismiss(notification.id)}
                    className="h-6 w-6 ml-2 hover:bg-white/20 flex-shrink-0"
                  >
                    <Icon name="X" size={12} />
                  </Button>
                </div>
              </div>
            </div>

            {/* Additional Content */}
            {notification.details && (
              <div className="mt-3 pt-3 border-t border-white/20">
                <p className="text-xs opacity-80">
                  {notification.details}
                </p>
              </div>
            )}

            {/* Progress Indicator for Multi-step Actions */}
            {notification.progress !== undefined && (
              <div className="mt-3">
                <div className="flex items-center justify-between text-xs opacity-80 mb-1">
                  <span>Progress</span>
                  <span>{Math.round(notification.progress)}%</span>
                </div>
                <div className="w-full bg-white/20 rounded-full h-1.5">
                  <motion.div
                    className="bg-white h-1.5 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${notification.progress}%` }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </div>
            )}
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Notification Stack Indicator */}
      {notifications.length > 5 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <div className="inline-flex items-center space-x-2 px-3 py-2 bg-card border border-border rounded-full shadow-sm text-sm text-muted-foreground">
            <Icon name="Bell" size={14} />
            <span>+{notifications.length - 5} more notifications</span>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default ToastNotification;