// import React from 'react';
// import { motion } from 'framer-motion';
// import Icon from '../../../components/AppIcon';
// import Button from '../../../components/ui/Button';

// const PatientQueueCard = ({ 
//   patient, 
//   onSelectPatient, 
//   onMarkCritical, 
//   onCompleteConsultation,
//   isSelected = false 
// }) => {
//   const getPriorityColor = (priority) => {
//     switch (priority) {
//       case 'critical':
//         return 'border-error bg-error/5 text-error';
//       case 'high':
//         return 'border-warning bg-warning/5 text-warning';
//       case 'medium':
//         return 'border-primary bg-primary/5 text-primary';
//       default:
//         return 'border-border bg-card text-foreground';
//     }
//   };

//   const getPriorityIcon = (priority) => {
//     switch (priority) {
//       case 'critical':
//         return 'AlertTriangle';
//       case 'high':
//         return 'Clock';
//       case 'medium':
//         return 'User';
//       default:
//         return 'User';
//     }
//   };

//   const formatWaitTime = (minutes) => {
//     if (minutes < 60) return `${minutes}m`;
//     const hours = Math.floor(minutes / 60);
//     const mins = minutes % 60;
//     return `${hours}h ${mins}m`;
//   };

//   return (
//     <motion.div
//       layout
//       initial={{ opacity: 0, y: 20 }}
//       animate={{ opacity: 1, y: 0 }}
//       exit={{ opacity: 0, y: -20 }}
//       whileHover={{ scale: 1.02 }}
//       className={`
//         p-4 rounded-lg border-2 cursor-pointer transition-all duration-normal
//         ${getPriorityColor(patient.priority)}
//         ${isSelected ? 'ring-2 ring-primary ring-offset-2' : ''}
//         ${patient.priority === 'critical' ? 'animate-heartbeat' : ''}
//       `}
//       onClick={() => onSelectPatient(patient)}
//     >
//       <div className="flex items-start justify-between mb-3">
//         <div className="flex items-center space-x-2">
//           <Icon 
//             name={getPriorityIcon(patient.priority)} 
//             size={16} 
//             className={patient.priority === 'critical' ? 'animate-heartbeat' : ''}
//           />
//           <h3 className="font-semibold text-sm">{patient.name}</h3>
//         </div>
//         <span className="text-xs opacity-75">
//           {formatWaitTime(patient.waitTime)}
//         </span>
//       </div>

//       <div className="space-y-2 mb-3">
//         <div className="flex items-center space-x-2">
//           <Icon name="Calendar" size={12} className="opacity-60" />
//           <span className="text-xs opacity-80">{patient.appointmentTime}</span>
//         </div>
//         <div className="flex items-center space-x-2">
//           <Icon name="Stethoscope" size={12} className="opacity-60" />
//           <span className="text-xs opacity-80">{patient.condition}</span>
//         </div>
//         {patient.room && (
//           <div className="flex items-center space-x-2">
//             <Icon name="MapPin" size={12} className="opacity-60" />
//             <span className="text-xs opacity-80">Room {patient.room}</span>
//           </div>
//         )}
//       </div>

//       <div className="flex items-center justify-between">
//         <div className="flex space-x-1">
//           {patient.priority !== 'critical' && (
//             <Button
//               variant="ghost"
//               size="xs"
//               onClick={(e) => {
//                 e.stopPropagation();
//                 onMarkCritical(patient.id);
//               }}
//               iconName="AlertTriangle"
//               iconSize={12}
//               className="text-error hover:bg-error/10"
//             >
//               Mark Critical
//             </Button>
//           )}
//         </div>
        
//         <Button
//           variant="outline"
//           size="xs"
//           onClick={(e) => {
//             e.stopPropagation();
//             onCompleteConsultation(patient.id);
//           }}
//           iconName="Check"
//           iconSize={12}
//         >
//           Complete
//         </Button>
//       </div>
//     </motion.div>
//   );
// };

// export default PatientQueueCard;
import React from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PatientQueueCard = ({ 
  patient, 
  onSelectPatient, 
  onMarkCritical, 
  onCompleteConsultation,
  isSelected = false 
}) => {
  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'critical':
        return 'border-error bg-error/5 text-error';
      case 'high':
        return 'border-warning bg-warning/5 text-warning';
      case 'medium':
        return 'border-primary bg-primary/5 text-primary';
      default:
        return 'border-border bg-card text-foreground';
    }
  };

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case 'critical':
        return 'AlertTriangle';
      case 'high':
        return 'Clock';
      case 'medium':
        return 'User';
      default:
        return 'User';
    }
  };

  const formatWaitTime = (minutes) => {
    if (minutes < 60) return `${minutes}m`;
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      whileHover={{ scale: 1.02 }}
      className={`
        p-4 rounded-lg border-2 cursor-pointer transition-all duration-normal
        ${getPriorityColor(patient.priority)}
        ${isSelected ? 'ring-2 ring-primary ring-offset-2' : ''}
        ${patient.priority === 'critical' ? 'animate-heartbeat' : ''}
      `}
      onClick={() => onSelectPatient(patient)}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-2">
          <Icon 
            name={getPriorityIcon(patient.priority)} 
            size={16} 
            className={patient.priority === 'critical' ? 'animate-heartbeat' : ''}
          />
          <h3 className="font-semibold text-sm">{patient.name}</h3>
        </div>
        <span className="text-xs opacity-75">
          {formatWaitTime(patient.waitTime)}
        </span>
      </div>

      <div className="space-y-2 mb-3">
        <div className="flex items-center space-x-2">
          <Icon name="Calendar" size={12} className="opacity-60" />
          <span className="text-xs opacity-80">{patient.appointmentTime}</span>
        </div>
        <div className="flex items-center space-x-2">
          <Icon name="Stethoscope" size={12} className="opacity-60" />
          <span className="text-xs opacity-80">{patient.condition}</span>
        </div>
        {patient.room && (
          <div className="flex items-center space-x-2">
            <Icon name="MapPin" size={12} className="opacity-60" />
            <span className="text-xs opacity-80">Room {patient.room}</span>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between">
        <div className="flex space-x-1">
          {patient.priority !== 'critical' && (
            <Button
              variant="ghost"
              size="xs"
              onClick={(e) => {
                e.stopPropagation();
                onMarkCritical(patient.id);
              }}
              iconName="AlertTriangle"
              iconSize={12}
              className="text-error hover:bg-error/10"
            >
              Mark Critical
            </Button>
          )}
        </div>
        
        <Button
          variant="outline"
          size="xs"
          onClick={(e) => {
            e.stopPropagation();
            onCompleteConsultation(patient.id);
          }}
          iconName="Check"
          iconSize={12}
        >
          Complete
        </Button>
      </div>
    </motion.div>
  );
};

export default PatientQueueCard;