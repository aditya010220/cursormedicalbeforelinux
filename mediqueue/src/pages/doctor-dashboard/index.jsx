import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import AuthenticatedHeader from '../../components/ui/AuthenticatedHeader';
import RoleBasedSidebar from '../../components/ui/RoleBasedSidebar';
import CriticalAlertSystem from '../../components/ui/CriticalAlertSystem';
import PatientQueueCard from './components/PatientQueueCard';
import PatientDetailsPanel from './components/PatientDetailsPanel';
import QuickStatsCards from './components/QuickStatsCards';
import EmergencyAlertButton from './components/EmergencyAlertButton';
import NotificationDropdown from '../../components/ui/NotificationDropdown';
import ProfileDropdown from '../../components/ui/ProfileDropdown';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const DoctorDashboard = () => {
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [patientQueue, setPatientQueue] = useState([]);
  const [stats, setStats] = useState({
    totalPatients: 0,
    criticalCases: 0,
    completedToday: 0,
    avgWaitTime: 0
  });
  const [filterPriority, setFilterPriority] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  // Mock patient data
  const mockPatients = [
    {
      id: 'P001',
      name: 'John Anderson',
      age: 45,
      condition: 'Chest pain and shortness of breath',
      priority: 'critical',
      waitTime: 15,
      appointmentTime: '09:30 AM',
      room: '201',
      bloodType: 'O+',
      allergies: 'Penicillin, Shellfish',
      emergencyContact: 'Jane Anderson - (555) 123-4567',
      vitals: {
        bloodPressure: '140/90',
        heartRate: '95 bpm',
        temperature: '99.2°F'
      },
      medicalHistory: `Patient has a history of hypertension and diabetes. Previous cardiac evaluation in 2022 showed mild coronary artery disease. Currently on Metformin and Lisinopril. No recent hospitalizations.`,
      reports: [
        { name: 'ECG Report', type: 'pdf', date: '2025-01-16' },
        { name: 'Chest X-Ray', type: 'image', date: '2025-01-16' }
      ]
    },
    {
      id: 'P002',
      name: 'Maria Rodriguez',
      age: 32,
      condition: 'Severe headache and nausea',
      priority: 'high',
      waitTime: 45,
      appointmentTime: '10:00 AM',
      room: '203',
      bloodType: 'A-',
      allergies: 'None known',
      emergencyContact: 'Carlos Rodriguez - (555) 987-6543',
      vitals: {
        bloodPressure: '120/80',
        heartRate: '88 bpm',
        temperature: '98.6°F'
      },
      medicalHistory: `Patient reports frequent migraines since adolescence. Currently taking birth control pills. No significant medical history. Last migraine episode was 3 months ago.`,
      reports: [
        { name: 'Blood Work', type: 'pdf', date: '2025-01-15' }
      ]
    },
    {
      id: 'P003',
      name: 'Robert Chen',
      age: 28,
      condition: 'Follow-up consultation',
      priority: 'medium',
      waitTime: 30,
      appointmentTime: '10:30 AM',
      room: '205',
      bloodType: 'B+',
      allergies: 'Latex',
      emergencyContact: 'Lisa Chen - (555) 456-7890',
      vitals: {
        bloodPressure: '118/75',
        heartRate: '72 bpm',
        temperature: '98.4°F'
      },
      medicalHistory: `Post-surgical follow-up for appendectomy performed 2 weeks ago. Recovery has been normal with no complications. Patient is active and healthy otherwise.`,
      reports: [
        { name: 'Post-Op Report', type: 'pdf', date: '2025-01-10' },
        { name: 'Surgical Notes', type: 'pdf', date: '2025-01-02' }
      ]
    },
    {
      id: 'P004',
      name: 'Emily Johnson',
      age: 67,
      condition: 'Diabetes management',
      priority: 'medium',
      waitTime: 60,
      appointmentTime: '11:00 AM',
      room: '207',
      bloodType: 'AB+',
      allergies: 'Sulfa drugs',
      emergencyContact: 'Michael Johnson - (555) 234-5678',
      vitals: {
        bloodPressure: '135/85',
        heartRate: '78 bpm',
        temperature: '98.8°F'
      },
      medicalHistory: `Type 2 diabetes diagnosed 15 years ago. Well-controlled with medication and diet. Recent HbA1c was 7.2%. Also has mild osteoarthritis in knees.`,
      reports: [
        { name: 'HbA1c Results', type: 'pdf', date: '2025-01-14' },
        { name: 'Lipid Panel', type: 'pdf', date: '2025-01-14' }
      ]
    },
    {
      id: 'P005',
      name: 'David Wilson',
      age: 41,
      condition: 'Back pain evaluation',
      priority: 'low',
      waitTime: 90,
      appointmentTime: '11:30 AM',
      room: '209',
      bloodType: 'O-',
      allergies: 'None known',
      emergencyContact: 'Sarah Wilson - (555) 345-6789',
      vitals: {
        bloodPressure: '125/82',
        heartRate: '70 bpm',
        temperature: '98.5°F'
      },
      medicalHistory: `Chronic lower back pain for 6 months. Works in construction. Previous physical therapy showed some improvement. No red flag symptoms.`,
      reports: [
        { name: 'MRI Lumbar Spine', type: 'image', date: '2025-01-12' }
      ]
    }
  ];

  useEffect(() => {
    setPatientQueue(mockPatients);
    const criticalCount = mockPatients.filter(p => p.priority === 'critical').length;
    const totalWaitTime = mockPatients.reduce((sum, p) => sum + p.waitTime, 0);
    const avgWait = Math.round(totalWaitTime / mockPatients.length);
    setStats({
      totalPatients: mockPatients.length,
      criticalCases: criticalCount,
      completedToday: 12,
      avgWaitTime: avgWait
    });
    const firstCritical = mockPatients.find(p => p.priority === 'critical');
    if (firstCritical) {
      setSelectedPatient(firstCritical);
    }
  }, []);

  const handleDragEnd = (result) => {
    if (!result.destination) return;

    const items = Array.from(patientQueue);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    setPatientQueue(items);
  };

  const handleSelectPatient = (patient) => {
    setSelectedPatient(patient);
  };

  const handleMarkCritical = (patientId) => {
    setPatientQueue(prev => prev.map(patient => 
      patient.id === patientId 
        ? { ...patient, priority: 'critical' }
        : patient
    ));
    
    // Update stats
    setStats(prev => ({
      ...prev,
      criticalCases: prev.criticalCases + 1
    }));
  };

  const handleCompleteConsultation = (patientId) => {
    setPatientQueue(prev => prev.filter(patient => patient.id !== patientId));
    
    if (selectedPatient?.id === patientId) {
      setSelectedPatient(null);
    }
    
    // Update stats
    setStats(prev => ({
      ...prev,
      totalPatients: prev.totalPatients - 1,
      completedToday: prev.completedToday + 1,
      criticalCases: selectedPatient?.priority === 'critical' ? prev.criticalCases - 1 : prev.criticalCases
    }));
  };

  const handleUpdatePatient = (patientId, updates) => {
    setPatientQueue(prev => prev.map(patient => 
      patient.id === patientId 
        ? { ...patient, ...updates }
        : patient
    ));
    
    if (selectedPatient?.id === patientId) {
      setSelectedPatient(prev => ({ ...prev, ...updates }));
    }
  };

  const handleSaveDiagnosis = (patientId, diagnosis) => {
    console.log('Saving diagnosis for patient:', patientId, diagnosis);
    // In a real app, this would save to backend
    
    // Show success notification
    const event = new CustomEvent('showToast', {
      detail: {
        type: 'success',
        message: 'Diagnosis saved successfully'
      }
    });
    window.dispatchEvent(event);
  };

  const handleEmergencyAlert = (alertData) => {
    console.log('Emergency alert triggered:', alertData);
    
    // Show emergency notification
    const event = new CustomEvent('showToast', {
      detail: {
        type: 'error',
        message: `Emergency Alert: ${alertData.type} - ${alertData.message}`
      }
    });
    window.dispatchEvent(event);
  };

  const filteredPatients = patientQueue.filter(patient => {
    const matchesSearch = patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         patient.condition.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPriority = filterPriority === 'all' || patient.priority === filterPriority;
    return matchesSearch && matchesPriority;
  });

  const sortedPatients = [...filteredPatients].sort((a, b) => {
    const priorityOrder = { critical: 0, high: 1, medium: 2, low: 3 };
    return priorityOrder[a.priority] - priorityOrder[b.priority];
  });

  return (
    <div className="min-h-screen bg-[#f7fafd]">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white shadow-sm border-b border-slate-200 flex items-center justify-between px-8 py-3">
        <div className="flex items-center space-x-4">
          <img src="/public/assets/images/no_image.png" alt="Logo" className="h-10 w-10 rounded" />
          <div>
            <span className="font-bold text-xl text-primary">MediQueue</span>
            <div className="text-xs text-muted-foreground leading-tight">Healthcare Management</div>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <EmergencyAlertButton onEmergencyAlert={() => {}} />
          <div className="relative">
            <Button
              variant="outline"
              className="relative"
              onClick={() => setNotifOpen((open) => !open)}
            >
              <Icon name="Bell" size={20} />
              <span className="absolute -top-1 -right-1 bg-error text-white text-xs rounded-full px-1">2</span>
            </Button>
            <NotificationDropdown open={notifOpen} onClose={() => setNotifOpen(false)} />
          </div>
          <div className="relative">
            <button
              className="flex items-center space-x-2 bg-emerald-500/90 hover:bg-emerald-600 transition px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              onClick={() => setProfileOpen((open) => !open)}
            >
              <span className="bg-primary text-white rounded-full px-3 py-1 font-semibold">DSJ</span>
              <div className="flex flex-col items-start text-left">
                <span className="font-medium text-sm text-white">Dr. Sarah Johnson</span>
                <span className="text-xs text-white/90 font-semibold">Doctor</span>
              </div>
              <Icon name="ChevronDown" size={18} className="text-white ml-2" />
            </button>
            <ProfileDropdown open={profileOpen} onClose={() => setProfileOpen(false)} />
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 min-h-screen bg-white border-r border-slate-200 flex flex-col">
          <RoleBasedSidebar userRole="doctor" />
        </aside>
        {/* Main Content */}
        <main className="flex-1 px-8 py-6">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-foreground">Doctor Dashboard</h1>
            <p className="text-muted-foreground text-base">
              Manage your patient queue and consultations - {new Date().toLocaleDateString('en-US', {
                weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
              })}
            </p>
          </div>
          {/* Stats Cards */}
          <QuickStatsCards stats={stats} />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-4">
            {/* Patient Queue */}
            <section className="lg:col-span-4">
              <div className="bg-card rounded-lg border border-border shadow-clinical">
                <div className="p-4 border-b border-border">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-semibold text-foreground">Patient Queue</h2>
                    <div className="flex items-center space-x-2">
                      <select
                        value={filterPriority}
                        onChange={(e) => setFilterPriority(e.target.value)}
                        className="text-sm border border-border rounded-md px-2 py-1 bg-background"
                      >
                        <option value="all">All Priorities</option>
                        <option value="critical">Critical</option>
                        <option value="high">High</option>
                        <option value="medium">Medium</option>
                        <option value="low">Low</option>
                      </select>
                    </div>
                  </div>
                  
                  <div className="relative">
                    <Icon name="Search" size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="Search patients..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="p-4 max-h-[600px] overflow-y-auto">
                  <DragDropContext onDragEnd={handleDragEnd}>
                    <Droppable droppableId="patient-queue">
                      {(provided) => (
                        <div
                          {...provided.droppableProps}
                          ref={provided.innerRef}
                          className="space-y-3"
                        >
                          {sortedPatients.map((patient, index) => (
                            <Draggable
                              key={patient.id}
                              draggableId={patient.id}
                              index={index}
                            >
                              {(provided) => (
                                <div
                                  ref={provided.innerRef}
                                  {...provided.draggableProps}
                                  {...provided.dragHandleProps}
                                >
                                  <PatientQueueCard
                                    patient={patient}
                                    onSelectPatient={handleSelectPatient}
                                    onMarkCritical={handleMarkCritical}
                                    onCompleteConsultation={handleCompleteConsultation}
                                    isSelected={selectedPatient?.id === patient.id}
                                  />
                                </div>
                              )}
                            </Draggable>
                          ))}
                          {provided.placeholder}
                        </div>
                      )}
                    </Droppable>
                  </DragDropContext>

                  {sortedPatients.length === 0 && (
                    <div className="text-center py-8">
                      <Icon name="Users" size={48} className="text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">No patients match your search</p>
                    </div>
                  )}
                </div>
              </div>
            </section>
            {/* Patient Details */}
            <section className="lg:col-span-8">
              <PatientDetailsPanel
                patient={selectedPatient}
                onUpdatePatient={handleUpdatePatient}
                onSaveDiagnosis={handleSaveDiagnosis}
              />
            </section>
          </div>
        </main>
      </div>
    </div>
  );
};

export default DoctorDashboard;