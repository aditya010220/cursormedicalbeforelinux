import React, { useRef, useEffect } from 'react';
import Icon from '../AppIcon';

const notifications = [
  {
    id: 1,
    type: 'emergency',
    title: 'Emergency Patient',
    message: 'Patient John Doe requires immediate attention',
    time: '2 min ago',
    unread: true,
  },
  {
    id: 2,
    type: 'reminder',
    title: 'Appointment Reminder',
    message: 'Next appointment in 15 minutes',
    time: '10 min ago',
    unread: true,
  },
  {
    id: 3,
    type: 'lab',
    title: 'Lab Results Ready',
    message: 'Blood test results for Patient ID: 12345',
    time: '1 hour ago',
    unread: false,
  },
];

const iconMap = {
  emergency: { name: 'AlertTriangle', color: 'text-error' },
  reminder: { name: 'Clock', color: 'text-warning' },
  lab: { name: 'CheckCircle', color: 'text-success' },
};

const NotificationDropdown = ({ open, onClose }) => {
  const ref = useRef();

  useEffect(() => {
    if (!open) return;
    function handleClickOutside(event) {
      if (ref.current && !ref.current.contains(event.target)) {
        onClose();
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [open, onClose]);

  if (!open) return null;

  const unreadCount = notifications.filter(n => n.unread).length;

  return (
    <div ref={ref} className="absolute right-0 mt-2 w-96 bg-white rounded-xl shadow-xl border border-slate-200 z-50">
      <div className="px-6 pt-5 pb-2 border-b border-slate-100">
        <div className="font-semibold text-lg text-foreground">Notifications</div>
        <div className="text-sm text-muted-foreground">{unreadCount} unread</div>
      </div>
      <div className="divide-y divide-slate-100">
        {notifications.map((n) => (
          <div key={n.id} className="flex items-start px-6 py-4 relative bg-white hover:bg-slate-50 transition">
            <Icon name={iconMap[n.type].name} size={22} className={iconMap[n.type].color + ' mt-1 mr-3'} />
            <div className="flex-1">
              <div className="font-semibold text-[15px] text-foreground flex items-center">
                {n.title}
                {n.unread && <span className="ml-2 w-2 h-2 bg-blue-500 rounded-full inline-block"></span>}
              </div>
              <div className="text-sm text-muted-foreground mt-0.5">{n.message}</div>
              <div className="text-xs text-muted-foreground mt-1">{n.time}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="text-center py-3 border-t border-slate-100">
        <button className="text-primary font-semibold hover:underline">View All Notifications</button>
      </div>
    </div>
  );
};

export default NotificationDropdown; 