import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const RoleBasedSidebar = ({ userRole = 'patient' }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const location = useLocation();

  // Navigation items based on user role
  const getNavigationItems = (role) => {
    const baseItems = {
      patient: [
        {
          label: 'Dashboard',
          path: '/patient-dashboard',
          icon: 'LayoutDashboard',
          description: 'Overview and quick actions'
        },
        {
          label: 'Appointments',
          path: '/patient-appointments',
          icon: 'Calendar',
          description: 'Book and manage appointments',
          badge: '2'
        },
        {
          label: 'Medical Records',
          path: '/patient-records',
          icon: 'FileText',
          description: 'View your health records'
        },
        {
          label: 'Prescriptions',
          path: '/patient-prescriptions',
          icon: 'Pill',
          description: 'Current and past prescriptions'
        },
        {
          label: 'Lab Results',
          path: '/patient-lab-results',
          icon: 'TestTube',
          description: 'Test results and reports'
        },
        {
          label: 'Billing',
          path: '/patient-billing',
          icon: 'CreditCard',
          description: 'Payment history and invoices'
        }
      ],
      reception: [
        {
          label: 'Dashboard',
          path: '/reception-dashboard',
          icon: 'LayoutDashboard',
          description: 'Reception overview'
        },
        {
          label: 'Patient Queue',
          path: '/reception-queue',
          icon: 'Users',
          description: 'Manage patient flow',
          badge: '12',
          urgent: true
        },
        {
          label: 'Appointments',
          path: '/reception-appointments',
          icon: 'Calendar',
          description: 'Schedule and manage appointments'
        },
        {
          label: 'Patient Registration',
          path: '/reception-registration',
          icon: 'UserPlus',
          description: 'Register new patients'
        },
        {
          label: 'Check-in/Check-out',
          path: '/reception-checkin',
          icon: 'ClipboardCheck',
          description: 'Patient arrival and departure'
        },
        {
          label: 'Billing & Insurance',
          path: '/reception-billing',
          icon: 'Receipt',
          description: 'Process payments and claims'
        },
        {
          label: 'Reports',
          path: '/reception-reports',
          icon: 'BarChart3',
          description: 'Daily and monthly reports'
        }
      ],
      doctor: [
        {
          label: 'Dashboard',
          path: '/doctor-dashboard',
          icon: 'LayoutDashboard',
          description: 'Clinical overview'
        },
        {
          label: 'Patient Queue',
          path: '/doctor-queue',
          icon: 'Users',
          description: 'Today\'s patient list',
          badge: '8',
          urgent: true
        },
        {
          label: 'Consultations',
          path: '/doctor-consultations',
          icon: 'Stethoscope',
          description: 'Active and scheduled consultations'
        },
        {
          label: 'Patient Records',
          path: '/doctor-records',
          icon: 'FolderOpen',
          description: 'Medical history and records'
        },
        {
          label: 'Prescriptions',
          path: '/doctor-prescriptions',
          icon: 'Pill',
          description: 'Write and manage prescriptions'
        },
        {
          label: 'Lab Orders',
          path: '/doctor-lab-orders',
          icon: 'TestTube',
          description: 'Order and review lab tests'
        },
        {
          label: 'Schedule',
          path: '/doctor-schedule',
          icon: 'Calendar',
          description: 'Manage your schedule'
        },
        {
          label: 'Clinical Notes',
          path: '/doctor-notes',
          icon: 'FileText',
          description: 'Patient notes and observations'
        }
      ],
      operation: [
        {
          label: 'Dashboard',
          path: '/operation-dashboard',
          icon: 'LayoutDashboard',
          description: 'Operations overview'
        },
        {
          label: 'Surgery Schedule',
          path: '/operation-surgery',
          icon: 'Scissors',
          description: 'Operating theater schedule',
          badge: '3',
          urgent: true
        },
        {
          label: 'Emergency Queue',
          path: '/operation-emergency',
          icon: 'AlertTriangle',
          description: 'Emergency cases priority',
          badge: '1',
          critical: true
        },
        {
          label: 'Theater Management',
          path: '/operation-theater',
          icon: 'Building',
          description: 'OR availability and setup'
        },
        {
          label: 'Staff Coordination',
          path: '/operation-staff',
          icon: 'UserCheck',
          description: 'Surgical team assignments'
        },
        {
          label: 'Equipment Status',
          path: '/operation-equipment',
          icon: 'Wrench',
          description: 'Medical equipment tracking'
        },
        {
          label: 'Patient Prep',
          path: '/operation-prep',
          icon: 'ClipboardList',
          description: 'Pre-operative preparations'
        },
        {
          label: 'Recovery Tracking',
          path: '/operation-recovery',
          icon: 'Activity',
          description: 'Post-operative monitoring'
        }
      ]
    };

    return baseItems[role.toLowerCase()] || baseItems.patient;
  };

  const navigationItems = getNavigationItems(userRole);

  const isActive = (path) => {
    return location.pathname === path;
  };

  const getBadgeColor = (item) => {
    if (item.critical) return 'bg-error text-error-foreground animate-heartbeat';
    if (item.urgent) return 'bg-warning text-warning-foreground';
    return 'bg-primary text-primary-foreground';
  };

  const handleToggleCollapse = () => {
    setIsCollapsed(!isCollapsed);
  };

  const handleMobileToggle = () => {
    setIsMobileOpen(!isMobileOpen);
  };

  // Close mobile sidebar when route changes
  useEffect(() => {
    setIsMobileOpen(false);
  }, [location.pathname]);

  // Close mobile sidebar on larger screens
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMobileOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <>
      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-drawer lg:hidden"
          onClick={handleMobileToggle}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed top-16 left-0 h-[calc(100vh-4rem)] bg-card border-r border-border shadow-clinical z-drawer
        transition-all duration-normal ease-clinical
        ${isCollapsed ? 'w-16' : 'w-64'}
        ${isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="flex flex-col h-full">
          {/* Sidebar Header */}
          <div className="flex items-center justify-between p-4 border-b border-border">
            {!isCollapsed && (
              <div className="flex items-center space-x-2">
                <div className={`w-2 h-2 rounded-full ${
                  userRole === 'doctor' ? 'bg-accent' :
                  userRole === 'reception' ? 'bg-primary' :
                  userRole === 'operation'? 'bg-warning' : 'bg-secondary'
                }`} />
                <span className="text-sm font-medium text-foreground capitalize">
                  {userRole} Portal
                </span>
              </div>
            )}
            
            <Button
              variant="ghost"
              size="icon"
              onClick={handleToggleCollapse}
              className="hidden lg:flex focus-ring"
              aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              <Icon name={isCollapsed ? "ChevronRight" : "ChevronLeft"} size={16} />
            </Button>
          </div>

          {/* Navigation Items */}
          <nav className="flex-1 overflow-y-auto py-4">
            <div className="space-y-1 px-3">
              {navigationItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`
                    group flex items-center px-3 py-3 text-sm font-medium rounded-lg
                    transition-all duration-normal hover-lift focus-ring
                    ${isActive(item.path)
                      ? 'bg-primary text-primary-foreground shadow-sm'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                    }
                  `}
                  title={isCollapsed ? item.label : ''}
                >
                  <Icon 
                    name={item.icon} 
                    size={20} 
                    className={`flex-shrink-0 ${isCollapsed ? 'mx-auto' : 'mr-3'}`}
                  />
                  
                  {!isCollapsed && (
                    <>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className="truncate">{item.label}</span>
                          {item.badge && (
                            <span className={`
                              ml-2 px-2 py-0.5 text-xs font-medium rounded-full
                              ${getBadgeColor(item)}
                            `}>
                              {item.badge}
                            </span>
                          )}
                        </div>
                        {item.description && (
                          <p className="text-xs opacity-75 mt-0.5 truncate">
                            {item.description}
                          </p>
                        )}
                      </div>
                    </>
                  )}
                </Link>
              ))}
            </div>
          </nav>

          {/* Quick Actions */}
          {!isCollapsed && (
            <div className="p-4 border-t border-border">
              <div className="space-y-2">
                {userRole === 'operation' && (
                  <Button
                    variant="destructive"
                    size="sm"
                    fullWidth
                    iconName="AlertTriangle"
                    iconPosition="left"
                    iconSize={16}
                    className="animate-heartbeat"
                  >
                    Emergency Alert
                  </Button>
                )}
                
                {userRole === 'doctor' && (
                  <Button
                    variant="outline"
                    size="sm"
                    fullWidth
                    iconName="Plus"
                    iconPosition="left"
                    iconSize={16}
                  >
                    New Consultation
                  </Button>
                )}
                
                {userRole === 'reception' && (
                  <Button
                    variant="outline"
                    size="sm"
                    fullWidth
                    iconName="UserPlus"
                    iconPosition="left"
                    iconSize={16}
                  >
                    Register Patient
                  </Button>
                )}
                
                {userRole === 'patient' && (
                  <Button
                    variant="outline"
                    size="sm"
                    fullWidth
                    iconName="Calendar"
                    iconPosition="left"
                    iconSize={16}
                  >
                    Book Appointment
                  </Button>
                )}
              </div>
            </div>
          )}
        </div>
      </aside>

      {/* Mobile Toggle Button */}
      <Button
        variant="ghost"
        size="icon"
        onClick={handleMobileToggle}
        className="fixed top-20 left-4 z-drawer lg:hidden focus-ring"
        aria-label="Toggle sidebar"
      >
        <Icon name="Menu" size={20} />
      </Button>
    </>
  );
};

export default RoleBasedSidebar;