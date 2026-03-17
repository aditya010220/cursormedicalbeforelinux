import React, { useState, useEffect, useRef } from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const CriticalAlertSystem = ({ userRole = 'patient' }) => {
  const [alerts, setAlerts] = useState([]);
  const [isAlertPanelOpen, setIsAlertPanelOpen] = useState(false);
  const alertSoundRef = useRef(null);

  // Mock alert data based on user role
  const getMockAlerts = (role) => {
    const alertTypes = {
      patient: [
        {
          id: 1,
          type: 'warning',
          title: 'Appointment Reminder',
          message: 'Your appointment with Dr. Smith is in 30 minutes',
          timestamp: new Date(Date.now() - 5 * 60 * 1000),
          priority: 'medium',
          acknowledged: false,
          actions: ['Confirm', 'Reschedule']
        }
      ],
      reception: [
        {
          id: 2,
          type: 'critical',
          title: 'Emergency Patient Arrival',
          message: 'Patient with chest pain requires immediate attention - Room 3',
          timestamp: new Date(Date.now() - 2 * 60 * 1000),
          priority: 'critical',
          acknowledged: false,
          actions: ['Notify Doctor', 'Prepare Room']
        },
        {
          id: 3,
          type: 'warning',
          title: 'Queue Overflow',
          message: 'Waiting room at 95% capacity - 18 patients waiting',
          timestamp: new Date(Date.now() - 10 * 60 * 1000),
          priority: 'high',
          acknowledged: false,
          actions: ['View Queue', 'Call Additional Staff']
        }
      ],
      doctor: [
        {
          id: 4,
          type: 'critical',
          title: 'Critical Lab Results',
          message: 'Patient John Doe (ID: 12345) - Abnormal cardiac enzymes detected',
          timestamp: new Date(Date.now() - 1 * 60 * 1000),
          priority: 'critical',
          acknowledged: false,
          actions: ['View Results', 'Contact Patient']
        },
        {
          id: 5,
          type: 'warning',
          title: 'Patient Waiting',
          message: 'Mrs. Johnson has been waiting for 45 minutes in Room 2',
          timestamp: new Date(Date.now() - 15 * 60 * 1000),
          priority: 'medium',
          acknowledged: false,
          actions: ['Go to Room', 'Send Message']
        }
      ],
      operation: [
        {
          id: 6,
          type: 'critical',
          title: 'Emergency Surgery Required',
          message: 'Trauma patient incoming - ETA 5 minutes, OR 2 needs immediate prep',
          timestamp: new Date(Date.now() - 30 * 1000),
          priority: 'critical',
          acknowledged: false,
          actions: ['Prep OR', 'Alert Team', 'Clear Schedule']
        },
        {
          id: 7,
          type: 'warning',
          title: 'Equipment Malfunction',
          message: 'Anesthesia machine in OR 1 showing error code E-204',
          timestamp: new Date(Date.now() - 5 * 60 * 1000),
          priority: 'high',
          acknowledged: false,
          actions: ['Call Maintenance', 'Switch OR']
        }
      ]
    };

    return alertTypes[role.toLowerCase()] || [];
  };

  // Initialize alerts based on user role
  useEffect(() => {
    const mockAlerts = getMockAlerts(userRole);
    setAlerts(mockAlerts);
  }, [userRole]);

  // Simulate real-time alerts
  useEffect(() => {
    const interval = setInterval(() => {
      // Randomly add new alerts for demonstration
      if (Math.random() < 0.1) { // 10% chance every 5 seconds
        const newAlert = {
          id: Date.now(),
          type: Math.random() < 0.3 ? 'critical' : 'warning',
          title: 'New Alert',
          message: 'This is a simulated real-time alert',
          timestamp: new Date(),
          priority: Math.random() < 0.3 ? 'critical' : 'medium',
          acknowledged: false,
          actions: ['Acknowledge']
        };
        
        setAlerts(prev => [newAlert, ...prev.slice(0, 9)]); // Keep only 10 most recent
        
        // Play alert sound for critical alerts
        if (newAlert.type === 'critical' && alertSoundRef.current) {
          alertSoundRef.current.play().catch(() => {
            // Handle audio play failure silently
          });
        }
      }
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const getAlertIcon = (type) => {
    switch (type) {
      case 'critical':
        return 'AlertTriangle';
      case 'warning':
        return 'AlertCircle';
      case 'success':
        return 'CheckCircle';
      default:
        return 'Info';
    }
  };

  const getAlertColor = (type, priority) => {
    if (type === 'critical' || priority === 'critical') {
      return 'bg-error text-error-foreground border-error';
    }
    if (type === 'warning' || priority === 'high') {
      return 'bg-warning text-warning-foreground border-warning';
    }
    return 'bg-primary text-primary-foreground border-primary';
  };

  const getAlertAnimation = (type, priority) => {
    if (type === 'critical' || priority === 'critical') {
      return 'animate-heartbeat';
    }
    return '';
  };

  const formatTimestamp = (timestamp) => {
    const now = new Date();
    const diff = Math.floor((now - timestamp) / 1000);
    
    if (diff < 60) return `${diff}s ago`;
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    return `${Math.floor(diff / 3600)}h ago`;
  };

  const handleAcknowledge = (alertId) => {
    setAlerts(prev => prev.map(alert => 
      alert.id === alertId ? { ...alert, acknowledged: true } : alert
    ));
  };

  const handleDismiss = (alertId) => {
    setAlerts(prev => prev.filter(alert => alert.id !== alertId));
  };

  const handleAction = (alertId, action) => {
    console.log(`Action "${action}" triggered for alert ${alertId}`);
    // In a real app, this would trigger specific actions
    handleAcknowledge(alertId);
  };

  const criticalAlerts = alerts.filter(alert => 
    (alert.type === 'critical' || alert.priority === 'critical') && !alert.acknowledged
  );
  
  const unacknowledgedAlerts = alerts.filter(alert => !alert.acknowledged);

  return (
    <>
      {/* Audio element for alert sounds */}
      <audio ref={alertSoundRef} preload="auto">
        <source src="/assets/sounds/alert.mp3" type="audio/mpeg" />
        <source src="/assets/sounds/alert.wav" type="audio/wav" />
      </audio>

      {/* Critical Alert Overlay */}
      {criticalAlerts.length > 0 && (
        <div className="fixed inset-0 z-alert flex items-center justify-center bg-black/50 animate-fade-in">
          <div className="bg-card border-2 border-error rounded-lg shadow-lg max-w-md w-full mx-4 animate-heartbeat">
            <div className="p-6">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <Icon 
                    name="AlertTriangle" 
                    size={32} 
                    className="text-error animate-heartbeat" 
                  />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    Critical Alert
                  </h3>
                  <p className="text-foreground mb-4">
                    {criticalAlerts[0].message}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {criticalAlerts[0].actions?.map((action) => (
                      <Button
                        key={action}
                        variant={action === 'Acknowledge' ? 'outline' : 'default'}
                        size="sm"
                        onClick={() => handleAction(criticalAlerts[0].id, action)}
                      >
                        {action}
                      </Button>
                    ))}
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleDismiss(criticalAlerts[0].id)}
                  className="flex-shrink-0"
                >
                  <Icon name="X" size={16} />
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Alert Notification Toasts */}
      <div className="fixed top-20 right-4 z-alert space-y-2 max-w-sm">
        {alerts.slice(0, 3).map((alert) => (
          <div
            key={alert.id}
            className={`
              p-4 rounded-lg border shadow-lg animate-fade-in
              ${getAlertColor(alert.type, alert.priority)}
              ${getAlertAnimation(alert.type, alert.priority)}
              ${alert.acknowledged ? 'opacity-60' : ''}
            `}
          >
            <div className="flex items-start space-x-3">
              <Icon 
                name={getAlertIcon(alert.type)} 
                size={20} 
                className="flex-shrink-0 mt-0.5"
              />
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm">{alert.title}</p>
                <p className="text-sm opacity-90 mt-1">{alert.message}</p>
                <p className="text-xs opacity-75 mt-2">
                  {formatTimestamp(alert.timestamp)}
                </p>
              </div>
              <div className="flex flex-col space-y-1">
                {!alert.acknowledged && (
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleAcknowledge(alert.id)}
                    className="h-6 w-6 hover:bg-white/20"
                  >
                    <Icon name="Check" size={12} />
                  </Button>
                )}
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleDismiss(alert.id)}
                  className="h-6 w-6 hover:bg-white/20"
                >
                  <Icon name="X" size={12} />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Alert Panel Toggle */}
      {alerts.length > 3 && (
        <Button
          variant="outline"
          size="sm"
          onClick={() => setIsAlertPanelOpen(!isAlertPanelOpen)}
          className="fixed bottom-4 right-4 z-alert shadow-lg"
          iconName="Bell"
          iconPosition="left"
          iconSize={16}
        >
          {unacknowledgedAlerts.length} Alerts
        </Button>
      )}

      {/* Alert Panel */}
      {isAlertPanelOpen && (
        <div className="fixed bottom-16 right-4 z-alert w-96 bg-card border border-border rounded-lg shadow-lg animate-fade-in">
          <div className="p-4 border-b border-border">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-foreground">All Alerts</h3>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsAlertPanelOpen(false)}
              >
                <Icon name="X" size={16} />
              </Button>
            </div>
          </div>
          
          <div className="max-h-96 overflow-y-auto">
            {alerts.map((alert) => (
              <div
                key={alert.id}
                className={`p-4 border-b border-border hover:bg-muted transition-colors duration-normal ${
                  alert.acknowledged ? 'opacity-60' : ''
                }`}
              >
                <div className="flex items-start space-x-3">
                  <Icon 
                    name={getAlertIcon(alert.type)} 
                    size={16} 
                    className={`flex-shrink-0 mt-0.5 ${
                      alert.type === 'critical' ? 'text-error' :
                      alert.type === 'warning'? 'text-warning' : 'text-primary'
                    }`}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm text-foreground">{alert.title}</p>
                    <p className="text-sm text-muted-foreground mt-1">{alert.message}</p>
                    <p className="text-xs text-muted-foreground mt-2">
                      {formatTimestamp(alert.timestamp)}
                    </p>
                    {alert.actions && !alert.acknowledged && (
                      <div className="flex flex-wrap gap-1 mt-2">
                        {alert.actions.map((action) => (
                          <Button
                            key={action}
                            variant="ghost"
                            size="xs"
                            onClick={() => handleAction(alert.id, action)}
                          >
                            {action}
                          </Button>
                        ))}
                      </div>
                    )}
                  </div>
                  {!alert.acknowledged && (
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleAcknowledge(alert.id)}
                      className="h-6 w-6"
                    >
                      <Icon name="Check" size={12} />
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
          
          {alerts.length === 0 && (
            <div className="p-8 text-center">
              <Icon name="Bell" size={32} className="text-muted-foreground mx-auto mb-2" />
              <p className="text-muted-foreground">No alerts at this time</p>
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default CriticalAlertSystem;