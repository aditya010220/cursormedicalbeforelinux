import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import AuthenticatedHeader from '../../components/ui/AuthenticatedHeader';
import RoleBasedSidebar from '../../components/ui/RoleBasedSidebar';
import CriticalAlertSystem from '../../components/ui/CriticalAlertSystem';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';
import SurgeryQueueItem from './components/SurgeryQueueItem';
import PatientDetailsPanel from './components/PatientDetailsPanel';
import CompletionConfetti from './components/CompletionConfetti';
import QueueFilters from './components/QueueFilters';

const OperationDashboard = () => {
  const [surgeryQueue, setSurgeryQueue] = useState([]);
  const [filteredQueue, setFilteredQueue] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [draggedItem, setDraggedItem] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [filters, setFilters] = useState({
    urgency: 'all',
    procedureType: '',
    surgeon: ''
  });

  // Mock surgery queue data
  const mockSurgeryQueue = [
    {
      id: 1,
      name: 'John Doe',
      patientId: 'P001',
      age: 45,
      gender: 'Male',
      bloodType: 'A+',
      procedureType: 'Cardiac Surgery',
      surgeon: 'Dr. Sarah Johnson',
      urgencyLevel: 'immediate',
      estimatedDuration: 180,
      scheduledTime: new Date(Date.now() + 15 * 60 * 1000).toISOString(),
      operatingRoom: 'OR-1',
      status: 'scheduled',
      paymentStatus: 'approved',
      phone: '(555) 123-4567',
      email: 'john.doe@email.com',
      address: '123 Main St, City, State 12345',
      medicalHistory: {
        conditions: ['Hypertension', 'Diabetes Type 2'],
        surgeries: [
          { procedure: 'Appendectomy', date: '2020-03-15', hospital: 'General Hospital' }
        ]
      },
      currentMedications: [
        { name: 'Metformin', dosage: '500mg', frequency: 'Twice daily' },
        { name: 'Lisinopril', dosage: '10mg', frequency: 'Once daily' }
      ],
      preOpMedications: [
        { name: 'Cefazolin', timing: '30 min before incision', status: 'Pending' }
      ],
      allergies: {
        drugs: [
          { name: 'Penicillin', severity: 'Severe' }
        ],
        environmental: ['Latex', 'Shellfish']
      },
      preOpRequirements: {
        npoStatus: 'NPO since midnight',
        consent: 'Signed',
        checklist: [
          { item: 'Pre-operative assessment completed', completed: true },
          { item: 'Consent form signed', completed: true },
          { item: 'NPO status confirmed', completed: true },
          { item: 'IV access established', completed: false }
        ]
      },
      notes: [
        { author: 'Dr. Smith', date: '2025-07-16', content: 'Patient stable, ready for surgery' }
      ]
    },
    {
      id: 2,
      name: 'Jane Smith',
      patientId: 'P002',
      age: 32,
      gender: 'Female',
      bloodType: 'O-',
      procedureType: 'Orthopedic Surgery',
      surgeon: 'Dr. Michael Chen',
      urgencyLevel: '1-hour',
      estimatedDuration: 120,
      scheduledTime: new Date(Date.now() + 45 * 60 * 1000).toISOString(),
      operatingRoom: 'OR-2',
      status: 'prep',
      paymentStatus: 'pending',
      phone: '(555) 987-6543',
      email: 'jane.smith@email.com',
      address: '456 Oak Ave, City, State 12345',
      medicalHistory: {
        conditions: ['Asthma'],
        surgeries: []
      },
      currentMedications: [
        { name: 'Albuterol', dosage: '90mcg', frequency: 'As needed' }
      ],
      preOpMedications: [
        { name: 'Midazolam', timing: '15 min before surgery', status: 'Administered' }
      ],
      allergies: {
        drugs: [],
        environmental: ['Pollen']
      },
      preOpRequirements: {
        npoStatus: 'NPO since 6 AM',
        consent: 'Signed',
        checklist: [
          { item: 'Pre-operative assessment completed', completed: true },
          { item: 'Consent form signed', completed: true },
          { item: 'NPO status confirmed', completed: true },
          { item: 'IV access established', completed: true }
        ]
      },
      notes: []
    },
    {
      id: 3,
      name: 'Robert Johnson',
      patientId: 'P003',
      age: 68,
      gender: 'Male',
      bloodType: 'B+',
      procedureType: 'General Surgery',
      surgeon: 'Dr. Emily Rodriguez',
      urgencyLevel: '3-hour',
      estimatedDuration: 90,
      scheduledTime: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(),
      operatingRoom: 'OR-3',
      status: 'in-progress',
      paymentStatus: 'approved',
      phone: '(555) 456-7890',
      email: 'robert.johnson@email.com',
      address: '789 Pine Rd, City, State 12345',
      medicalHistory: {
        conditions: ['High Cholesterol', 'Arthritis'],
        surgeries: [
          { procedure: 'Gallbladder removal', date: '2018-11-20', hospital: 'Metro Hospital' }
        ]
      },
      currentMedications: [
        { name: 'Atorvastatin', dosage: '20mg', frequency: 'Once daily' }
      ],
      preOpMedications: [
        { name: 'Vancomycin', timing: '1 hour before incision', status: 'Administered' }
      ],
      allergies: {
        drugs: [],
        environmental: []
      },
      preOpRequirements: {
        npoStatus: 'NPO since 2 AM',
        consent: 'Signed',
        checklist: [
          { item: 'Pre-operative assessment completed', completed: true },
          { item: 'Consent form signed', completed: true },
          { item: 'NPO status confirmed', completed: true },
          { item: 'IV access established', completed: true }
        ]
      },
      notes: []
    }
  ];

  // Initialize queue
  useEffect(() => {
    setSurgeryQueue(mockSurgeryQueue);
    setFilteredQueue(mockSurgeryQueue);
  }, []);

  // Apply filters
  useEffect(() => {
    let filtered = [...surgeryQueue];

    if (filters.urgency !== 'all') {
      filtered = filtered.filter(patient => patient.urgencyLevel === filters.urgency);
    }

    if (filters.procedureType) {
      filtered = filtered.filter(patient => patient.procedureType === filters.procedureType);
    }

    if (filters.surgeon) {
      filtered = filtered.filter(patient => patient.surgeon === filters.surgeon);
    }

    setFilteredQueue(filtered);
  }, [filters, surgeryQueue]);

  const handleDragStart = (patientId) => {
    setDraggedItem(patientId);
  };

  const handleDragEnd = () => {
    setDraggedItem(null);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e, targetIndex) => {
    e.preventDefault();
    if (!draggedItem) return;

    const draggedIndex = filteredQueue.findIndex(p => p.id === draggedItem);
    if (draggedIndex === -1 || draggedIndex === targetIndex) return;

    const newQueue = [...filteredQueue];
    const [draggedPatient] = newQueue.splice(draggedIndex, 1);
    newQueue.splice(targetIndex, 0, draggedPatient);

    setFilteredQueue(newQueue);
    setSurgeryQueue(newQueue);
  };

  const handleStatusUpdate = (patientId, newStatus) => {
    const updateQueue = (queue) => queue.map(patient => 
      patient.id === patientId ? { ...patient, status: newStatus } : patient
    );
    
    setSurgeryQueue(updateQueue);
    setFilteredQueue(updateQueue);
  };

  const handleViewDetails = (patient) => {
    setSelectedPatient(patient);
    setIsPanelOpen(true);
  };

  const handleComplete = (patient) => {
    handleStatusUpdate(patient.id, 'completed');
    setShowConfetti(true);
    
    // Show completion toast
    setTimeout(() => {
      alert(`Surgery completed for ${patient.name}!`);
    }, 500);
  };

  const handleUpdateNotes = (patientId, notes) => {
    const updateQueue = (queue) => queue.map(patient => 
      patient.id === patientId 
        ? { 
            ...patient, 
            notes: [
              ...patient.notes,
              {
                author: 'Current User',
                date: new Date().toISOString().split('T')[0],
                content: notes
              }
            ]
          }
        : patient
    );
    
    setSurgeryQueue(updateQueue);
    setFilteredQueue(updateQueue);
  };

  const handleFilterChange = (filterType, value) => {
    if (filterType === 'reset') {
      setFilters({
        urgency: 'all',
        procedureType: '',
        surgeon: ''
      });
    } else {
      setFilters(prev => ({
        ...prev,
        [filterType]: value
      }));
    }
  };

  const getQueueStats = () => {
    const total = surgeryQueue.length;
    const immediate = surgeryQueue.filter(p => p.urgencyLevel === 'immediate').length;
    const inProgress = surgeryQueue.filter(p => p.status === 'in-progress').length;
    const completed = surgeryQueue.filter(p => p.status === 'completed').length;
    
    return { total, immediate, inProgress, completed };
  };

  const stats = getQueueStats();

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Operation Dashboard - MediQueue</title>
        <meta name="description" content="Surgical procedures and emergency case management dashboard" />
      </Helmet>

      <AuthenticatedHeader />
      <RoleBasedSidebar userRole="operation" />
      <CriticalAlertSystem userRole="operation" />

      {/* Main Content */}
      <div className="lg:ml-64 pt-16">
        <div className="p-6">
          {/* Dashboard Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground">Operation Dashboard</h1>
                <p className="text-muted-foreground mt-1">
                  Surgical procedures and emergency case management
                </p>
              </div>
              
              <div className="flex items-center space-x-4">
                <Button
                  variant="destructive"
                  size="lg"
                  iconName="AlertTriangle"
                  iconPosition="left"
                  iconSize={20}
                  className="animate-heartbeat"
                >
                  Emergency Alert
                </Button>
                
                <Button
                  variant="outline"
                  size="lg"
                  iconName="Plus"
                  iconPosition="left"
                  iconSize={20}
                >
                  Add Case
                </Button>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6">
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Cases</p>
                    <p className="text-2xl font-bold text-foreground">{stats.total}</p>
                  </div>
                  <Icon name="Calendar" size={24} className="text-primary" />
                </div>
              </div>
              
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Immediate</p>
                    <p className="text-2xl font-bold text-error">{stats.immediate}</p>
                  </div>
                  <Icon name="AlertTriangle" size={24} className="text-error animate-heartbeat" />
                </div>
              </div>
              
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">In Progress</p>
                    <p className="text-2xl font-bold text-warning">{stats.inProgress}</p>
                  </div>
                  <Icon name="Clock" size={24} className="text-warning" />
                </div>
              </div>
              
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Completed</p>
                    <p className="text-2xl font-bold text-success">{stats.completed}</p>
                  </div>
                  <Icon name="CheckCircle" size={24} className="text-success" />
                </div>
              </div>
            </div>
          </div>

          {/* Filters */}
          <QueueFilters 
            filters={filters}
            onFilterChange={handleFilterChange}
            activeCount={filteredQueue.length}
          />

          {/* Surgery Queue */}
          <div className="bg-card border border-border rounded-lg">
            <div className="p-6 border-b border-border">
              <h2 className="text-xl font-semibold text-foreground">Surgery Queue</h2>
              <p className="text-sm text-muted-foreground mt-1">
                Priority ordered queue with emergency-level color coding
              </p>
            </div>
            
            <div className="p-6">
              {filteredQueue.length === 0 ? (
                <div className="text-center py-12">
                  <Icon name="Calendar" size={48} className="text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">No cases in queue</h3>
                  <p className="text-muted-foreground">
                    {filters.urgency !== 'all' || filters.procedureType || filters.surgeon ?'No cases match the current filters' :'All surgical cases have been completed'
                    }
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredQueue.map((patient, index) => (
                    <div
                      key={patient.id}
                      onDragOver={handleDragOver}
                      onDrop={(e) => handleDrop(e, index)}
                      className="relative"
                    >
                      <SurgeryQueueItem
                        patient={patient}
                        index={index}
                        onDragStart={handleDragStart}
                        onDragEnd={handleDragEnd}
                        onStatusUpdate={handleStatusUpdate}
                        onViewDetails={handleViewDetails}
                        onComplete={handleComplete}
                        isDragging={draggedItem === patient.id}
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Patient Details Panel */}
      <PatientDetailsPanel
        patient={selectedPatient}
        isOpen={isPanelOpen}
        onClose={() => setIsPanelOpen(false)}
        onUpdateNotes={handleUpdateNotes}
      />

      {/* Completion Confetti */}
      <CompletionConfetti
        isVisible={showConfetti}
        onComplete={() => setShowConfetti(false)}
      />
    </div>
  );
};

export default OperationDashboard;