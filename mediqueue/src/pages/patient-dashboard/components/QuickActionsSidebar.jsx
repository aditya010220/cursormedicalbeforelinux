import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const QuickActionsSidebar = ({ upcomingAppointments, onQuickAction }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  // Mock health tips
  const healthTips = [
    {
      id: 1,
      title: 'Stay Hydrated',
      content: 'Drink at least 8 glasses of water daily to maintain optimal health.',
      icon: 'Droplets',
      category: 'wellness'
    },
    {
      id: 2,
      title: 'Regular Exercise',
      content: 'Aim for 30 minutes of moderate exercise 5 days a week.',
      icon: 'Activity',
      category: 'fitness'
    },
    {
      id: 3,
      title: 'Medication Reminder',
      content: 'Take your prescribed medications at the same time each day.',
      icon: 'Pill',
      category: 'medication'
    }
  ];

  // Mock quick actions
  const quickActions = [
    {
      id: 'book-appointment',
      label: 'Book Appointment',
      icon: 'Calendar',
      color: 'bg-primary text-primary-foreground',
      description: 'Schedule a new appointment'
    },
    {
      id: 'view-records',
      label: 'Medical Records',
      icon: 'FileText',
      color: 'bg-accent text-accent-foreground',
      description: 'Access your health records'
    },
    {
      id: 'prescriptions',
      label: 'Prescriptions',
      icon: 'Pill',
      color: 'bg-secondary text-secondary-foreground',
      description: 'View current prescriptions'
    },
    {
      id: 'lab-results',
      label: 'Lab Results',
      icon: 'TestTube',
      color: 'bg-warning text-warning-foreground',
      description: 'Check latest test results'
    },
    {
      id: 'billing',
      label: 'Billing',
      icon: 'CreditCard',
      color: 'bg-success text-success-foreground',
      description: 'View billing information'
    }
  ];

  const formatAppointmentTime = (date, time) => {
    const appointmentDate = new Date(date);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    let dateStr;
    if (appointmentDate.toDateString() === today.toDateString()) {
      dateStr = 'Today';
    } else if (appointmentDate.toDateString() === tomorrow.toDateString()) {
      dateStr = 'Tomorrow';
    } else {
      dateStr = appointmentDate.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric' 
      });
    }

    const timeStr = new Date(`2000-01-01T${time}`).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });

    return `${dateStr} at ${timeStr}`;
  };

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'confirmed':
        return 'text-success';
      case 'pending':
        return 'text-warning';
      case 'critical':
        return 'text-error';
      default:
        return 'text-muted-foreground';
    }
  };

  const handleQuickAction = (actionId) => {
    onQuickAction && onQuickAction(actionId);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className={`bg-card rounded-lg border border-border shadow-clinical transition-all duration-300 ${
        isCollapsed ? 'w-16' : 'w-full'
      }`}
    >
      {/* Sidebar Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between">
          {!isCollapsed && (
            <div className="flex items-center space-x-2">
              <Icon name="Zap" size={20} className="text-primary" />
              <h3 className="font-semibold text-foreground">Quick Actions</h3>
            </div>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="h-8 w-8"
          >
            <Icon name={isCollapsed ? "ChevronRight" : "ChevronLeft"} size={16} />
          </Button>
        </div>
      </div>

      {!isCollapsed && (
        <>
          {/* Quick Actions Grid */}
          <div className="p-4 space-y-3">
            {quickActions.map((action) => (
              <motion.button
                key={action.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleQuickAction(action.id)}
                className={`
                  w-full p-3 rounded-lg text-left transition-all duration-200 hover:shadow-md
                  ${action.color}
                `}
              >
                <div className="flex items-center space-x-3">
                  <Icon name={action.icon} size={20} />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm">{action.label}</p>
                    <p className="text-xs opacity-90 truncate">{action.description}</p>
                  </div>
                  <Icon name="ChevronRight" size={14} className="opacity-70" />
                </div>
              </motion.button>
            ))}
          </div>

          {/* Upcoming Appointments */}
          {upcomingAppointments && upcomingAppointments.length > 0 && (
            <div className="p-4 border-t border-border">
              <h4 className="font-medium text-foreground mb-3 flex items-center space-x-2">
                <Icon name="Clock" size={16} className="text-primary" />
                <span>Upcoming</span>
              </h4>
              <div className="space-y-3">
                {upcomingAppointments.slice(0, 3).map((appointment) => (
                  <div
                    key={appointment.id}
                    className="p-3 bg-muted/30 rounded-lg border border-border"
                  >
                    <div className="flex items-start space-x-3">
                      <div className="flex-shrink-0 w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                        <Icon name="User" size={14} className="text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">
                          {appointment.doctor}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {formatAppointmentTime(appointment.date, appointment.time)}
                        </p>
                        <div className="flex items-center space-x-1 mt-1">
                          <div className={`w-2 h-2 rounded-full ${
                            appointment.status === 'confirmed' ? 'bg-success' :
                            appointment.status === 'pending' ? 'bg-warning' :
                            appointment.status === 'critical'? 'bg-error' : 'bg-muted-foreground'
                          }`} />
                          <span className={`text-xs capitalize ${getStatusColor(appointment.status)}`}>
                            {appointment.status}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Health Tips */}
          <div className="p-4 border-t border-border">
            <h4 className="font-medium text-foreground mb-3 flex items-center space-x-2">
              <Icon name="Heart" size={16} className="text-accent" />
              <span>Health Tips</span>
            </h4>
            <div className="space-y-3">
              {healthTips.map((tip) => (
                <motion.div
                  key={tip.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="p-3 bg-accent/5 rounded-lg border border-accent/20"
                >
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0 w-8 h-8 bg-accent/10 rounded-full flex items-center justify-center">
                      <Icon name={tip.icon} size={14} className="text-accent" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground mb-1">
                        {tip.title}
                      </p>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {tip.content}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Emergency Contact */}
          <div className="p-4 border-t border-border">
            <div className="p-3 bg-error/5 rounded-lg border border-error/20">
              <div className="flex items-center space-x-2 mb-2">
                <Icon name="Phone" size={16} className="text-error" />
                <span className="text-sm font-medium text-foreground">Emergency</span>
              </div>
              <p className="text-xs text-muted-foreground mb-3">
                For life-threatening emergencies
              </p>
              <Button
                variant="destructive"
                size="sm"
                fullWidth
                iconName="Phone"
                iconPosition="left"
                iconSize={14}
                className="animate-heartbeat"
              >
                Call 911
              </Button>
            </div>
          </div>
        </>
      )}

      {/* Collapsed State */}
      {isCollapsed && (
        <div className="p-2 space-y-2">
          {quickActions.slice(0, 4).map((action) => (
            <Button
              key={action.id}
              variant="ghost"
              size="icon"
              onClick={() => handleQuickAction(action.id)}
              className="w-full h-12"
              title={action.label}
            >
              <Icon name={action.icon} size={20} />
            </Button>
          ))}
        </div>
      )}
    </motion.div>
  );
};

export default QuickActionsSidebar;