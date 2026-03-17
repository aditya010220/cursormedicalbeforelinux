import React from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';

const SecurityBadges = () => {
  const badges = [
    {
      icon: 'Shield',
      title: 'SSL Secured',
      description: '256-bit encryption'
    },
    {
      icon: 'Award',
      title: 'HIPAA Compliant',
      description: 'Medical data protection'
    },
    {
      icon: 'CheckCircle',
      title: 'SOC 2 Certified',
      description: 'Security standards'
    }
  ];

  return (
    <div className="mt-8 pt-6 border-t border-border">
      <div className="grid grid-cols-3 gap-4">
        {badges.map((badge, index) => (
          <motion.div
            key={badge.title}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="text-center"
          >
            <div className="flex items-center justify-center w-8 h-8 bg-success/10 rounded-full mx-auto mb-2">
              <Icon name={badge.icon} size={16} className="text-success" />
            </div>
            <h4 className="text-xs font-medium text-foreground">{badge.title}</h4>
            <p className="text-xs text-muted-foreground mt-1">{badge.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default SecurityBadges;