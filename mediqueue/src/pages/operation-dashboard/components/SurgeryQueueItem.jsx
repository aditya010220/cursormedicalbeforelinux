import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SurgeryQueueItem = ({ 
  patient, 
  index, 
  onDragStart, 
  onDragEnd, 
  onStatusUpdate, 
  onViewDetails, 
  onComplete,
  isDragging = false 
}) => {
  const [timeRemaining, setTimeRemaining] = useState(null);
  const [showPulse, setShowPulse] = useState(false);

  // Calculate time remaining for urgent operations
  useEffect(() => {
    if (patient?.urgencyLevel === 'immediate' || patient?.urgencyLevel === '1-hour' || patient?.urgencyLevel === '3-hour') {
      const updateTimer = () => {
        const now = new Date();
        const scheduledTime = new Date(patient?.scheduledTime);
        const diff = scheduledTime - now;

        if (diff > 0) {
          const hours = Math.floor(diff / (1000 * 60 * 60));
          const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
          const seconds = Math.floor((diff % (1000 * 60)) / 1000);
          
          setTimeRemaining({ hours, minutes, seconds });
          
          // Show pulse animation for critical timeframes
          if (patient?.urgencyLevel === 'immediate' || (patient?.urgencyLevel === '1-hour' && diff < 15 * 60 * 1000)) {
            setShowPulse(true);
          }
        } else {
          setTimeRemaining(null);
          setShowPulse(true);
        }
      };

      updateTimer();
      const interval = setInterval(updateTimer, 1000);
      return () => clearInterval(interval);
    }
  }, [patient?.urgencyLevel, patient?.scheduledTime]);

  const getUrgencyColor = (urgencyLevel) => {
    switch (urgencyLevel) {
      case 'immediate':
        return 'bg-error border-error text-error-foreground';
      case '1-hour':
        return 'bg-warning border-warning text-warning-foreground';
      case '3-hour':
        return 'bg-amber-500 border-amber-500 text-white';
      default:
        return 'bg-muted border-border text-muted-foreground';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'scheduled':
        return 'bg-primary text-primary-foreground';
      case 'prep':
        return 'bg-warning text-warning-foreground';
      case 'in-progress':
        return 'bg-success text-success-foreground';
      case 'completed':
        return 'bg-muted text-muted-foreground';
      default:
        return 'bg-secondary text-secondary-foreground';
    }
  };

  const getPriorityIcon = (urgencyLevel) => {
    switch (urgencyLevel) {
      case 'immediate':
        return 'AlertTriangle';
      case '1-hour':
        return 'Clock';
      case '3-hour':
        return 'Timer';
      default:
        return 'Calendar';
    }
  };

  const formatDuration = (duration) => {
    const hours = Math.floor(duration / 60);
    const minutes = duration % 60;
    return hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;
  };

  const formatCountdown = (time) => {
    if (!time) return '';
    const { hours, minutes, seconds } = time;
    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const handleDragStart = (e) => {
    e.dataTransfer.setData('text/plain', patient?.id);
    onDragStart?.(patient?.id);
  };

  const handleDragEnd = (e) => {
    onDragEnd?.();
  };

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      className={`
        bg-card border border-border rounded-lg p-4 shadow-sm hover:shadow-md transition-all duration-normal cursor-move
        ${isDragging ? 'opacity-50 scale-95' : ''}
        ${showPulse ? 'animate-heartbeat' : ''}
      `}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            <span className="text-sm font-medium text-muted-foreground">#{index + 1}</span>
            <Icon name="GripVertical" size={16} className="text-muted-foreground" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">{patient?.name}</h3>
            <p className="text-sm text-muted-foreground">{patient?.patientId}</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <span className={`px-2 py-1 text-xs font-medium rounded-full ${getUrgencyColor(patient?.urgencyLevel)}`}>
            <Icon name={getPriorityIcon(patient?.urgencyLevel)} size={12} className="inline mr-1" />
            {patient?.urgencyLevel}
          </span>
          <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(patient?.status)}`}>
            {patient?.status}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-3">
        <div>
          <p className="text-sm text-muted-foreground">Procedure</p>
          <p className="font-medium text-foreground">{patient?.procedureType}</p>
        </div>
        <div>
          <p className="text-sm text-muted-foreground">Surgeon</p>
          <p className="font-medium text-foreground">{patient?.surgeon}</p>
        </div>
        <div>
          <p className="text-sm text-muted-foreground">Duration</p>
          <p className="font-medium text-foreground">{formatDuration(patient?.estimatedDuration)}</p>
        </div>
        <div>
          <p className="text-sm text-muted-foreground">Room</p>
          <p className="font-medium text-foreground">{patient?.operatingRoom || 'TBD'}</p>
        </div>
      </div>

      {timeRemaining && (
        <div className={`
          p-3 rounded-lg mb-3 ${getUrgencyColor(patient?.urgencyLevel)}
          ${showPulse ? 'animate-pulse' : ''}
        `}>
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Time Remaining</span>
            <span className="text-lg font-bold font-mono">
              {formatCountdown(timeRemaining)}
            </span>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onViewDetails?.(patient)}
            iconName="FileText"
            iconPosition="left"
            iconSize={14}
          >
            Details
          </Button>
          
          {patient?.status === 'scheduled' && (
            <Button
              variant="default"
              size="sm"
              onClick={() => onStatusUpdate?.(patient?.id, 'prep')}
              iconName="Play"
              iconPosition="left"
              iconSize={14}
            >
              Start Prep
            </Button>
          )}
          
          {patient?.status === 'prep' && (
            <Button
              variant="success"
              size="sm"
              onClick={() => onStatusUpdate?.(patient?.id, 'in-progress')}
              iconName="Scissors"
              iconPosition="left"
              iconSize={14}
            >
              Begin Surgery
            </Button>
          )}
          
          {patient?.status === 'in-progress' && (
            <Button
              variant="success"
              size="sm"
              onClick={() => onComplete?.(patient)}
              iconName="CheckCircle"
              iconPosition="left"
              iconSize={14}
            >
              Complete
            </Button>
          )}
        </div>

        <div className="flex items-center space-x-2">
          <div className={`w-2 h-2 rounded-full ${
            patient?.paymentStatus === 'approved' ? 'bg-success' :
            patient?.paymentStatus === 'pending'? 'bg-warning' : 'bg-error'
          }`} />
          <span className="text-xs text-muted-foreground">
            {patient?.paymentStatus === 'approved' ? 'Approved' :
             patient?.paymentStatus === 'pending'? 'Pending' : 'Verification Required'}
          </span>
        </div>
      </div>
    </div>
  );
};

export default SurgeryQueueItem;