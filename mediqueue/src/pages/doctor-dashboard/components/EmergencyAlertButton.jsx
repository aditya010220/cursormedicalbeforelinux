// import React, { useState } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import Icon from '../../../components/AppIcon';
// import Button from '../../../components/ui/Button';
// import Select from '../../../components/ui/Select';

// const EmergencyAlertButton = ({ onEmergencyAlert }) => {
//   const [showModal, setShowModal] = useState(false);
//   const [alertType, setAlertType] = useState('');
//   const [alertMessage, setAlertMessage] = useState('');

//   const alertTypes = [
//     { value: 'cardiac', label: 'Cardiac Emergency' },
//     { value: 'respiratory', label: 'Respiratory Distress' },
//     { value: 'trauma', label: 'Trauma Case' },
//     { value: 'stroke', label: 'Stroke Alert' },
//     { value: 'pediatric', label: 'Pediatric Emergency' },
//     { value: 'psychiatric', label: 'Psychiatric Emergency' },
//     { value: 'other', label: 'Other Emergency' }
//   ];

//   const handleEmergencyClick = () => {
//     setShowModal(true);
//   };

//   const handleSendAlert = () => {
//     if (alertType && alertMessage) {
//       onEmergencyAlert({
//         type: alertType,
//         message: alertMessage,
//         timestamp: new Date(),
//         doctor: 'Dr. Sarah Johnson'
//       });
//       setShowModal(false);
//       setAlertType('');
//       setAlertMessage('');
//     }
//   };

//   return (
//     <>
//       <motion.div
//         whileHover={{ scale: 1.05 }}
//         whileTap={{ scale: 0.95 }}
//       >
//         <Button
//           variant="destructive"
//           size="lg"
//           onClick={handleEmergencyClick}
//           iconName="AlertTriangle"
//           iconPosition="left"
//           iconSize={20}
//           className="animate-heartbeat shadow-lg"
//         >
//           Emergency Alert
//         </Button>
//       </motion.div>

//       <AnimatePresence>
//         {showModal && (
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
//               <div className="flex items-center space-x-3 mb-6">
//                 <Icon name="AlertTriangle" size={24} className="text-error animate-heartbeat" />
//                 <h3 className="text-lg font-semibold text-foreground">Emergency Alert</h3>
//               </div>

//               <div className="space-y-4">
//                 <Select
//                   label="Emergency Type"
//                   options={alertTypes}
//                   value={alertType}
//                   onChange={setAlertType}
//                   placeholder="Select emergency type"
//                   required
//                 />

//                 <div className="space-y-2">
//                   <label className="text-sm font-medium text-foreground">Alert Message</label>
//                   <textarea
//                     className="w-full p-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
//                     rows={3}
//                     placeholder="Describe the emergency situation..."
//                     value={alertMessage}
//                     onChange={(e) => setAlertMessage(e.target.value)}
//                     required
//                   />
//                 </div>

//                 <div className="bg-error/10 border border-error/20 rounded-lg p-3">
//                   <div className="flex items-start space-x-2">
//                     <Icon name="Info" size={16} className="text-error mt-0.5" />
//                     <div className="text-sm">
//                       <p className="font-medium text-error">Emergency Protocol</p>
//                       <p className="text-error/80">This alert will notify all available staff and emergency response teams immediately.</p>
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               <div className="flex space-x-3 mt-6">
//                 <Button
//                   variant="destructive"
//                   onClick={handleSendAlert}
//                   disabled={!alertType || !alertMessage}
//                   iconName="Send"
//                   iconPosition="left"
//                   className="flex-1 animate-heartbeat"
//                 >
//                   Send Emergency Alert
//                 </Button>
//                 <Button
//                   variant="outline"
//                   onClick={() => setShowModal(false)}
//                   className="flex-1"
//                 >
//                   Cancel
//                 </Button>
//               </div>
//             </motion.div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </>
//   );
// };

// export default EmergencyAlertButton;
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const EmergencyAlertButton = ({ onEmergencyAlert }) => {
  const [showModal, setShowModal] = useState(false);
  const [alertType, setAlertType] = useState('');
  const [alertMessage, setAlertMessage] = useState('');

  const alertTypes = [
    { value: 'cardiac', label: 'Cardiac Emergency' },
    { value: 'respiratory', label: 'Respiratory Distress' },
    { value: 'trauma', label: 'Trauma Case' },
    { value: 'stroke', label: 'Stroke Alert' },
    { value: 'pediatric', label: 'Pediatric Emergency' },
    { value: 'psychiatric', label: 'Psychiatric Emergency' },
    { value: 'other', label: 'Other Emergency' }
  ];

  const handleEmergencyClick = () => {
    setShowModal(true);
  };

  const handleSendAlert = () => {
    if (alertType && alertMessage) {
      onEmergencyAlert({
        type: alertType,
        message: alertMessage,
        timestamp: new Date(),
        doctor: 'Dr. Sarah Johnson'
      });
      setShowModal(false);
      setAlertType('');
      setAlertMessage('');
    }
  };

  return (
    <>
      <motion.div
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <Button
          variant="destructive"
          size="lg"
          onClick={handleEmergencyClick}
          iconName="AlertTriangle"
          iconPosition="left"
          iconSize={20}
          className="animate-heartbeat shadow-lg"
        >
          Emergency Alert
        </Button>
      </motion.div>

      <AnimatePresence>
        {showModal && (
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
              <div className="flex items-center space-x-3 mb-6">
                <Icon name="AlertTriangle" size={24} className="text-error animate-heartbeat" />
                <h3 className="text-lg font-semibold text-foreground">Emergency Alert</h3>
              </div>

              <div className="space-y-4">
                <Select
                  label="Emergency Type"
                  options={alertTypes}
                  value={alertType}
                  onChange={setAlertType}
                  placeholder="Select emergency type"
                  required
                />

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Alert Message</label>
                  <textarea
                    className="w-full p-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                    rows={3}
                    placeholder="Describe the emergency situation..."
                    value={alertMessage}
                    onChange={(e) => setAlertMessage(e.target.value)}
                    required
                  />
                </div>

                <div className="bg-error/10 border border-error/20 rounded-lg p-3">
                  <div className="flex items-start space-x-2">
                    <Icon name="Info" size={16} className="text-error mt-0.5" />
                    <div className="text-sm">
                      <p className="font-medium text-error">Emergency Protocol</p>
                      <p className="text-error/80">This alert will notify all available staff and emergency response teams immediately.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex space-x-3 mt-6">
                <Button
                  variant="destructive"
                  onClick={handleSendAlert}
                  disabled={!alertType || !alertMessage}
                  iconName="Send"
                  iconPosition="left"
                  className="flex-1 animate-heartbeat"
                >
                  Send Emergency Alert
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setShowModal(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default EmergencyAlertButton;