import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import Icon from '../AppIcon';
import Button from './Button';

const AuthenticatedHeader = () => {
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [isNotificationDropdownOpen, setIsNotificationDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { user, logout } = useAuth();
  const profileDropdownRef = useRef(null);
  const notificationDropdownRef = useRef(null);

  // Mock notifications
  const notifications = [
    {
      id: 1,
      type: 'critical',
      title: 'Emergency Patient',
      message: 'Patient John Doe requires immediate attention',
      time: '2 min ago',
      unread: true
    },
    {
      id: 2,
      type: 'warning',
      title: 'Appointment Reminder',
      message: 'Next appointment in 15 minutes',
      time: '10 min ago',
      unread: true
    },
    {
      id: 3,
      type: 'success',
      title: 'Lab Results Ready',
      message: 'Blood test results for Patient ID: 12345',
      time: '1 hour ago',
      unread: false
    }
  ];

  const unreadCount = notifications.filter(n => n.unread).length;

  const getRoleColor = (role) => {
    switch (role?.toLowerCase()) {
      case 'doctor':
        return 'bg-accent text-accent-foreground';
      case 'reception':
        return 'bg-primary text-primary-foreground';
      case 'operation':
        return 'bg-warning text-warning-foreground';
      case 'patient':
        return 'bg-secondary text-secondary-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'critical':
        return 'AlertTriangle';
      case 'warning':
        return 'Clock';
      case 'success':
        return 'CheckCircle';
      default:
        return 'Info';
    }
  };

  const getNotificationColor = (type) => {
    switch (type) {
      case 'critical':
        return 'text-error';
      case 'warning':
        return 'text-warning';
      case 'success':
        return 'text-success';
      default:
        return 'text-primary';
    }
  };

  const handleLogout = () => {
    logout();
  };

  const handleProfileClick = () => {
    setIsProfileDropdownOpen(!isProfileDropdownOpen);
    setIsNotificationDropdownOpen(false);
  };

  const handleNotificationClick = () => {
    setIsNotificationDropdownOpen(!isNotificationDropdownOpen);
    setIsProfileDropdownOpen(false);
  };

  const handleMobileMenuToggle = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    setIsProfileDropdownOpen(false);
    setIsNotificationDropdownOpen(false);
  };

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileDropdownRef.current && !profileDropdownRef.current.contains(event.target)) {
        setIsProfileDropdownOpen(false);
      }
      if (notificationDropdownRef.current && !notificationDropdownRef.current.contains(event.target)) {
        setIsNotificationDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (!user) return null;

  return (
    <header className="fixed top-0 left-0 right-0 z-header bg-card border-b border-border shadow-clinical">
      <div className="flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link 
          to="/landing-page" 
          className="flex items-center space-x-3 hover-lift focus-ring rounded-md"
        >
          <div className="flex items-center justify-center w-10 h-10 bg-primary rounded-lg">
            <Icon name="Heart" size={24} color="white" strokeWidth={2.5} />
          </div>
          <div className="hidden sm:flex flex-col">
            <span className="text-xl font-semibold text-foreground">MediQueue</span>
            <span className="text-xs text-muted-foreground -mt-1">Healthcare Management</span>
          </div>
        </Link>

        {/* Right Side Actions */}
        <div className="flex items-center space-x-4">
          {/* Emergency Button - Only for staff */}
          {user?.role !== 'patient' && (
            <Button
              variant="destructive"
              size="sm"
              iconName="AlertTriangle"
              iconPosition="left"
              iconSize={16}
              className="hidden sm:flex animate-heartbeat"
            >
              Emergency
            </Button>
          )}

          {/* Notifications */}
          <div className="relative" ref={notificationDropdownRef}>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleNotificationClick}
              className="relative focus-ring"
              aria-label="Notifications"
            >
              <Icon name="Bell" size={20} />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-error text-error-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center animate-heartbeat">
                  {unreadCount}
                </span>
              )}
            </Button>

            {/* Notifications Dropdown */}
            {isNotificationDropdownOpen && (
              <div className="absolute right-0 mt-2 w-80 bg-popover border border-border rounded-lg shadow-lg animate-fade-in z-dropdown">
                <div className="p-4 border-b border-border">
                  <h3 className="font-semibold text-foreground">Notifications</h3>
                  <p className="text-sm text-muted-foreground">{unreadCount} unread</p>
                </div>
                <div className="max-h-96 overflow-y-auto">
                  {notifications.map((notification) => (
                    <div
                      key={notification.id}
                      className={`p-4 border-b border-border hover:bg-muted transition-colors duration-normal cursor-pointer ${
                        notification.unread ? 'bg-primary/5' : ''
                      }`}
                    >
                      <div className="flex items-start space-x-3">
                        <Icon 
                          name={getNotificationIcon(notification.type)} 
                          size={16} 
                          className={getNotificationColor(notification.type)}
                        />
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-foreground text-sm">{notification.title}</p>
                          <p className="text-sm text-muted-foreground mt-1">{notification.message}</p>
                          <p className="text-xs text-muted-foreground mt-2">{notification.time}</p>
                        </div>
                        {notification.unread && (
                          <div className="w-2 h-2 bg-primary rounded-full"></div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-4 border-t border-border">
                  <Button variant="ghost" size="sm" fullWidth>
                    View All Notifications
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* User Profile */}
          <div className="relative" ref={profileDropdownRef}>
            <Button
              variant="ghost"
              onClick={handleProfileClick}
              className="flex items-center space-x-3 focus-ring hover-lift"
            >
              <div className="flex items-center justify-center w-8 h-8 bg-primary text-primary-foreground rounded-full">
                <span className="text-sm font-medium">
                  {user?.name?.split(' ').map(n => n[0]).join('') || 'U'}
                </span>
              </div>
              <div className="hidden md:flex flex-col items-start">
                <span className="text-sm font-medium text-foreground">{user?.name || 'User'}</span>
                <span className={`text-xs px-2 py-0.5 rounded-full ${getRoleColor(user?.role)}`}>
                  {user?.role?.charAt(0).toUpperCase() + user?.role?.slice(1) || 'User'}
                </span>
              </div>
              <Icon name="ChevronDown" size={16} className="text-muted-foreground" />
            </Button>

            {/* Profile Dropdown */}
            {isProfileDropdownOpen && (
              <div className="absolute right-0 mt-2 w-64 bg-popover border border-border rounded-lg shadow-lg animate-fade-in z-dropdown">
                <div className="p-4 border-b border-border">
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center justify-center w-12 h-12 bg-primary text-primary-foreground rounded-full">
                      <span className="text-lg font-medium">
                        {user?.name?.split(' ').map(n => n[0]).join('') || 'U'}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{user?.name || 'User'}</p>
                      <p className="text-sm text-muted-foreground">{user?.email || 'user@example.com'}</p>
                      <span className={`inline-block text-xs px-2 py-0.5 rounded-full mt-1 ${getRoleColor(user?.role)}`}>
                        {user?.role?.charAt(0).toUpperCase() + user?.role?.slice(1) || 'User'} - {user?.department || 'General'}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="py-2">
                  <button className="flex items-center space-x-3 w-full px-4 py-2 text-sm text-foreground hover:bg-muted transition-colors duration-normal">
                    <Icon name="User" size={16} />
                    <span>Profile Settings</span>
                  </button>
                  <button className="flex items-center space-x-3 w-full px-4 py-2 text-sm text-foreground hover:bg-muted transition-colors duration-normal">
                    <Icon name="Settings" size={16} />
                    <span>Preferences</span>
                  </button>
                  <button className="flex items-center space-x-3 w-full px-4 py-2 text-sm text-foreground hover:bg-muted transition-colors duration-normal">
                    <Icon name="HelpCircle" size={16} />
                    <span>Help & Support</span>
                  </button>
                </div>
                
                <div className="border-t border-border py-2">
                  <button 
                    onClick={handleLogout}
                    className="flex items-center space-x-3 w-full px-4 py-2 text-sm text-error hover:bg-error/10 transition-colors duration-normal"
                  >
                    <Icon name="LogOut" size={16} />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={handleMobileMenuToggle}
              className="focus-ring"
              aria-label="Toggle mobile menu"
            >
              <Icon name={isMobileMenuOpen ? "X" : "Menu"} size={24} />
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden animate-fade-in bg-card border-t border-border">
          <div className="px-4 py-4 space-y-4">
            {user?.role !== 'patient' && (
              <Button
                variant="destructive"
                fullWidth
                iconName="AlertTriangle"
                iconPosition="left"
                iconSize={16}
                className="animate-heartbeat"
              >
                Emergency Alert
              </Button>
            )}
            
            <div className="pt-4 border-t border-border">
              <div className="flex items-center space-x-3 mb-4">
                <div className="flex items-center justify-center w-12 h-12 bg-primary text-primary-foreground rounded-full">
                  <span className="text-lg font-medium">
                    {user?.name?.split(' ').map(n => n[0]).join('') || 'U'}
                  </span>
                </div>
                <div>
                  <p className="font-medium text-foreground">{user?.name || 'User'}</p>
                  <span className={`inline-block text-xs px-2 py-0.5 rounded-full ${getRoleColor(user?.role)}`}>
                    {user?.role?.charAt(0).toUpperCase() + user?.role?.slice(1) || 'User'}
                  </span>
                </div>
              </div>
              
              <Button
                variant="outline"
                fullWidth
                onClick={handleLogout}
                iconName="LogOut"
                iconPosition="left"
                iconSize={16}
              >
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default AuthenticatedHeader;