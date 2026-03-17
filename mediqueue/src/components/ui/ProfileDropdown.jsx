import React, { useRef, useEffect } from 'react';
import Icon from '../AppIcon';

const user = {
  initials: 'DSJ',
  name: 'Dr. Sarah Johnson',
  email: 'sarah.johnson@mediqueue.com',
  role: 'Doctor - Cardiology',
  roleColor: 'bg-emerald-600',
};

const ProfileDropdown = ({ open, onClose }) => {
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

  return (
    <div ref={ref} className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-xl border border-slate-200 z-50">
      <div className="px-6 pt-5 pb-3 border-b border-slate-100 flex items-center">
        <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center text-xl font-bold mr-4">
          {user.initials}
        </div>
        <div>
          <div className="font-semibold text-lg text-foreground leading-tight">{user.name}</div>
          <div className="text-sm text-muted-foreground">{user.email}</div>
          <div className={`inline-block mt-1 px-3 py-0.5 rounded-full text-xs font-semibold text-white ${user.roleColor}`}>
            {user.role}
          </div>
        </div>
      </div>
      <div className="divide-y divide-slate-100">
        <button className="w-full flex items-center px-6 py-3 text-left hover:bg-slate-50 transition">
          <Icon name="User" size={18} className="mr-3 text-primary" />
          Profile Settings
        </button>
        <button className="w-full flex items-center px-6 py-3 text-left hover:bg-slate-50 transition">
          <Icon name="Sliders" size={18} className="mr-3 text-primary" />
          Preferences
        </button>
        <button className="w-full flex items-center px-6 py-3 text-left hover:bg-slate-50 transition">
          <Icon name="HelpCircle" size={18} className="mr-3 text-primary" />
          Help & Support
        </button>
      </div>
      <div className="border-t border-slate-100">
        <button className="w-full flex items-center px-6 py-3 text-left text-error font-semibold hover:bg-error/10 transition">
          <Icon name="LogOut" size={18} className="mr-3 text-error" />
          Sign Out
        </button>
      </div>
    </div>
  );
};

export default ProfileDropdown; 