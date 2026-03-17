import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const Prescriptions = () => {
  const [prescriptions] = useState([
    {
      id: 1,
      patientName: 'John Doe',
      patientId: 'P001',
      date: '2024-01-15',
      status: 'active',
      medications: [
        { name: 'Metformin', dosage: '500mg', frequency: 'Twice daily', duration: '30 days' },
        { name: 'Lisinopril', dosage: '10mg', frequency: 'Once daily', duration: '30 days' }
      ],
      notes: 'Take with food. Monitor blood sugar levels.'
    },
    {
      id: 2,
      patientName: 'Jane Smith',
      patientId: 'P002',
      date: '2024-01-14',
      status: 'completed',
      medications: [
        { name: 'Albuterol', dosage: '2 puffs', frequency: 'As needed', duration: '7 days' }
      ],
      notes: 'Use inhaler when experiencing shortness of breath.'
    }
  ]);

  const [showNewForm, setShowNewForm] = useState(false);
  const [newPrescription, setNewPrescription] = useState({
    patientName: '',
    patientId: '',
    medications: [{ name: '', dosage: '', frequency: '', duration: '' }],
    notes: ''
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-success/10 text-success border-success/20';
      case 'completed':
        return 'bg-muted/10 text-muted-foreground border-muted/20';
      case 'expired':
        return 'bg-warning/10 text-warning border-warning/20';
      default:
        return 'bg-muted/10 text-muted-foreground border-muted/20';
    }
  };

  const addMedication = () => {
    setNewPrescription(prev => ({
      ...prev,
      medications: [...prev.medications, { name: '', dosage: '', frequency: '', duration: '' }]
    }));
  };

  const removeMedication = (index) => {
    setNewPrescription(prev => ({
      ...prev,
      medications: prev.medications.filter((_, i) => i !== index)
    }));
  };

  const updateMedication = (index, field, value) => {
    setNewPrescription(prev => ({
      ...prev,
      medications: prev.medications.map((med, i) => 
        i === index ? { ...med, [field]: value } : med
      )
    }));
  };

  const handleSubmit = () => {
    console.log('New prescription:', newPrescription);
    setShowNewForm(false);
    setNewPrescription({
      patientName: '',
      patientId: '',
      medications: [{ name: '', dosage: '', frequency: '', duration: '' }],
      notes: ''
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Prescriptions</h1>
          <p className="text-muted-foreground">Create and manage patient prescriptions</p>
        </div>
        <Button
          variant="primary"
          iconName="PlusCircle"
          iconPosition="left"
          onClick={() => setShowNewForm(true)}
        >
          New Prescription
        </Button>
      </div>

      {/* New Prescription Form */}
      {showNewForm && (
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold">New Prescription</h2>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowNewForm(false)}
            >
              Cancel
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <Input
              label="Patient Name"
              placeholder="Enter patient name"
              value={newPrescription.patientName}
              onChange={(e) => setNewPrescription(prev => ({ ...prev, patientName: e.target.value }))}
            />
            <Input
              label="Patient ID"
              placeholder="Enter patient ID"
              value={newPrescription.patientId}
              onChange={(e) => setNewPrescription(prev => ({ ...prev, patientId: e.target.value }))}
            />
          </div>

          <div className="mb-6">
            <h3 className="font-semibold mb-4">Medications</h3>
            <div className="space-y-4">
              {newPrescription.medications.map((medication, index) => (
                <div key={index} className="border border-border rounded-lg p-4">
                  <div className="flex justify-between items-center mb-4">
                    <h4 className="font-medium">Medication {index + 1}</h4>
                    {newPrescription.medications.length > 1 && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => removeMedication(index)}
                        iconName="Trash2"
                      >
                        Remove
                      </Button>
                    )}
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <Input
                      placeholder="Medication name"
                      value={medication.name}
                      onChange={(e) => updateMedication(index, 'name', e.target.value)}
                    />
                    <Input
                      placeholder="Dosage"
                      value={medication.dosage}
                      onChange={(e) => updateMedication(index, 'dosage', e.target.value)}
                    />
                    <Input
                      placeholder="Frequency"
                      value={medication.frequency}
                      onChange={(e) => updateMedication(index, 'frequency', e.target.value)}
                    />
                    <Input
                      placeholder="Duration"
                      value={medication.duration}
                      onChange={(e) => updateMedication(index, 'duration', e.target.value)}
                    />
                  </div>
                </div>
              ))}
              <Button
                variant="outline"
                onClick={addMedication}
                iconName="Plus"
                iconPosition="left"
              >
                Add Medication
              </Button>
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium mb-2">Notes</label>
            <textarea
              className="w-full p-3 border border-border rounded-lg bg-background text-foreground resize-none"
              rows={3}
              placeholder="Enter prescription notes..."
              value={newPrescription.notes}
              onChange={(e) => setNewPrescription(prev => ({ ...prev, notes: e.target.value }))}
            />
          </div>

          <div className="flex justify-end space-x-2">
            <Button
              variant="outline"
              onClick={() => setShowNewForm(false)}
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              onClick={handleSubmit}
              iconName="Save"
              iconPosition="left"
            >
              Save Prescription
            </Button>
          </div>
        </div>
      )}

      {/* Prescriptions List */}
      <div className="space-y-4">
        {prescriptions.map((prescription) => (
          <div
            key={prescription.id}
            className="bg-card border border-border rounded-lg p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center space-x-4">
                <div className="bg-primary/10 rounded-full p-3">
                  <Icon name="Pill" size={24} className="text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">
                    {prescription.patientName}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    ID: {prescription.patientId} • {prescription.date}
                  </p>
                </div>
              </div>
              <div className={`px-3 py-1 rounded-full border text-sm font-medium ${getStatusColor(prescription.status)}`}>
                <span className="capitalize">{prescription.status}</span>
              </div>
            </div>

            <div className="space-y-3 mb-4">
              {prescription.medications.map((medication, index) => (
                <div key={index} className="bg-muted/30 rounded-lg p-3">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="font-medium text-foreground">{medication.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {medication.dosage} • {medication.frequency} • {medication.duration}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {prescription.notes && (
              <div className="bg-muted/30 rounded-lg p-3 mb-4">
                <p className="text-sm text-muted-foreground">{prescription.notes}</p>
              </div>
            )}

            <div className="flex justify-end space-x-2">
              <Button
                variant="outline"
                size="sm"
                iconName="Eye"
                iconPosition="left"
                onClick={() => console.log('View prescription', prescription.id)}
              >
                View Details
              </Button>
              <Button
                variant="outline"
                size="sm"
                iconName="Printer"
                iconPosition="left"
                onClick={() => console.log('Print prescription', prescription.id)}
              >
                Print
              </Button>
              {prescription.status === 'active' && (
                <Button
                  variant="primary"
                  size="sm"
                  iconName="Edit"
                  iconPosition="left"
                  onClick={() => console.log('Edit prescription', prescription.id)}
                >
                  Edit
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Prescriptions; 