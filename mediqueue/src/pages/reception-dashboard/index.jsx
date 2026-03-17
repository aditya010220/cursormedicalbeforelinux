import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import AuthenticatedHeader from '../../components/ui/AuthenticatedHeader';
import RoleBasedSidebar from '../../components/ui/RoleBasedSidebar';
import CriticalAlertSystem from '../../components/ui/CriticalAlertSystem';
import PatientManagementPanel from './components/PatientManagementPanel';
import ScheduleTimeline from './components/ScheduleTimeline';
import BillingCalculator from './components/BillingCalculator';
import PatientQueue from './components/PatientQueue';

const ReceptionDashboard = () => {
  const [patients, setPatients] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [activeTab, setActiveTab] = useState('overview');
  const [notifications, setNotifications] = useState([]);

  // Mock appointments data
  useEffect(() => {
    const mockAppointments = [
      {
        id: 1,
        patientName: 'John Doe',
        doctor: 'Dr. Sarah Smith - Cardiology',
        date: new Date().toISOString().split('T')[0],
        time: '09:00',
        status: 'critical',
        notes: 'Chest pain, requires immediate attention'
      },
      {
        id: 2,
        patientName: 'Maria Garcia',
        doctor: 'Dr. Michael Johnson - Neurology',
        date: new Date().toISOString().split('T')[0],
        time: '10:30',
        status: 'confirmed',
        notes: 'Follow-up appointment'
      },
      {
        id: 3,
        patientName: 'Robert Wilson',
        doctor: 'Dr. Emily Williams - Pediatrics',
        date: new Date().toISOString().split('T')[0],
        time: '11:00',
        status: 'pending',
        notes: 'Regular checkup'
      },
      {
        id: 4,
        patientName: 'Lisa Thompson',
        doctor: 'Dr. David Brown - Orthopedics',
        date: new Date().toISOString().split('T')[0],
        time: '14:00',
        status: 'confirmed',
        notes: 'Knee examination'
      },
      {
        id: 5,
        patientName: 'David Chen',
        doctor: 'Dr. Lisa Davis - Dermatology',
        date: new Date().toISOString().split('T')[0],
        time: '15:30',
        status: 'pending',
        notes: 'Skin consultation'
      }
    ];
    setAppointments(mockAppointments);
  }, []);

  const handleAddPatient = (newPatient) => {
    setPatients(prev => [...prev, newPatient]);
    showNotification('Patient registered successfully', 'success');
  };

  const handleEditPatient = (patient) => {
    console.log('Edit patient:', patient);
    // In a real app, this would open an edit modal
  };

  const handleUpdateAppointment = (appointmentId, updatedData) => {
    setAppointments(prev => prev.map(apt => 
      apt.id === appointmentId ? { ...apt, ...updatedData } : apt
    ));
    showNotification('Appointment updated successfully', 'success');
  };

  const handleRescheduleAppointment = (appointmentId, newTime) => {
    setAppointments(prev => prev.map(apt => 
      apt.id === appointmentId ? { ...apt, time: newTime } : apt
    ));
    showNotification('Appointment rescheduled successfully', 'success');
  };

  const handleProcessPayment = (paymentData) => {
    console.log('Processing payment:', paymentData);
    showNotification(`Payment of $${paymentData.totals.total.toFixed(2)} processed successfully`, 'success');
  };

  const handleGenerateReceipt = (receiptData) => {
    console.log('Generating receipt:', receiptData);
    showNotification('Receipt generated successfully', 'success');
  };

  const handleUpdatePatientStatus = (patientId, newStatus) => {
    console.log('Updating patient status:', patientId, newStatus);
    showNotification(`Patient status updated to ${newStatus}`, 'success');
  };

  const handleCallPatient = (patient) => {
    console.log('Calling patient:', patient);
    showNotification(`Calling ${patient.name} to ${patient.doctor}`, 'info');
  };

  const showNotification = (message, type = 'info') => {
    const notification = {
      id: Date.now(),
      message,
      type,
      timestamp: new Date()
    };
    setNotifications(prev => [notification, ...prev.slice(0, 4)]);
    
    // Auto-remove notification after 5 seconds
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== notification.id));
    }, 5000);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.3,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3 }
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <AuthenticatedHeader />
      <RoleBasedSidebar userRole="reception" />
      <CriticalAlertSystem userRole="reception" />
      
      {/* Toast Notifications */}
      <div className="fixed top-20 right-4 z-50 space-y-2">
        {notifications.map((notification) => (
          <motion.div
            key={notification.id}
            initial={{ opacity: 0, x: 300 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 300 }}
            className={`p-4 rounded-lg shadow-lg border max-w-sm ${
              notification.type === 'success' ? 'bg-success text-success-foreground border-success' :
              notification.type === 'error' ? 'bg-error text-error-foreground border-error' :
              'bg-primary text-primary-foreground border-primary'
            }`}
          >
            <p className="text-sm font-medium">{notification.message}</p>
          </motion.div>
        ))}
      </div>

      <main className="lg:ml-64 pt-16">
        <div className="p-6">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-6"
          >
            {/* Header */}
            <motion.div variants={itemVariants} className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground">Reception Dashboard</h1>
                <p className="text-muted-foreground mt-1">
                  Manage patient intake, scheduling, and billing operations
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-muted-foreground">
                  {new Date().toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </p>
                <p className="text-sm text-muted-foreground">
                  {new Date().toLocaleTimeString('en-US', { 
                    hour: '2-digit', 
                    minute: '2-digit' 
                  })}
                </p>
              </div>
            </motion.div>

            {/* Tab Navigation */}
            <motion.div variants={itemVariants} className="border-b border-border">
              <nav className="flex space-x-8">
                {[
                  { id: 'overview', label: 'Overview', icon: 'LayoutDashboard' },
                  { id: 'queue', label: 'Patient Queue', icon: 'Users' },
                  { id: 'billing', label: 'Billing', icon: 'CreditCard' }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors duration-normal ${
                      activeTab === tab.id
                        ? 'border-primary text-primary' :'border-transparent text-muted-foreground hover:text-foreground hover:border-muted'
                    }`}
                  >
                    <span>{tab.label}</span>
                  </button>
                ))}
              </nav>
            </motion.div>

            {/* Tab Content */}
            <motion.div variants={itemVariants} className="min-h-[600px]">
              {activeTab === 'overview' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-300px)]">
                  {/* Patient Management Panel */}
                  <motion.div 
                    variants={itemVariants}
                    className="lg:col-span-3"
                  >
                    <PatientManagementPanel
                      patients={patients}
                      onAddPatient={handleAddPatient}
                      onEditPatient={handleEditPatient}
                    />
                  </motion.div>

                  {/* Schedule Timeline */}
                  <motion.div 
                    variants={itemVariants}
                    className="lg:col-span-6"
                  >
                    <ScheduleTimeline
                      appointments={appointments}
                      onUpdateAppointment={handleUpdateAppointment}
                      onRescheduleAppointment={handleRescheduleAppointment}
                    />
                  </motion.div>

                  {/* Billing Calculator */}
                  <motion.div 
                    variants={itemVariants}
                    className="lg:col-span-3"
                  >
                    <BillingCalculator
                      onProcessPayment={handleProcessPayment}
                      onGenerateReceipt={handleGenerateReceipt}
                    />
                  </motion.div>
                </div>
              )}

              {activeTab === 'queue' && (
                <motion.div variants={itemVariants} className="h-[calc(100vh-300px)]">
                  <PatientQueue
                    onUpdatePatientStatus={handleUpdatePatientStatus}
                    onCallPatient={handleCallPatient}
                  />
                </motion.div>
              )}

              {activeTab === 'billing' && (
                <motion.div variants={itemVariants} className="h-[calc(100vh-300px)]">
                  <BillingCalculator
                    onProcessPayment={handleProcessPayment}
                    onGenerateReceipt={handleGenerateReceipt}
                  />
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default ReceptionDashboard;