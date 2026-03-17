// import React from 'react';
// import { motion } from 'framer-motion';
// import Icon from '../../../components/AppIcon';

// const QuickStatsCards = ({ stats }) => {
//   const statCards = [
//     {
//       title: 'Total Patients',
//       value: stats.totalPatients,
//       icon: 'Users',
//       color: 'bg-primary text-primary-foreground',
//       change: '+2 from yesterday'
//     },
//     {
//       title: 'Critical Cases',
//       value: stats.criticalCases,
//       icon: 'AlertTriangle',
//       color: 'bg-error text-error-foreground',
//       change: stats.criticalCases > 0 ? 'Immediate attention required' : 'No critical cases',
//       animate: stats.criticalCases > 0
//     },
//     {
//       title: 'Completed Today',
//       value: stats.completedToday,
//       icon: 'CheckCircle',
//       color: 'bg-success text-success-foreground',
//       change: `${Math.round((stats.completedToday / stats.totalPatients) * 100)}% completion rate`
//     },
//     {
//       title: 'Average Wait Time',
//       value: `${stats.avgWaitTime}m`,
//       icon: 'Clock',
//       color: 'bg-warning text-warning-foreground',
//       change: stats.avgWaitTime > 30 ? 'Above target' : 'Within target'
//     }
//   ];

//   return (
//     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
//       {statCards.map((card, index) => (
//         <motion.div
//           key={card.title}
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: index * 0.1 }}
//           className={`
//             p-4 rounded-lg shadow-clinical border border-border bg-card
//             ${card.animate ? 'animate-heartbeat' : ''}
//           `}
//         >
//           <div className="flex items-center justify-between mb-2">
//             <div className={`p-2 rounded-lg ${card.color}`}>
//               <Icon name={card.icon} size={20} />
//             </div>
//             <div className="text-right">
//               <p className="text-2xl font-bold text-foreground">{card.value}</p>
//               <p className="text-sm text-muted-foreground">{card.title}</p>
//             </div>
//           </div>
//           <p className={`text-xs ${
//             card.change.includes('Above') || card.change.includes('Immediate') 
//               ? 'text-error' : card.change.includes('Within') || card.change.includes('No critical')
//               ? 'text-success' :'text-muted-foreground'
//           }`}>
//             {card.change}
//           </p>
//         </motion.div>
//       ))}
//     </div>
//   );
// };

// export default QuickStatsCards;
import React from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';

const QuickStatsCards = ({ stats }) => {
  const statCards = [
    {
      title: 'Total Patients',
      value: stats.totalPatients,
      icon: 'Users',
      color: 'bg-primary text-primary-foreground',
      change: '+2 from yesterday'
    },
    {
      title: 'Critical Cases',
      value: stats.criticalCases,
      icon: 'AlertTriangle',
      color: 'bg-error text-error-foreground',
      change: stats.criticalCases > 0 ? 'Immediate attention required' : 'No critical cases',
      animate: stats.criticalCases > 0
    },
    {
      title: 'Completed Today',
      value: stats.completedToday,
      icon: 'CheckCircle',
      color: 'bg-success text-success-foreground',
      change: `${Math.round((stats.completedToday / stats.totalPatients) * 100)}% completion rate`
    },
    {
      title: 'Average Wait Time',
      value: `${stats.avgWaitTime}m`,
      icon: 'Clock',
      color: 'bg-warning text-warning-foreground',
      change: stats.avgWaitTime > 30 ? 'Above target' : 'Within target'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {statCards.map((card, index) => (
        <motion.div
          key={card.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className={`
            p-4 rounded-lg shadow-clinical border border-border bg-card
            ${card.animate ? 'animate-heartbeat' : ''}
          `}
        >
          <div className="flex items-center justify-between mb-2">
            <div className={`p-2 rounded-lg ${card.color}`}>
              <Icon name={card.icon} size={20} />
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-foreground">{card.value}</p>
              <p className="text-sm text-muted-foreground">{card.title}</p>
            </div>
          </div>
          <p className={`text-xs ${
            card.change.includes('Above') || card.change.includes('Immediate') 
              ? 'text-error' : card.change.includes('Within') || card.change.includes('No critical')
              ? 'text-success' :'text-muted-foreground'
          }`}>
            {card.change}
          </p>
        </motion.div>
      ))}
    </div>
  );
};

export default QuickStatsCards;