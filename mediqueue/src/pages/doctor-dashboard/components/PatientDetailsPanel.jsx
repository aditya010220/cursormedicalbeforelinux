// import React, { useState } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import Icon from '../../../components/AppIcon';
// import Button from '../../../components/ui/Button';
// import Input from '../../../components/ui/Input';
// import { Checkbox } from '../../../components/ui/Checkbox';
// import Select from '../../../components/ui/Select';

// const PatientDetailsPanel = ({ patient, onUpdatePatient, onSaveDiagnosis }) => {
//   const [activeTab, setActiveTab] = useState('history');
//   const [diagnosis, setDiagnosis] = useState({
//     symptoms: [],
//     treatment: '',
//     prescription: '',
//     notes: '',
//     isCritical: patient?.priority === 'critical' || false
//   });
//   const [showCriticalModal, setShowCriticalModal] = useState(false);

//   const tabs = [
//     { id: 'history', label: 'Medical History', icon: 'FileText' },
//     { id: 'symptoms', label: 'Current Symptoms', icon: 'Activity' },
//     { id: 'reports', label: 'Reports', icon: 'Image' },
//     { id: 'diagnosis', label: 'Diagnosis', icon: 'Stethoscope' }
//   ];

//   const commonSymptoms = [
//     'Fever', 'Headache', 'Cough', 'Shortness of breath', 'Chest pain',
//     'Nausea', 'Vomiting', 'Dizziness', 'Fatigue', 'Joint pain',
//     'Abdominal pain', 'Back pain', 'Sore throat', 'Runny nose'
//   ];

//   const treatmentOptions = [
//     { value: 'medication', label: 'Medication Only' },
//     { value: 'rest', label: 'Rest and Observation' },
//     { value: 'therapy', label: 'Physical Therapy' },
//     { value: 'surgery', label: 'Surgical Intervention' },
//     { value: 'specialist', label: 'Specialist Referral' },
//     { value: 'emergency', label: 'Emergency Treatment' }
//   ];

//   const handleSymptomChange = (symptom, checked) => {
//     setDiagnosis(prev => ({
//       ...prev,
//       symptoms: checked 
//         ? [...prev.symptoms, symptom]
//         : prev.symptoms.filter(s => s !== symptom)
//     }));
//   };

//   const handleCriticalToggle = () => {
//     if (!diagnosis.isCritical) {
//       setShowCriticalModal(true);
//     } else {
//       setDiagnosis(prev => ({ ...prev, isCritical: false }));
//     }
//   };

//   const confirmCriticalStatus = () => {
//     setDiagnosis(prev => ({ ...prev, isCritical: true }));
//     setShowCriticalModal(false);
//     onUpdatePatient(patient.id, { priority: 'critical' });
//   };

//   const handleSaveDiagnosis = () => {
//     onSaveDiagnosis(patient.id, diagnosis);
//   };

//   if (!patient) {
//     return (
//       <div className="h-full flex items-center justify-center bg-muted/20 rounded-lg">
//         <div className="text-center">
//           <Icon name="User" size={48} className="text-muted-foreground mx-auto mb-4" />
//           <p className="text-muted-foreground">Select a patient to view details</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="h-full bg-card rounded-lg border border-border shadow-clinical">
//       {/* Patient Header */}
//       <div className="p-6 border-b border-border">
//         <div className="flex items-center justify-between">
//           <div className="flex items-center space-x-4">
//             <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center">
//               <span className="font-semibold">
//                 {patient.name.split(' ').map(n => n[0]).join('')}
//               </span>
//             </div>
//             <div>
//               <h2 className="text-xl font-semibold text-foreground">{patient.name}</h2>
//               <div className="flex items-center space-x-4 text-sm text-muted-foreground">
//                 <span>Age: {patient.age}</span>
//                 <span>ID: {patient.id}</span>
//                 <span className={`px-2 py-1 rounded-full text-xs ${
//                   patient.priority === 'critical' ? 'bg-error text-error-foreground animate-heartbeat' :
//                   patient.priority === 'high' ? 'bg-warning text-warning-foreground' :
//                   'bg-primary text-primary-foreground'
//                 }`}>
//                   {patient.priority.toUpperCase()}
//                 </span>
//               </div>
//             </div>
//           </div>
//           <div className="text-right">
//             <p className="text-sm text-muted-foreground">Wait Time</p>
//             <p className="text-lg font-semibold text-foreground">
//               {Math.floor(patient.waitTime / 60)}h {patient.waitTime % 60}m
//             </p>
//           </div>
//         </div>
//       </div>

