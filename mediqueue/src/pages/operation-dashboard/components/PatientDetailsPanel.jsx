import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PatientDetailsPanel = ({ patient, isOpen, onClose, onUpdateNotes }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [expandedSections, setExpandedSections] = useState({});
  const [postOpNotes, setPostOpNotes] = useState('');

  if (!isOpen || !patient) return null;

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: 'User' },
    { id: 'medical', label: 'Medical History', icon: 'FileText' },
    { id: 'medications', label: 'Medications', icon: 'Pill' },
    { id: 'allergies', label: 'Allergies', icon: 'AlertTriangle' },
    { id: 'preop', label: 'Pre-Op', icon: 'ClipboardList' },
    { id: 'notes', label: 'Notes', icon: 'Edit' }
  ];

  const getUrgencyColor = (urgencyLevel) => {
    switch (urgencyLevel) {
      case 'immediate':
        return 'text-error';
      case '1-hour':
        return 'text-warning';
      case '3-hour':
        return 'text-amber-500';
      default:
        return 'text-muted-foreground';
    }
  };

  const renderOverviewTab = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-muted-foreground">Patient ID</label>
          <p className="font-medium text-foreground">{patient?.patientId}</p>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-muted-foreground">Age</label>
          <p className="font-medium text-foreground">{patient?.age} years</p>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-muted-foreground">Gender</label>
          <p className="font-medium text-foreground">{patient?.gender}</p>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-muted-foreground">Blood Type</label>
          <p className="font-medium text-foreground">{patient?.bloodType}</p>
        </div>
      </div>

      <div className="border-t border-border pt-4">
        <h4 className="font-semibold text-foreground mb-3">Surgery Details</h4>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">Procedure</label>
            <p className="font-medium text-foreground">{patient?.procedureType}</p>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">Surgeon</label>
            <p className="font-medium text-foreground">{patient?.surgeon}</p>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">Urgency Level</label>
            <p className={`font-medium ${getUrgencyColor(patient?.urgencyLevel)}`}>
              {patient?.urgencyLevel}
            </p>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">Estimated Duration</label>
            <p className="font-medium text-foreground">{patient?.estimatedDuration}min</p>
          </div>
        </div>
      </div>

      <div className="border-t border-border pt-4">
        <h4 className="font-semibold text-foreground mb-3">Contact Information</h4>
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <Icon name="Phone" size={16} className="text-muted-foreground" />
            <span className="text-foreground">{patient?.phone}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="Mail" size={16} className="text-muted-foreground" />
            <span className="text-foreground">{patient?.email}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="MapPin" size={16} className="text-muted-foreground" />
            <span className="text-foreground">{patient?.address}</span>
          </div>
        </div>
      </div>
    </div>
  );

  const renderMedicalTab = () => (
    <div className="space-y-4">
      <div className="bg-muted rounded-lg p-4">
        <button
          onClick={() => toggleSection('conditions')}
          className="flex items-center justify-between w-full text-left"
        >
          <h4 className="font-semibold text-foreground">Medical Conditions</h4>
          <Icon name={expandedSections.conditions ? "ChevronUp" : "ChevronDown"} size={16} />
        </button>
        {expandedSections.conditions && (
          <div className="mt-3 space-y-2">
            {patient?.medicalHistory?.conditions?.map((condition, index) => (
              <div key={index} className="flex items-center space-x-2">
                <Icon name="Dot" size={12} className="text-muted-foreground" />
                <span className="text-foreground">{condition}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="bg-muted rounded-lg p-4">
        <button
          onClick={() => toggleSection('surgeries')}
          className="flex items-center justify-between w-full text-left"
        >
          <h4 className="font-semibold text-foreground">Previous Surgeries</h4>
          <Icon name={expandedSections.surgeries ? "ChevronUp" : "ChevronDown"} size={16} />
        </button>
        {expandedSections.surgeries && (
          <div className="mt-3 space-y-3">
            {patient?.medicalHistory?.surgeries?.map((surgery, index) => (
              <div key={index} className="border-l-2 border-primary pl-3">
                <p className="font-medium text-foreground">{surgery.procedure}</p>
                <p className="text-sm text-muted-foreground">{surgery.date} - {surgery.hospital}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  const renderMedicationsTab = () => (
    <div className="space-y-4">
      <div className="bg-success/10 border border-success/20 rounded-lg p-4">
        <h4 className="font-semibold text-foreground mb-3">Current Medications</h4>
        <div className="space-y-3">
          {patient?.currentMedications?.map((med, index) => (
            <div key={index} className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">{med.name}</p>
                <p className="text-sm text-muted-foreground">{med.dosage} - {med.frequency}</p>
              </div>
              <span className="text-xs bg-success text-success-foreground px-2 py-1 rounded-full">
                Active
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-warning/10 border border-warning/20 rounded-lg p-4">
        <h4 className="font-semibold text-foreground mb-3">Pre-Op Medications</h4>
        <div className="space-y-3">
          {patient?.preOpMedications?.map((med, index) => (
            <div key={index} className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">{med.name}</p>
                <p className="text-sm text-muted-foreground">{med.timing}</p>
              </div>
              <span className="text-xs bg-warning text-warning-foreground px-2 py-1 rounded-full">
                {med.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderAllergiesTab = () => (
    <div className="space-y-4">
      <div className="bg-error/10 border border-error/20 rounded-lg p-4">
        <h4 className="font-semibold text-foreground mb-3 flex items-center">
          <Icon name="AlertTriangle" size={16} className="text-error mr-2" />
          Drug Allergies
        </h4>
        <div className="space-y-2">
          {patient?.allergies?.drugs?.map((allergy, index) => (
            <div key={index} className="flex items-center justify-between">
              <span className="font-medium text-foreground">{allergy.name}</span>
              <span className="text-sm text-error">{allergy.severity}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-warning/10 border border-warning/20 rounded-lg p-4">
        <h4 className="font-semibold text-foreground mb-3">Environmental Allergies</h4>
        <div className="space-y-2">
          {patient?.allergies?.environmental?.map((allergy, index) => (
            <div key={index} className="flex items-center space-x-2">
              <Icon name="Dot" size={12} className="text-muted-foreground" />
              <span className="text-foreground">{allergy}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderPreOpTab = () => (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-muted-foreground">NPO Status</label>
          <p className="font-medium text-foreground">{patient?.preOpRequirements?.npoStatus}</p>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-muted-foreground">Consent</label>
          <p className="font-medium text-success">{patient?.preOpRequirements?.consent}</p>
        </div>
      </div>

      <div className="bg-muted rounded-lg p-4">
        <h4 className="font-semibold text-foreground mb-3">Pre-Op Checklist</h4>
        <div className="space-y-2">
          {patient?.preOpRequirements?.checklist?.map((item, index) => (
            <div key={index} className="flex items-center space-x-2">
              <Icon 
                name={item.completed ? "CheckCircle" : "Circle"} 
                size={16} 
                className={item.completed ? "text-success" : "text-muted-foreground"}
              />
              <span className={`text-foreground ${item.completed ? 'line-through' : ''}`}>
                {item.item}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderNotesTab = () => (
    <div className="space-y-4">
      <div className="bg-muted rounded-lg p-4">
        <h4 className="font-semibold text-foreground mb-3">Post-Op Notes</h4>
        <textarea
          value={postOpNotes}
          onChange={(e) => setPostOpNotes(e.target.value)}
          placeholder="Enter post-operative notes and recovery instructions..."
          className="w-full h-32 p-3 border border-border rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-primary"
        />
        <div className="flex justify-end mt-3">
          <Button
            variant="default"
            size="sm"
            onClick={() => onUpdateNotes?.(patient?.id, postOpNotes)}
            iconName="Save"
            iconPosition="left"
            iconSize={14}
          >
            Save Notes
          </Button>
        </div>
      </div>

      <div className="bg-muted rounded-lg p-4">
        <h4 className="font-semibold text-foreground mb-3">Previous Notes</h4>
        <div className="space-y-3">
          {patient?.notes?.map((note, index) => (
            <div key={index} className="border-l-2 border-primary pl-3">
              <div className="flex items-center justify-between">
                <span className="font-medium text-foreground">{note.author}</span>
                <span className="text-sm text-muted-foreground">{note.date}</span>
              </div>
              <p className="text-foreground mt-1">{note.content}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="fixed inset-y-0 right-0 w-1/2 bg-card border-l border-border shadow-lg z-drawer animate-fade-in">
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div>
            <h2 className="text-xl font-semibold text-foreground">{patient?.name}</h2>
            <p className="text-sm text-muted-foreground">{patient?.patientId}</p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="focus-ring"
          >
            <Icon name="X" size={20} />
          </Button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-border">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                flex items-center space-x-2 px-4 py-3 text-sm font-medium transition-colors duration-normal
                ${activeTab === tab.id 
                  ? 'text-primary border-b-2 border-primary' :'text-muted-foreground hover:text-foreground'
                }
              `}
            >
              <Icon name={tab.icon} size={16} />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === 'overview' && renderOverviewTab()}
          {activeTab === 'medical' && renderMedicalTab()}
          {activeTab === 'medications' && renderMedicationsTab()}
          {activeTab === 'allergies' && renderAllergiesTab()}
          {activeTab === 'preop' && renderPreOpTab()}
          {activeTab === 'notes' && renderNotesTab()}
        </div>
      </div>
    </div>
  );
};

export default PatientDetailsPanel;