import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const AppointmentBookingForm = ({ onBookingSubmit }) => {
  const [formData, setFormData] = useState({
    date: '',
    doctor: '',
    timeSlot: '',
    reason: '',
    priority: 'normal'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Mock doctors data
  const doctors = [
    {
      value: 'dr-smith',
      label: 'Dr. Sarah Smith',
      description: 'Cardiologist - 15 years experience',
      specialty: 'Cardiology',
      avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=100&h=100&fit=crop&crop=face'
    },
    {
      value: 'dr-johnson',
      label: 'Dr. Michael Johnson',
      description: 'Neurologist - 12 years experience',
      specialty: 'Neurology',
      avatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=100&h=100&fit=crop&crop=face'
    },
    {
      value: 'dr-williams',
      label: 'Dr. Emily Williams',
      description: 'Pediatrician - 10 years experience',
      specialty: 'Pediatrics',
      avatar: 'https://images.unsplash.com/photo-1594824388853-d0c4e3c7e1b4?w=100&h=100&fit=crop&crop=face'
    },
    {
      value: 'dr-brown',
      label: 'Dr. David Brown',
      description: 'Orthopedic Surgeon - 18 years experience',
      specialty: 'Orthopedics',
      avatar: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=100&h=100&fit=crop&crop=face'
    }
  ];

  // Mock time slots
  const timeSlots = [
    { value: '09:00', label: '9:00 AM', available: true },
    { value: '09:30', label: '9:30 AM', available: true },
    { value: '10:00', label: '10:00 AM', available: false },
    { value: '10:30', label: '10:30 AM', available: true },
    { value: '11:00', label: '11:00 AM', available: true },
    { value: '11:30', label: '11:30 AM', available: false },
    { value: '14:00', label: '2:00 PM', available: true },
    { value: '14:30', label: '2:30 PM', available: true },
    { value: '15:00', label: '3:00 PM', available: true },
    { value: '15:30', label: '3:30 PM', available: false },
    { value: '16:00', label: '4:00 PM', available: true },
    { value: '16:30', label: '4:30 PM', available: true }
  ];

  const priorityOptions = [
    { value: 'normal', label: 'Normal', description: 'Regular appointment' },
    { value: 'urgent', label: 'Urgent', description: 'Needs attention within 24 hours' },
    { value: 'emergency', label: 'Emergency', description: 'Immediate medical attention required' }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));

    const appointmentData = {
      ...formData,
      id: Date.now(),
      status: formData.priority === 'emergency' ? 'critical' : 'pending',
      createdAt: new Date().toISOString()
    };

    onBookingSubmit(appointmentData);
    setIsSubmitting(false);
    
    // Reset form
    setFormData({
      date: '',
      doctor: '',
      timeSlot: '',
      reason: '',
      priority: 'normal'
    });
  };

  const isFormValid = formData.date && formData.doctor && formData.timeSlot && formData.reason;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-card rounded-lg border border-border shadow-clinical p-6"
    >
      <div className="flex items-center space-x-3 mb-6">
        <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-lg">
          <Icon name="Calendar" size={20} className="text-primary" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-foreground">Book New Appointment</h2>
          <p className="text-sm text-muted-foreground">Schedule your next medical consultation</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Date Selection */}
          <div>
            <Input
              type="date"
              label="Preferred Date"
              value={formData.date}
              onChange={(e) => handleInputChange('date', e.target.value)}
              min={new Date().toISOString().split('T')[0]}
              required
              className="w-full"
            />
          </div>

          {/* Doctor Selection */}
          <div>
            <Select
              label="Select Doctor"
              placeholder="Choose your doctor"
              options={doctors}
              value={formData.doctor}
              onChange={(value) => handleInputChange('doctor', value)}
              searchable
              required
              className="w-full"
            />
          </div>
        </div>

        {/* Time Slot Selection */}
        {formData.date && formData.doctor && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            transition={{ duration: 0.3 }}
          >
            <label className="block text-sm font-medium text-foreground mb-3">
              Available Time Slots
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {timeSlots.map((slot) => (
                <motion.button
                  key={slot.value}
                  type="button"
                  whileHover={{ scale: slot.available ? 1.02 : 1 }}
                  whileTap={{ scale: slot.available ? 0.98 : 1 }}
                  onClick={() => slot.available && handleInputChange('timeSlot', slot.value)}
                  disabled={!slot.available}
                  className={`
                    p-3 rounded-lg border text-sm font-medium transition-all duration-200
                    ${formData.timeSlot === slot.value
                      ? 'bg-primary text-primary-foreground border-primary'
                      : slot.available
                        ? 'bg-card text-foreground border-border hover:border-primary hover:bg-primary/5'
                        : 'bg-muted text-muted-foreground border-border cursor-not-allowed opacity-50'
                    }
                  `}
                >
                  {slot.label}
                  {!slot.available && (
                    <div className="text-xs mt-1">Booked</div>
                  )}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Priority Selection */}
        <div>
          <Select
            label="Appointment Priority"
            placeholder="Select priority level"
            options={priorityOptions}
            value={formData.priority}
            onChange={(value) => handleInputChange('priority', value)}
            required
            className="w-full"
          />
        </div>

        {/* Reason for Visit */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Reason for Visit *
          </label>
          <textarea
            value={formData.reason}
            onChange={(e) => handleInputChange('reason', e.target.value)}
            placeholder="Please describe your symptoms or reason for the appointment..."
            rows={4}
            required
            className="w-full px-3 py-2 border border-border rounded-lg bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-none"
          />
        </div>

        {/* Submit Button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <Button
            type="submit"
            variant="default"
            size="lg"
            fullWidth
            loading={isSubmitting}
            disabled={!isFormValid}
            iconName="Calendar"
            iconPosition="left"
            iconSize={20}
            className="hover-lift"
          >
            {isSubmitting ? 'Booking Appointment...' : 'Book Appointment'}
          </Button>
        </motion.div>

        {/* Form Helper Text */}
        <div className="flex items-start space-x-2 p-4 bg-primary/5 rounded-lg">
          <Icon name="Info" size={16} className="text-primary mt-0.5 flex-shrink-0" />
          <div className="text-sm text-foreground">
            <p className="font-medium mb-1">Booking Guidelines:</p>
            <ul className="text-muted-foreground space-y-1">
              <li>• Appointments can be booked up to 30 days in advance</li>
              <li>• Emergency appointments will be prioritized</li>
              <li>• You'll receive a confirmation email within 5 minutes</li>
              <li>• Please arrive 15 minutes before your scheduled time</li>
            </ul>
          </div>
        </div>
      </form>
    </motion.div>
  );
};

export default AppointmentBookingForm;