//       {/* Tabs */}
//       <div className="border-b border-border">
//         <nav className="flex space-x-8 px-6">
//           {tabs.map((tab) => (
//             <button
//               key={tab.id}
//               onClick={() => setActiveTab(tab.id)}
//               className={`
//                 flex items-center space-x-2 py-4 px-2 border-b-2 font-medium text-sm transition-colors duration-normal
//                 ${activeTab === tab.id
//                   ? 'border-primary text-primary' :'border-transparent text-muted-foreground hover:text-foreground hover:border-muted'
//                 }
//               `}
//             >
//               <Icon name={tab.icon} size={16} />
//               <span>{tab.label}</span>
//             </button>
//           ))}
//         </nav>
//       </div>

//       {/* Tab Content */}
//       <div className="flex-1 p-6 overflow-y-auto">
//         <AnimatePresence mode="wait">
//           {activeTab === 'history' && (
//             <motion.div
//               key="history"
//               initial={{ opacity: 0, x: 20 }}
//               animate={{ opacity: 1, x: 0 }}
//               exit={{ opacity: 0, x: -20 }}
//               className="space-y-4"
//             >
//               <div className="grid grid-cols-2 gap-4">
//                 <div className="space-y-2">
//                   <h3 className="font-semibold text-foreground">Basic Information</h3>
//                   <div className="space-y-1 text-sm">
//                     <p><span className="font-medium">Blood Type:</span> {patient.bloodType}</p>
//                     <p><span className="font-medium">Allergies:</span> {patient.allergies}</p>
//                     <p><span className="font-medium">Emergency Contact:</span> {patient.emergencyContact}</p>
//                   </div>
//                 </div>
//                 <div className="space-y-2">
//                   <h3 className="font-semibold text-foreground">Vital Signs</h3>
//                   <div className="space-y-1 text-sm">
//                     <p><span className="font-medium">Blood Pressure:</span> {patient.vitals?.bloodPressure}</p>
//                     <p><span className="font-medium">Heart Rate:</span> {patient.vitals?.heartRate}</p>
//                     <p><span className="font-medium">Temperature:</span> {patient.vitals?.temperature}</p>
//                   </div>
//                 </div>
//               </div>
              
//               <div className="space-y-2">
//                 <h3 className="font-semibold text-foreground">Medical History</h3>
//                 <div className="bg-muted/20 p-4 rounded-lg">
//                   <p className="text-sm text-muted-foreground">{patient.medicalHistory}</p>
//                 </div>
//               </div>
//             </motion.div>
//           )}

//           {activeTab === 'symptoms' && (
//             <motion.div
//               key="symptoms"
//               initial={{ opacity: 0, x: 20 }}
//               animate={{ opacity: 1, x: 0 }}
//               exit={{ opacity: 0, x: -20 }}
//               className="space-y-4"
//             >
//               <div className="space-y-2">
//                 <h3 className="font-semibold text-foreground">Current Symptoms</h3>
//                 <div className="bg-muted/20 p-4 rounded-lg">
//                   <p className="text-sm text-muted-foreground mb-2">Chief Complaint:</p>
//                   <p className="text-foreground">{patient.condition}</p>
//                 </div>
//               </div>
              
//               <div className="space-y-2">
//                 <h3 className="font-semibold text-foreground">Symptom Assessment</h3>
//                 <div className="grid grid-cols-2 gap-2">
//                   {commonSymptoms.map((symptom) => (
//                     <Checkbox
//                       key={symptom}
//                       label={symptom}
//                       checked={diagnosis.symptoms.includes(symptom)}
//                       onChange={(e) => handleSymptomChange(symptom, e.target.checked)}
//                     />
//                   ))}
//                 </div>
//               </div>
//             </motion.div>
//           )}

//           {activeTab === 'reports' && (
//             <motion.div
//               key="reports"
//               initial={{ opacity: 0, x: 20 }}
//               animate={{ opacity: 1, x: 0 }}
//               exit={{ opacity: 0, x: -20 }}
//               className="space-y-4"
//             >
//               <div className="flex items-center justify-between">
//                 <h3 className="font-semibold text-foreground">Medical Reports</h3>
//                 <Button variant="outline" size="sm" iconName="Upload" iconPosition="left">
//                   Upload Report
//                 </Button>
//               </div>
              
