import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const PatientQueue = ({ onUpdatePatientStatus, onCallPatient }) => {
  const [queueFilter, setQueueFilter] = useState('all');
  const [sortBy, setSortBy] = useState('arrival');
  const [patients, setPatients] = useState([]);

  const filterOptions = [
    { value: 'all', label: 'All Patients' },
    { value: 'waiting', label: 'Waiting' },
    { value: 'in-progress', label: 'In Progress' },
    { value: 'critical', label: 'Critical' },
    { value: 'completed', label: 'Completed' }
  ];

  const sortOptions = [
    { value: 'arrival', label: 'Arrival Time' },
    { value: 'priority', label: 'Priority' },
    { value: 'doctor', label: 'Doctor' },
    { value: 'status', label: 'Status' }
  ];

  // Mock patient queue data
  useEffect(() => {
    const mockPatients = [
      {
        id: 1,
        name: 'John Doe',
        age: 45,
        gender: 'Male',
        doctor: 'Dr. Sarah Smith',
        department: 'Cardiology',
        arrivalTime: '08:30 AM',
        waitTime: '45 min',
        status: 'critical',
        priority: 1,
        symptoms: 'Chest pain, shortness of breath',
        insurance: 'Blue Cross',
        phone: '(555) 123-4567',
        emergencyContact: 'Jane Doe - (555) 987-6543'
      },
      {
        id: 2,
        name: 'Maria Garcia',
        age: 32,
        gender: 'Female',
        doctor: 'Dr. Michael Johnson',
        department: 'Neurology',
        arrivalTime: '09:15 AM',
        waitTime: '30 min',
        status: 'waiting',
        priority: 2,
        symptoms: 'Headache, dizziness',
        insurance: 'Aetna',
        phone: '(555) 234-5678',
        emergencyContact: 'Carlos Garcia - (555) 876-5432'
      },
      {
        id: 3,
        name: 'Robert Wilson',
        age: 67,
        gender: 'Male',
        doctor: 'Dr. Emily Williams',
        department: 'Pediatrics',
        arrivalTime: '09:45 AM',
        waitTime: '15 min',
        status: 'in-progress',
        priority: 3,
        symptoms: 'Regular checkup',
        insurance: 'Medicare',
        phone: '(555) 345-6789',
        emergencyContact: 'Susan Wilson - (555) 765-4321'
      },
      {
        id: 4,
        name: 'Lisa Thompson',
        age: 28,
        gender: 'Female',
        doctor: 'Dr. David Brown',
        department: 'Orthopedics',
        arrivalTime: '10:00 AM',
        waitTime: '5 min',
        status: 'waiting',
        priority: 4,
        symptoms: 'Knee pain after exercise',
        insurance: 'Cigna',
        phone: '(555) 456-7890',
        emergencyContact: 'Mark Thompson - (555) 654-3210'
      },
      {
        id: 5,
        name: 'David Chen',
        age: 55,
        gender: 'Male',
        doctor: 'Dr. Lisa Davis',
        department: 'Dermatology',
        arrivalTime: '10:30 AM',
        waitTime: 'Just arrived',
        status: 'waiting',
        priority: 5,
        symptoms: 'Skin rash, itching',
        insurance: 'United Healthcare',
        phone: '(555) 567-8901',
        emergencyContact: 'Amy Chen - (555) 543-2109'
      }
    ];
    setPatients(mockPatients);
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'critical':
        return 'bg-error text-error-foreground animate-heartbeat';
      case 'in-progress':
        return 'bg-warning text-warning-foreground';
      case 'waiting':
        return 'bg-primary text-primary-foreground';
      case 'completed':
        return 'bg-success text-success-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'critical':
        return 'AlertTriangle';
      case 'in-progress':
        return 'Clock';
      case 'waiting':
        return 'Users';
      case 'completed':
        return 'CheckCircle';
      default:
        return 'User';
    }
  };

  const getPriorityColor = (priority) => {
    if (priority <= 2) return 'text-error';
    if (priority <= 4) return 'text-warning';
    return 'text-success';
  };

  const filteredAndSortedPatients = patients
    .filter(patient => queueFilter === 'all' || patient.status === queueFilter)
    .sort((a, b) => {
      switch (sortBy) {
        case 'priority':
          return a.priority - b.priority;
        case 'doctor':
          return a.doctor.localeCompare(b.doctor);
        case 'status':
          return a.status.localeCompare(b.status);
        default:
          return a.arrivalTime.localeCompare(b.arrivalTime);
      }
    });

  const handleStatusUpdate = (patientId, newStatus) => {
    setPatients(prev => prev.map(patient => 
      patient.id === patientId ? { ...patient, status: newStatus } : patient
    ));
    onUpdatePatientStatus(patientId, newStatus);
  };

  const handleCallPatient = (patient) => {
    onCallPatient(patient);
    // Update status to in-progress when called
    handleStatusUpdate(patient.id, 'in-progress');
  };

  const getWaitingCount = () => patients.filter(p => p.status === 'waiting').length;
  const getCriticalCount = () => patients.filter(p => p.status === 'critical').length;
  const getInProgressCount = () => patients.filter(p => p.status === 'in-progress').length;

  return (
    <div className="bg-card rounded-lg border border-border shadow-clinical h-full flex flex-col">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-foreground">Patient Queue</h2>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              iconName="RefreshCw"
              iconPosition="left"
              iconSize={16}
            >
              Refresh
            </Button>
          </div>
        </div>

        {/* Queue Statistics */}
        <div className="grid grid-cols-4 gap-4 mb-4">
          <div className="text-center p-3 bg-muted rounded-lg">
            <p className="text-2xl font-bold text-foreground">{patients.length}</p>
            <p className="text-sm text-muted-foreground">Total</p>
          </div>
          <div className="text-center p-3 bg-primary/10 rounded-lg">
            <p className="text-2xl font-bold text-primary">{getWaitingCount()}</p>
            <p className="text-sm text-muted-foreground">Waiting</p>
          </div>
          <div className="text-center p-3 bg-error/10 rounded-lg">
            <p className="text-2xl font-bold text-error animate-heartbeat">{getCriticalCount()}</p>
            <p className="text-sm text-muted-foreground">Critical</p>
          </div>
          <div className="text-center p-3 bg-warning/10 rounded-lg">
            <p className="text-2xl font-bold text-warning">{getInProgressCount()}</p>
            <p className="text-sm text-muted-foreground">In Progress</p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex items-center space-x-4">
          <Select
            options={filterOptions}
            value={queueFilter}
            onChange={setQueueFilter}
            placeholder="Filter by status"
          />
          <Select
            options={sortOptions}
            value={sortBy}
            onChange={setSortBy}
            placeholder="Sort by"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="p-6">
          {filteredAndSortedPatients.length === 0 ? (
            <div className="text-center py-8">
              <Icon name="Users" size={48} className="text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No patients in queue</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredAndSortedPatients.map((patient) => (
                <div
                  key={patient.id}
                  className="border border-border rounded-lg p-4 hover:bg-muted transition-colors duration-normal"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center">
                        <span className="text-lg font-medium">
                          {patient.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="font-semibold text-foreground">{patient.name}</h3>
                          <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(patient.status)}`}>
                            {patient.status.replace('-', ' ')}
                          </span>
                          <span className={`text-sm font-medium ${getPriorityColor(patient.priority)}`}>
                            Priority {patient.priority}
                          </span>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground">
                          <div>
                            <p><strong>Age:</strong> {patient.age} ({patient.gender})</p>
                            <p><strong>Doctor:</strong> {patient.doctor}</p>
                            <p><strong>Department:</strong> {patient.department}</p>
                          </div>
                          <div>
                            <p><strong>Arrival:</strong> {patient.arrivalTime}</p>
                            <p><strong>Wait Time:</strong> {patient.waitTime}</p>
                            <p><strong>Insurance:</strong> {patient.insurance}</p>
                          </div>
                        </div>
                        
                        <div className="mt-2">
                          <p className="text-sm"><strong>Symptoms:</strong> {patient.symptoms}</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex flex-col space-y-2">
                      {patient.status === 'waiting' && (
                        <Button
                          size="sm"
                          onClick={() => handleCallPatient(patient)}
                          iconName="Phone"
                          iconPosition="left"
                          iconSize={16}
                        >
                          Call Patient
                        </Button>
                      )}
                      
                      {patient.status === 'critical' && (
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => handleCallPatient(patient)}
                          iconName="AlertTriangle"
                          iconPosition="left"
                          iconSize={16}
                          className="animate-heartbeat"
                        >
                          Urgent Call
                        </Button>
                      )}
                      
                      {patient.status === 'in-progress' && (
                        <Button
                          size="sm"
                          variant="success"
                          onClick={() => handleStatusUpdate(patient.id, 'completed')}
                          iconName="CheckCircle"
                          iconPosition="left"
                          iconSize={16}
                        >
                          Complete
                        </Button>
                      )}
                      
                      <Button
                        size="sm"
                        variant="outline"
                        iconName="MoreVertical"
                        iconSize={16}
                      />
                    </div>
                  </div>
                  
                  {/* Emergency Contact - Show for critical patients */}
                  {patient.status === 'critical' && (
                    <div className="mt-4 p-3 bg-error/10 rounded-lg border border-error/20">
                      <p className="text-sm text-error">
                        <strong>Emergency Contact:</strong> {patient.emergencyContact}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PatientQueue;