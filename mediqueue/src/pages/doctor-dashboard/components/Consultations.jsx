import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const Consultations = () => {
  const [consultations] = useState([
    {
      id: 1,
      patientName: 'John Doe',
      patientId: 'P001',
      date: '2024-01-15',
      time: '09:00 AM',
      status: 'completed',
      type: 'Follow-up',
      notes: 'Patient showing good progress with medication'
    },
    {
      id: 2,
      patientName: 'Jane Smith',
      patientId: 'P002',
      date: '2024-01-15',
      time: '10:30 AM',
      status: 'in-progress',
      type: 'Initial Consultation',
      notes: 'New patient with chest pain symptoms'
    },
    {
      id: 3,
      patientName: 'Mike Johnson',
      patientId: 'P003',
      date: '2024-01-15',
      time: '02:00 PM',
      status: 'scheduled',
      type: 'Routine Check',
      notes: 'Annual health checkup'
    }
  ]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-success/10 text-success border-success/20';
      case 'in-progress':
        return 'bg-warning/10 text-warning border-warning/20';
      case 'scheduled':
        return 'bg-primary/10 text-primary border-primary/20';
      default:
        return 'bg-muted/10 text-muted-foreground border-muted/20';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return 'CheckCircle';
      case 'in-progress':
        return 'Clock';
      case 'scheduled':
        return 'Calendar';
      default:
        return 'Circle';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Consultations</h1>
          <p className="text-muted-foreground">Manage your patient consultations</p>
        </div>
        <Button
          variant="primary"
          iconName="PlusCircle"
          iconPosition="left"
          onClick={() => console.log('Start new consultation')}
        >
          New Consultation
        </Button>
      </div>

      <div className="grid gap-4">
        {consultations.map((consultation) => (
          <div
            key={consultation.id}
            className="bg-card border border-border rounded-lg p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center space-x-4">
                <div className="bg-primary/10 rounded-full p-3">
                  <Icon name="Stethoscope" size={24} className="text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">
                    {consultation.patientName}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    ID: {consultation.patientId} • {consultation.type}
                  </p>
                </div>
              </div>
              <div className={`px-3 py-1 rounded-full border text-sm font-medium ${getStatusColor(consultation.status)}`}>
                <div className="flex items-center space-x-1">
                  <Icon name={getStatusIcon(consultation.status)} size={16} />
                  <span className="capitalize">{consultation.status.replace('-', ' ')}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div className="flex items-center space-x-2">
                <Icon name="Calendar" size={16} className="text-muted-foreground" />
                <span className="text-sm text-muted-foreground">{consultation.date}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Clock" size={16} className="text-muted-foreground" />
                <span className="text-sm text-muted-foreground">{consultation.time}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="FileText" size={16} className="text-muted-foreground" />
                <span className="text-sm text-muted-foreground">{consultation.type}</span>
              </div>
            </div>

            {consultation.notes && (
              <div className="bg-muted/30 rounded-lg p-3 mb-4">
                <p className="text-sm text-muted-foreground">{consultation.notes}</p>
              </div>
            )}

            <div className="flex justify-end space-x-2">
              <Button
                variant="outline"
                size="sm"
                iconName="Eye"
                iconPosition="left"
                onClick={() => console.log('View consultation', consultation.id)}
              >
                View Details
              </Button>
              {consultation.status === 'scheduled' && (
                <Button
                  variant="primary"
                  size="sm"
                  iconName="Play"
                  iconPosition="left"
                  onClick={() => console.log('Start consultation', consultation.id)}
                >
                  Start
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Consultations; 