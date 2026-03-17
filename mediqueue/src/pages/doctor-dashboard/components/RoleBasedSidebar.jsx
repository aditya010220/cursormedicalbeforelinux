import React from 'react';
import Icon from '../../../components/AppIcon';
import { NavLink } from 'react-router-dom';

const navItems = [
  { label: 'Dashboard', icon: 'LayoutDashboard', to: '/doctor-dashboard', description: 'Clinical overview' },
  { label: 'Patient Queue', icon: 'Users', to: '/doctor-dashboard/queue', description: "Today's patient list" },
  { label: 'Consultations', icon: 'Stethoscope', to: '/doctor-dashboard/consultations', description: 'Active and scheduled consults' },
  { label: 'Patient Records', icon: 'FolderOpen', to: '/doctor-dashboard/records', description: 'Medical history and records' },
  { label: 'Prescriptions', icon: 'Pill', to: '/doctor-dashboard/prescriptions', description: 'Write and manage prescriptions' },
  { label: 'Lab Orders', icon: 'TestTube', to: '/doctor-dashboard/lab-orders', description: 'Order and review lab tests' },
  { label: 'Schedule', icon: 'Calendar', to: '/doctor-dashboard/schedule', description: 'Manage your schedule' },
  { label: 'Clinical Notes', icon: 'FileText', to: '/doctor-dashboard/notes', description: 'Patient notes and observations' },
];

const RoleBasedSidebar = () => {
  return (
    <nav className="flex flex-col h-full justify-between">
      <div className="pt-6">
        {navItems.map((item) => (
          <NavLink
            key={item.label}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center px-6 py-3 mb-1 rounded-lg transition-colors group ${
                isActive
                  ? 'bg-primary/10 text-primary font-semibold shadow'
                  : 'text-muted-foreground hover:bg-muted/10 hover:text-primary'
              }`
            }
            end
          >
            <Icon name={item.icon} size={20} className="mr-3" />
            <div className="flex flex-col">
              <span className="text-base leading-tight">{item.label}</span>
              <span className="text-xs text-muted-foreground group-hover:text-primary/80">{item.description}</span>
            </div>
            {item.label === 'Patient Queue' && (
              <span className="ml-auto bg-primary text-white text-xs rounded-full px-2 py-0.5">8</span>
            )}
          </NavLink>
        ))}
      </div>
      <div className="p-6">
        <button className="w-full flex items-center justify-center bg-primary text-white font-semibold py-2 rounded-lg shadow hover:bg-primary/90 transition">
          <Icon name="PlusCircle" size={18} className="mr-2" />
          New Consultation
        </button>
      </div>
    </nav>
  );
};

export default RoleBasedSidebar; 