//               <div className="grid grid-cols-2 gap-4">
//                 {patient.reports?.map((report, index) => (
//                   <div key={index} className="border border-border rounded-lg p-4 hover:bg-muted/20 transition-colors duration-normal cursor-pointer">
//                     <div className="flex items-center space-x-3">
//                       <Icon name={report.type === 'pdf' ? 'FileText' : 'Image'} size={24} className="text-primary" />
//                       <div>
//                         <p className="font-medium text-foreground">{report.name}</p>
//                         <p className="text-xs text-muted-foreground">{report.date}</p>
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </motion.div>
//           )}

//           {activeTab === 'diagnosis' && (
//             <motion.div
//               key="diagnosis"
//               initial={{ opacity: 0, x: 20 }}
//               animate={{ opacity: 1, x: 0 }}
//               exit={{ opacity: 0, x: -20 }}
//               className="space-y-6"
//             >
//               <div className="space-y-4">
//                 <Select
//                   label="Treatment Recommendation"
//                   options={treatmentOptions}
//                   value={diagnosis.treatment}
//                   onChange={(value) => setDiagnosis(prev => ({ ...prev, treatment: value }))}
//                   placeholder="Select treatment approach"
//                 />

//                 <Input
//                   label="Prescription"
//                   type="text"
//                   placeholder="Enter prescription details"
//                   value={diagnosis.prescription}
//                   onChange={(e) => setDiagnosis(prev => ({ ...prev, prescription: e.target.value }))}
//                 />

//                 <div className="space-y-2">
//                   <label className="text-sm font-medium text-foreground">Clinical Notes</label>
//                   <textarea
//                     className="w-full p-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
//                     rows={4}
//                     placeholder="Enter clinical observations and notes..."
//                     value={diagnosis.notes}
//                     onChange={(e) => setDiagnosis(prev => ({ ...prev, notes: e.target.value }))}
//                   />
//                 </div>

//                 <div className="flex items-center justify-between p-4 bg-muted/20 rounded-lg">
//                   <div className="flex items-center space-x-3">
//                     <Icon name="AlertTriangle" size={20} className="text-error" />
//                     <div>
//                       <p className="font-medium text-foreground">Critical Status</p>
//                       <p className="text-sm text-muted-foreground">Mark patient as requiring immediate attention</p>
//                     </div>
//                   </div>
//                   <Checkbox
//                     checked={diagnosis.isCritical}
//                     onChange={handleCriticalToggle}
//                   />
//                 </div>

//                 <div className="flex space-x-3">
//                   <Button
//                     variant="default"
//                     onClick={handleSaveDiagnosis}
//                     iconName="Save"
//                     iconPosition="left"
//                     className="flex-1"
//                   >
//                     Save Diagnosis
//                   </Button>
//                   <Button
//                     variant="outline"
//                     iconName="Printer"
//                     iconPosition="left"
//                   >
//                     Print
//                   </Button>
//                 </div>
//               </div>
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </div>

//       {/* Critical Status Confirmation Modal */}
//       <AnimatePresence>
//         {showCriticalModal && (
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             className="fixed inset-0 bg-black/50 flex items-center justify-center z-modal"
//           >
//             <motion.div
//               initial={{ scale: 0.95, opacity: 0 }}
//               animate={{ scale: 1, opacity: 1 }}
//               exit={{ scale: 0.95, opacity: 0 }}
//               className="bg-card p-6 rounded-lg shadow-lg max-w-md w-full mx-4"
//             >
//               <div className="flex items-center space-x-3 mb-4">
//                 <Icon name="AlertTriangle" size={24} className="text-error animate-heartbeat" />
//                 <h3 className="text-lg font-semibold text-foreground">Mark as Critical</h3>
//               </div>
//               <p className="text-muted-foreground mb-6">
//                 Are you sure you want to mark this patient as critical? This will prioritize them in all queues and trigger emergency alerts.
//               </p>
//               <div className="flex space-x-3">
//                 <Button
//                   variant="destructive"
//                   onClick={confirmCriticalStatus}
//                   className="flex-1"
//                 >
//                   Confirm Critical
//                 </Button>
//                 <Button
//                   variant="outline"
//                   onClick={() => setShowCriticalModal(false)}
//                   className="flex-1"
//                 >
//                   Cancel
//                 </Button>
//               </div>
//             </motion.div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// };

// export default PatientDetailsPanel;

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';
import Select from '../../../components/ui/Select';

