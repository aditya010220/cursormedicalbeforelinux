import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const PatientRecords = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [patients] = useState([
    {
      id: 'P001',
      name: 'John Doe',
      age: 45,
      gender: 'Male',
      lastVisit: '2024-01-10',
      bloodType: 'O+',
      allergies: ['Penicillin', 'Peanuts'],
      conditions: ['Hypertension', 'Diabetes Type 2'],
      medications: ['Metformin', 'Lisinopril']
    },
    {
      id: 'P002',
      name: 'Jane Smith',
      age: 32,
      gender: 'Female',
      lastVisit: '2024-01-12',
      bloodType: 'A-',
      allergies: ['Sulfa drugs'],
      conditions: ['Asthma'],
      medications: ['Albuterol', 'Fluticasone']
    },
    {
      id: 'P003',
      name: 'Mike Johnson',
      age: 28,
      gender: 'Male',
      lastVisit: '2024-01-08',
      bloodType: 'B+',
      allergies: [],
      conditions: [],
      medications: []
    }
  ]);

  const filteredPatients = patients.filter(patient =>
    patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const medicalHistory = selectedPatient ? [
    {
      date: '2024-01-10',
      type: 'Follow-up',
      diagnosis: 'Hypertension management',
      treatment: 'Adjusted Lisinopril dosage',
      doctor: 'Dr. Smith'
    },
    {
      date: '2023-12-15',
      type: 'Annual Checkup',
      diagnosis: 'Routine examination',
      treatment: 'No changes needed',
      doctor: 'Dr. Johnson'
    },
    {
      date: '2023-11-20',
      type: 'Emergency',
      diagnosis: 'Chest pain',
      treatment: 'EKG, blood tests, discharged',
      doctor: 'Dr. Williams'
    }
  ] : [];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Patient Records</h1>
          <p className="text-muted-foreground">Access and manage patient medical records</p>
        </div>
        <Button
          variant="primary"
          iconName="PlusCircle"
          iconPosition="left"
          onClick={() => console.log('Add new patient')}
        >
          New Patient
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Patient List */}
        <div className="lg:col-span-1">
          <div className="bg-card border border-border rounded-lg p-4">
            <div className="mb-4">
              <Input
                placeholder="Search patients..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                iconName="Search"
                iconPosition="left"
              />
            </div>
            
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {filteredPatients.map((patient) => (
                <div
                  key={patient.id}
                  className={`p-3 rounded-lg cursor-pointer transition-colors ${
                    selectedPatient?.id === patient.id
                      ? 'bg-primary/10 border border-primary/20'
                      : 'bg-muted/30 hover:bg-muted/50'
                  }`}
                  onClick={() => setSelectedPatient(patient)}
                >
                  <div className="flex items-center space-x-3">
                    <div className="bg-primary/10 rounded-full p-2">
                      <Icon name="User" size={20} className="text-primary" />
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-foreground">{patient.name}</div>
                      <div className="text-sm text-muted-foreground">
                        ID: {patient.id} • {patient.age} years
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Patient Details */}
        <div className="lg:col-span-2">
          {selectedPatient ? (
            <div className="space-y-6">
              {/* Patient Info */}
              <div className="bg-card border border-border rounded-lg p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h2 className="text-2xl font-bold text-foreground">{selectedPatient.name}</h2>
                    <p className="text-muted-foreground">Patient ID: {selectedPatient.id}</p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    iconName="Edit"
                    iconPosition="left"
                    onClick={() => console.log('Edit patient', selectedPatient.id)}
                  >
                    Edit
                  </Button>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div className="text-center p-3 bg-muted/30 rounded-lg">
                    <div className="text-sm text-muted-foreground">Age</div>
                    <div className="text-lg font-semibold">{selectedPatient.age}</div>
                  </div>
                  <div className="text-center p-3 bg-muted/30 rounded-lg">
                    <div className="text-sm text-muted-foreground">Gender</div>
                    <div className="text-lg font-semibold">{selectedPatient.gender}</div>
                  </div>
                  <div className="text-center p-3 bg-muted/30 rounded-lg">
                    <div className="text-sm text-muted-foreground">Blood Type</div>
                    <div className="text-lg font-semibold">{selectedPatient.bloodType}</div>
                  </div>
                  <div className="text-center p-3 bg-muted/30 rounded-lg">
                    <div className="text-sm text-muted-foreground">Last Visit</div>
                    <div className="text-lg font-semibold">{selectedPatient.lastVisit}</div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <h3 className="font-semibold mb-2 flex items-center space-x-2">
                      <Icon name="AlertTriangle" size={16} className="text-warning" />
                      <span>Allergies</span>
                    </h3>
                    <div className="space-y-1">
                      {selectedPatient.allergies.length > 0 ? (
                        selectedPatient.allergies.map((allergy, index) => (
                          <div key={index} className="text-sm bg-warning/10 text-warning px-2 py-1 rounded">
                            {allergy}
                          </div>
                        ))
                      ) : (
                        <div className="text-sm text-muted-foreground">No known allergies</div>
                      )}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2 flex items-center space-x-2">
                      <Icon name="Activity" size={16} className="text-accent" />
                      <span>Conditions</span>
                    </h3>
                    <div className="space-y-1">
                      {selectedPatient.conditions.length > 0 ? (
                        selectedPatient.conditions.map((condition, index) => (
                          <div key={index} className="text-sm bg-accent/10 text-accent px-2 py-1 rounded">
                            {condition}
                          </div>
                        ))
                      ) : (
                        <div className="text-sm text-muted-foreground">No conditions</div>
                      )}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2 flex items-center space-x-2">
                      <Icon name="Pill" size={16} className="text-success" />
                      <span>Medications</span>
                    </h3>
                    <div className="space-y-1">
                      {selectedPatient.medications.length > 0 ? (
                        selectedPatient.medications.map((medication, index) => (
                          <div key={index} className="text-sm bg-success/10 text-success px-2 py-1 rounded">
                            {medication}
                          </div>
                        ))
                      ) : (
                        <div className="text-sm text-muted-foreground">No medications</div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Medical History */}
              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4">Medical History</h3>
                <div className="space-y-4">
                  {medicalHistory.map((record, index) => (
                    <div key={index} className="border-l-4 border-primary pl-4 py-2">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <div className="font-semibold text-foreground">{record.type}</div>
                          <div className="text-sm text-muted-foreground">{record.date}</div>
                        </div>
                        <div className="text-sm text-muted-foreground">{record.doctor}</div>
                      </div>
                      <div className="text-sm text-muted-foreground mb-1">
                        <strong>Diagnosis:</strong> {record.diagnosis}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        <strong>Treatment:</strong> {record.treatment}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-card border border-border rounded-lg p-12 text-center">
              <Icon name="User" size={48} className="text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">Select a Patient</h3>
              <p className="text-muted-foreground">Choose a patient from the list to view their medical records</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PatientRecords; 