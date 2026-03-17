import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import AuthenticatedHeader from '../../components/ui/AuthenticatedHeader';
import RoleBasedSidebar from '../../components/ui/RoleBasedSidebar';
import CriticalAlertSystem from '../../components/ui/CriticalAlertSystem';
import AppointmentBookingForm from './components/AppointmentBookingForm';
import AppointmentsTable from './components/AppointmentsTable';
import ReportUploadZone from './components/ReportUploadZone';
import EmergencyAlertButton from './components/EmergencyAlertButton';
import QuickActionsSidebar from './components/QuickActionsSidebar';
import LoadingSkeleton from './components/LoadingSkeleton';
import ToastNotification from './components/ToastNotification';

const PatientDashboard = () => {
  const [appointments, setAppointments] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [uploadedReports, setUploadedReports] = useState([]);

  // Mock appointments data
  const mockAppointments = [
    {
      id: 1,
      date: '2025-07-18',
      time: '10:00',
      doctor: 'Dr. Sarah Smith',
      specialty: 'Cardiology',
      reason: 'Regular checkup and blood pressure monitoring',
      status: 'confirmed',
      createdAt: '2025-07-16T10:00:00Z'
    },
    {
      id: 2,
      date: '2025-07-20',
      time: '14:30',
      doctor: 'Dr. Michael Johnson',
      specialty: 'Neurology',
      reason: 'Follow-up for migraine treatment',
      status: 'pending',
      createdAt: '2025-07-16T11:00:00Z'
    },
    {
      id: 3,
      date: '2025-07-15',
      time: '09:00',
      doctor: 'Dr. Emily Williams',
      specialty: 'Pediatrics',
      reason: 'Vaccination and general health check',
      status: 'completed',
      createdAt: '2025-07-14T15:00:00Z'
    },
    {
      id: 4,
      date: '2025-07-22',
      time: '11:00',
      doctor: 'Dr. David Brown',
      specialty: 'Orthopedics',
      reason: 'Knee pain evaluation and X-ray review',
      status: 'critical',
      createdAt: '2025-07-16T12:00:00Z'
    }
  ];

  // Initialize data
  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      
      // Simulate API loading
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setAppointments(mockAppointments);
      setIsLoading(false);
      
      // Show welcome notification
      addNotification({
        type: 'info',
        title: 'Welcome Back!',
        message: 'Your patient dashboard is ready. You have 2 upcoming appointments.',
        autoDismiss: true,
        duration: 5
      });
    };

    loadData();
  }, []);

  // Get upcoming appointments
  const upcomingAppointments = appointments.filter(appointment => {
    const appointmentDate = new Date(appointment.date);
    const today = new Date();
    return appointmentDate >= today && appointment.status !== 'completed' && appointment.status !== 'cancelled';
  }).sort((a, b) => new Date(a.date) - new Date(b.date));

  // Add notification helper
  const addNotification = (notification) => {
    const newNotification = {
      id: Date.now() + Math.random(),
      timestamp: new Date().toISOString(),
      ...notification
    };
    setNotifications(prev => [newNotification, ...prev]);
  };

  // Handle booking submission
  const handleBookingSubmit = (appointmentData) => {
    const newAppointment = {
      ...appointmentData,
      doctor: mockAppointments.find(apt => apt.doctor.includes(appointmentData.doctor.split('-')[1]))?.doctor || 'Dr. Unknown',
      specialty: 'General Medicine'
    };
    
    setAppointments(prev => [newAppointment, ...prev]);
    
    addNotification({
      type: 'success',
      title: 'Appointment Booked Successfully!',
      message: `Your appointment with ${newAppointment.doctor} has been scheduled for ${new Date(newAppointment.date).toLocaleDateString()}.`,
      autoDismiss: true,
      duration: 6,
      actions: [
        { id: 'view', label: 'View Details' },
        { id: 'calendar', label: 'Add to Calendar' }
      ]
    });
  };

  // Handle appointment reschedule
  const handleReschedule = (appointment) => {
    addNotification({
      type: 'info',
      title: 'Reschedule Request',
      message: `Reschedule request for appointment with ${appointment.doctor} has been sent to the reception.`,
      autoDismiss: true,
      duration: 5,
      actions: [
        { id: 'track', label: 'Track Status' }
      ]
    });
  };

  // Handle appointment cancellation
  const handleCancel = (appointment) => {
    setAppointments(prev => 
      prev.map(apt => 
        apt.id === appointment.id 
          ? { ...apt, status: 'cancelled' }
          : apt
      )
    );
    
    addNotification({
      type: 'warning',
      title: 'Appointment Cancelled',
      message: `Your appointment with ${appointment.doctor} has been cancelled successfully.`,
      autoDismiss: true,
      duration: 5
    });
  };

  // Handle file upload
  const handleFileUpload = (fileData) => {
    setUploadedReports(prev => [...prev, fileData]);
    
    addNotification({
      type: 'success',
      title: 'Report Uploaded',
      message: `${fileData.name} has been uploaded successfully and shared with your healthcare provider.`,
      autoDismiss: true,
      duration: 4
    });
  };

  // Handle emergency alert
  const handleEmergencyAlert = (emergencyData) => {
    addNotification({
      type: 'error',
      title: 'Emergency Alert Sent',
      message: 'Medical staff have been notified immediately. Please remain calm and stay where you are.',
      autoDismiss: false,
      actions: [
        { id: 'status', label: 'Check Status' },
        { id: 'call', label: 'Call 911' }
      ]
    });
  };

  // Handle quick actions
  const handleQuickAction = (actionId) => {
    const actionMessages = {
      'book-appointment': 'Redirecting to appointment booking...',
      'view-records': 'Loading your medical records...',
      'prescriptions': 'Fetching current prescriptions...',
      'lab-results': 'Retrieving latest lab results...',
      'billing': 'Opening billing information...'
    };

    addNotification({
      type: 'info',
      title: 'Quick Action',
      message: actionMessages[actionId] || 'Processing your request...',
      autoDismiss: true,
      duration: 3
    });
  };

  // Handle notification dismiss
  const handleNotificationDismiss = (notificationId) => {
    setNotifications(prev => prev.filter(n => n.id !== notificationId));
  };

  // Handle notification action
  const handleNotificationAction = (notificationId, action) => {
    console.log('Notification action:', action);
    // Handle specific actions here
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <AuthenticatedHeader />
        <RoleBasedSidebar userRole="patient" />
        <main className="lg:ml-64 pt-16">
          <div className="p-6">
            <LoadingSkeleton type="default" />
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <AuthenticatedHeader />
      
      {/* Sidebar */}
      <RoleBasedSidebar userRole="patient" />
      
      {/* Critical Alert System */}
      <CriticalAlertSystem userRole="patient" />
      
      {/* Toast Notifications */}
      <ToastNotification
        notifications={notifications}
        onDismiss={handleNotificationDismiss}
        onAction={handleNotificationAction}
      />
      
      {/* Main Content */}
      <main className="lg:ml-64 pt-16">
        <div className="p-6">
          {/* Page Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground">Patient Dashboard</h1>
                <p className="text-muted-foreground mt-1">
                  Manage your appointments and health records
                </p>
              </div>
              <div className="mt-4 sm:mt-0 text-sm text-muted-foreground">
                Last updated: {new Date().toLocaleString()}
              </div>
            </div>
          </motion.div>

          {/* Dashboard Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
            {/* Main Content Area */}
            <div className="xl:col-span-3 space-y-6">
              {/* Appointment Booking Form */}
              <AppointmentBookingForm onBookingSubmit={handleBookingSubmit} />
              
              {/* Appointments Table */}
              <AppointmentsTable
                appointments={appointments}
                onReschedule={handleReschedule}
                onCancel={handleCancel}
              />
              
              {/* Report Upload Zone */}
              <ReportUploadZone onFileUpload={handleFileUpload} />
            </div>

            {/* Sidebar Content */}
            <div className="xl:col-span-1">
              <QuickActionsSidebar
                upcomingAppointments={upcomingAppointments}
                onQuickAction={handleQuickAction}
              />
            </div>
          </div>
        </div>
      </main>
      
      {/* Emergency Alert Button */}
      <EmergencyAlertButton onEmergencyAlert={handleEmergencyAlert} />
    </div>
  );
};

export default PatientDashboard;