const PatientDetailsPanel = ({ patient, onUpdatePatient, onSaveDiagnosis }) => {
  const [activeTab, setActiveTab] = useState('history');
  const [diagnosis, setDiagnosis] = useState({
    symptoms: [],
    treatment: '',
    prescription: '',
    notes: '',
    isCritical: patient?.priority === 'critical' || false
  });
  const [showCriticalModal, setShowCriticalModal] = useState(false);

  const tabs = [
    { id: 'history', label: 'Medical History', icon: 'FileText' },
    { id: 'symptoms', label: 'Current Symptoms', icon: 'Activity' },
    { id: 'reports', label: 'Reports', icon: 'Image' },
    { id: 'diagnosis', label: 'Diagnosis', icon: 'Stethoscope' }
  ];

  const commonSymptoms = [
    'Fever', 'Headache', 'Cough', 'Shortness of breath', 'Chest pain',
    'Nausea', 'Vomiting', 'Dizziness', 'Fatigue', 'Joint pain',
    'Abdominal pain', 'Back pain', 'Sore throat', 'Runny nose'
  ];

  const treatmentOptions = [
    { value: 'medication', label: 'Medication Only' },
    { value: 'rest', label: 'Rest and Observation' },
    { value: 'therapy', label: 'Physical Therapy' },
    { value: 'surgery', label: 'Surgical Intervention' },
    { value: 'specialist', label: 'Specialist Referral' },
    { value: 'emergency', label: 'Emergency Treatment' }
  ];

  const handleSymptomChange = (symptom, checked) => {
    setDiagnosis(prev => ({
      ...prev,
      symptoms: checked 
        ? [...prev.symptoms, symptom]
        : prev.symptoms.filter(s => s !== symptom)
    }));
  };

  const handleCriticalToggle = () => {
    if (!diagnosis.isCritical) {
      setShowCriticalModal(true);
    } else {
      setDiagnosis(prev => ({ ...prev, isCritical: false }));
    }
  };

  const confirmCriticalStatus = () => {
    setDiagnosis(prev => ({ ...prev, isCritical: true }));
    setShowCriticalModal(false);
    onUpdatePatient(patient.id, { priority: 'critical' });
  };

  const handleSaveDiagnosis = () => {
    onSaveDiagnosis(patient.id, diagnosis);
  };

  if (!patient) {
    return (
      <div className="h-full flex items-center justify-center bg-muted/20 rounded-lg">
        <div className="text-center">
          <Icon name="User" size={48} className="text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">Select a patient to view details</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full bg-card rounded-lg border border-border shadow-clinical">
      {/* Patient Header */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center">
              <span className="font-semibold">
                {patient.name.split(' ').map(n => n[0]).join('')}
              </span>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-foreground">{patient.name}</h2>
              <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                <span>Age: {patient.age}</span>
                <span>ID: {patient.id}</span>
                <span className={`px-2 py-1 rounded-full text-xs ${
                  patient.priority === 'critical' ? 'bg-error text-error-foreground animate-heartbeat' :
                  patient.priority === 'high' ? 'bg-warning text-warning-foreground' :
                  'bg-primary text-primary-foreground'
                }`}>
                  {patient.priority.toUpperCase()}
                </span>
              </div>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm text-muted-foreground">Wait Time</p>
            <p className="text-lg font-semibold text-foreground">
              {Math.floor(patient.waitTime / 60)}h {patient.waitTime % 60}m
            </p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-border">
        <nav className="flex space-x-8 px-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                flex items-center space-x-2 py-4 px-2 border-b-2 font-medium text-sm transition-colors duration-normal
                ${activeTab === tab.id
                  ? 'border-primary text-primary' :'border-transparent text-muted-foreground hover:text-foreground hover:border-muted'
                }
              `}
            >
              <Icon name={tab.icon} size={16} />
              <span>{tab.label}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="flex-1 p-6 overflow-y-auto">
        <AnimatePresence mode="wait">
          {activeTab === 'history' && (
            <motion.div
              key="history"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <h3 className="font-semibold text-foreground">Basic Information</h3>
                  <div className="space-y-1 text-sm">
                    <p><span className="font-medium">Blood Type:</span> {patient.bloodType}</p>
                    <p><span className="font-medium">Allergies:</span> {patient.allergies}</p>
                    <p><span className="font-medium">Emergency Contact:</span> {patient.emergencyContact}</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <h3 className="font-semibold text-foreground">Vital Signs</h3>
                  <div className="space-y-1 text-sm">
                    <p><span className="font-medium">Blood Pressure:</span> {patient.vitals?.bloodPressure}</p>
                    <p><span className="font-medium">Heart Rate:</span> {patient.vitals?.heartRate}</p>
                    <p><span className="font-medium">Temperature:</span> {patient.vitals?.temperature}</p>
                  </div>
                </div>
              </div>
              
              <div className="space-y-2">
                <h3 className="font-semibold text-foreground">Medical History</h3>
                <div className="bg-muted/20 p-4 rounded-lg">
                  <p className="text-sm text-muted-foreground">{patient.medicalHistory}</p>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'symptoms' && (
            <motion.div
              key="symptoms"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              <div className="space-y-2">
                <h3 className="font-semibold text-foreground">Current Symptoms</h3>
                <div className="bg-muted/20 p-4 rounded-lg">
                  <p className="text-sm text-muted-foreground mb-2">Chief Complaint:</p>
                  <p className="text-foreground">{patient.condition}</p>
                </div>
              </div>
              
              <div className="space-y-2">
                <h3 className="font-semibold text-foreground">Symptom Assessment</h3>
                <div className="grid grid-cols-2 gap-2">
                  {commonSymptoms.map((symptom) => (
                    <Checkbox
                      key={symptom}
                      label={symptom}
                      checked={diagnosis.symptoms.includes(symptom)}
                      onChange={(e) => handleSymptomChange(symptom, e.target.checked)}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'reports' && (
            <motion.div
              key="reports"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-foreground">Medical Reports</h3>
                <Button variant="outline" size="sm" iconName="Upload" iconPosition="left">
                  Upload Report
                </Button>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                {patient.reports?.map((report, index) => (
                  <div key={index} className="border border-border rounded-lg p-4 hover:bg-muted/20 transition-colors duration-normal cursor-pointer">
                    <div className="flex items-center space-x-3">
                      <Icon name={report.type === 'pdf' ? 'FileText' : 'Image'} size={24} className="text-primary" />
                      <div>
                        <p className="font-medium text-foreground">{report.name}</p>
                        <p className="text-xs text-muted-foreground">{report.date}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'diagnosis' && (
            <motion.div
              key="diagnosis"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="space-y-4">
                <Select
                  label="Treatment Recommendation"
                  options={treatmentOptions}
                  value={diagnosis.treatment}
                  onChange={(value) => setDiagnosis(prev => ({ ...prev, treatment: value }))}
                  placeholder="Select treatment approach"
                />

                <Input
                  label="Prescription"
                  type="text"
                  placeholder="Enter prescription details"
                  value={diagnosis.prescription}
                  onChange={(e) => setDiagnosis(prev => ({ ...prev, prescription: e.target.value }))}
                />

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Clinical Notes</label>
                  <textarea
                    className="w-full p-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                    rows={4}
                    placeholder="Enter clinical observations and notes..."
                    value={diagnosis.notes}
                    onChange={(e) => setDiagnosis(prev => ({ ...prev, notes: e.target.value }))}
                  />
                </div>

                <div className="flex items-center justify-between p-4 bg-muted/20 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Icon name="AlertTriangle" size={20} className="text-error" />
                    <div>
                      <p className="font-medium text-foreground">Critical Status</p>
                      <p className="text-sm text-muted-foreground">Mark patient as requiring immediate attention</p>
                    </div>
                  </div>
                  <Checkbox
                    checked={diagnosis.isCritical}
                    onChange={handleCriticalToggle}
                  />
                </div>

                <div className="flex space-x-3">
                  <Button
                    variant="default"
                    onClick={handleSaveDiagnosis}
                    iconName="Save"
                    iconPosition="left"
                    className="flex-1"
                  >
                    Save Diagnosis
                  </Button>
                  <Button
                    variant="outline"
                    iconName="Printer"
                    iconPosition="left"
                  >
                    Print
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Critical Status Confirmation Modal */}
      <AnimatePresence>
        {showCriticalModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-modal"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-card p-6 rounded-lg shadow-lg max-w-md w-full mx-4"
            >
              <div className="flex items-center space-x-3 mb-4">
                <Icon name="AlertTriangle" size={24} className="text-error animate-heartbeat" />
                <h3 className="text-lg font-semibold text-foreground">Mark as Critical</h3>
              </div>
              <p className="text-muted-foreground mb-6">
                Are you sure you want to mark this patient as critical? This will prioritize them in all queues and trigger emergency alerts.
              </p>
              <div className="flex space-x-3">
                <Button
                  variant="destructive"
                  onClick={confirmCriticalStatus}
                  className="flex-1"
                >
                  Confirm Critical
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setShowCriticalModal(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PatientDetailsPanel;