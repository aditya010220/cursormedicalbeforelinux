import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const EmergencyAlertButton = ({ onEmergencyAlert }) => {
  const [showEmergencyModal, setShowEmergencyModal] = useState(false);
  const [emergencyType, setEmergencyType] = useState('');
  const [emergencyDescription, setEmergencyDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const emergencyTypes = [
    { value: 'chest-pain', label: 'Chest Pain', description: 'Severe chest discomfort or pain' },
    { value: 'breathing', label: 'Difficulty Breathing', description: 'Shortness of breath or breathing problems' },
    { value: 'unconscious', label: 'Loss of Consciousness', description: 'Fainting or unconsciousness' },
    { value: 'severe-pain', label: 'Severe Pain', description: 'Intense pain requiring immediate attention' },
    { value: 'bleeding', label: 'Severe Bleeding', description: 'Heavy or uncontrolled bleeding' },
    { value: 'allergic', label: 'Allergic Reaction', description: 'Severe allergic reaction or anaphylaxis' },
    { value: 'stroke', label: 'Stroke Symptoms', description: 'Signs of stroke (speech, movement, vision)' },
    { value: 'other', label: 'Other Emergency', description: 'Other life-threatening emergency' }
  ];

  const handleEmergencyClick = () => {
    setShowEmergencyModal(true);
  };

  const handleEmergencySubmit = async () => {
    if (!emergencyType || !emergencyDescription.trim()) {
      alert('Please select emergency type and provide description');
      return;
    }

    setIsSubmitting(true);

    // Simulate emergency alert submission
    await new Promise(resolve => setTimeout(resolve, 2000));

    const emergencyData = {
      id: Date.now(),
      type: emergencyType,
      description: emergencyDescription,
      timestamp: new Date().toISOString(),
      status: 'active',
      priority: 'critical'
    };

    onEmergencyAlert && onEmergencyAlert(emergencyData);
    
    setIsSubmitting(false);
    setShowEmergencyModal(false);
    setEmergencyType('');
    setEmergencyDescription('');

    // Show success message
    alert('Emergency alert sent successfully! Medical staff have been notified.');
  };

  const handleCancel = () => {
    setShowEmergencyModal(false);
    setEmergencyType('');
    setEmergencyDescription('');
  };

  return (
    <>
      {/* Emergency Button */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="fixed bottom-6 right-6 z-50"
      >
        <Button
          variant="destructive"
          size="lg"
          onClick={handleEmergencyClick}
          iconName="AlertTriangle"
          iconPosition="left"
          iconSize={24}
          className="animate-heartbeat shadow-lg hover:shadow-xl transition-shadow duration-300"
        >
          Emergency
        </Button>
      </motion.div>

      {/* Emergency Modal */}
      <AnimatePresence>
        {showEmergencyModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-alert bg-black/50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.3 }}
              className="bg-card rounded-lg border-2 border-error shadow-lg max-w-md w-full max-h-[90vh] overflow-y-auto"
            >
              {/* Modal Header */}
              <div className="p-6 border-b border-border bg-error/5">
                <div className="flex items-center space-x-3">
                  <div className="flex items-center justify-center w-12 h-12 bg-error/10 rounded-full animate-heartbeat">
                    <Icon name="AlertTriangle" size={24} className="text-error" />
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold text-foreground">Emergency Alert</h2>
                    <p className="text-sm text-muted-foreground">
                      This will immediately notify medical staff
                    </p>
                  </div>
                </div>
              </div>

              {/* Modal Content */}
              <div className="p-6 space-y-6">
                {/* Emergency Type Selection */}
                <div>
                  <Select
                    label="Type of Emergency *"
                    placeholder="Select the type of emergency"
                    options={emergencyTypes}
                    value={emergencyType}
                    onChange={setEmergencyType}
                    required
                    className="w-full"
                  />
                </div>

                {/* Emergency Description */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Emergency Description *
                  </label>
                  <textarea
                    value={emergencyDescription}
                    onChange={(e) => setEmergencyDescription(e.target.value)}
                    placeholder="Please describe your emergency situation in detail..."
                    rows={4}
                    required
                    className="w-full px-3 py-2 border border-border rounded-lg bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-error focus:border-transparent resize-none"
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Provide as much detail as possible to help medical staff respond appropriately
                  </p>
                </div>

                {/* Emergency Instructions */}
                <div className="p-4 bg-error/5 rounded-lg border border-error/20">
                  <div className="flex items-start space-x-2">
                    <Icon name="Info" size={16} className="text-error mt-0.5 flex-shrink-0" />
                    <div className="text-sm text-foreground">
                      <p className="font-medium mb-2">Emergency Response:</p>
                      <ul className="text-muted-foreground space-y-1">
                        <li>• Medical staff will be notified immediately</li>
                        <li>• You will be prioritized for immediate care</li>
                        <li>• Stay calm and remain where you are</li>
                        <li>• If life-threatening, call 911 directly</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Critical Warning */}
                <div className="p-4 bg-warning/5 rounded-lg border border-warning/20">
                  <div className="flex items-start space-x-2">
                    <Icon name="AlertTriangle" size={16} className="text-warning mt-0.5 flex-shrink-0" />
                    <div className="text-sm text-foreground">
                      <p className="font-medium text-warning mb-1">Important:</p>
                      <p className="text-muted-foreground">
                        For life-threatening emergencies, call 911 immediately. 
                        This alert system is for hospital-based emergencies only.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Modal Actions */}
              <div className="p-6 border-t border-border bg-muted/20">
                <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3">
                  <Button
                    variant="outline"
                    onClick={handleCancel}
                    disabled={isSubmitting}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                  <Button
                    variant="destructive"
                    onClick={handleEmergencySubmit}
                    loading={isSubmitting}
                    disabled={!emergencyType || !emergencyDescription.trim()}
                    iconName="AlertTriangle"
                    iconPosition="left"
                    iconSize={16}
                    className="flex-1 animate-heartbeat"
                  >
                    {isSubmitting ? 'Sending Alert...' : 'Send Emergency Alert'}
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default EmergencyAlertButton;