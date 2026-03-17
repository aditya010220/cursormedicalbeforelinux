import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const AppointmentsTable = ({ appointments, onReschedule, onCancel }) => {
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('date');

  const filterOptions = [
    { value: 'all', label: 'All Appointments' },
    { value: 'upcoming', label: 'Upcoming' },
    { value: 'past', label: 'Past' },
    { value: 'confirmed', label: 'Confirmed' },
    { value: 'pending', label: 'Pending' },
    { value: 'critical', label: 'Critical' }
  ];

  const sortOptions = [
    { value: 'date', label: 'Sort by Date' },
    { value: 'doctor', label: 'Sort by Doctor' },
    { value: 'status', label: 'Sort by Status' }
  ];

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'confirmed':
        return 'bg-success text-success-foreground';
      case 'pending':
        return 'bg-warning text-warning-foreground';
      case 'critical':
        return 'bg-error text-error-foreground animate-heartbeat';
      case 'completed':
        return 'bg-muted text-muted-foreground';
      case 'cancelled':
        return 'bg-destructive text-destructive-foreground';
      default:
        return 'bg-secondary text-secondary-foreground';
    }
  };

  const getStatusIcon = (status) => {
    switch (status.toLowerCase()) {
      case 'confirmed':
        return 'CheckCircle';
      case 'pending':
        return 'Clock';
      case 'critical':
        return 'AlertTriangle';
      case 'completed':
        return 'Check';
      case 'cancelled':
        return 'X';
      default:
        return 'Calendar';
    }
  };

  const filteredAppointments = appointments.filter(appointment => {
    if (filter === 'all') return true;
    if (filter === 'upcoming') {
      return new Date(appointment.date) >= new Date() && appointment.status !== 'completed' && appointment.status !== 'cancelled';
    }
    if (filter === 'past') {
      return new Date(appointment.date) < new Date() || appointment.status === 'completed';
    }
    return appointment.status.toLowerCase() === filter;
  });

  const sortedAppointments = [...filteredAppointments].sort((a, b) => {
    switch (sortBy) {
      case 'date':
        return new Date(a.date) - new Date(b.date);
      case 'doctor':
        return a.doctor.localeCompare(b.doctor);
      case 'status':
        return a.status.localeCompare(b.status);
      default:
        return 0;
    }
  });

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatTime = (timeString) => {
    return new Date(`2000-01-01T${timeString}`).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  const canReschedule = (appointment) => {
    const appointmentDate = new Date(appointment.date);
    const now = new Date();
    return appointmentDate > now && appointment.status !== 'cancelled' && appointment.status !== 'completed';
  };

  const canCancel = (appointment) => {
    const appointmentDate = new Date(appointment.date);
    const now = new Date();
    const hoursUntilAppointment = (appointmentDate - now) / (1000 * 60 * 60);
    return hoursUntilAppointment > 2 && appointment.status !== 'cancelled' && appointment.status !== 'completed';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="bg-card rounded-lg border border-border shadow-clinical"
    >
      {/* Header */}
      <div className="p-6 border-b border-border">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-lg">
              <Icon name="Calendar" size={20} className="text-primary" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-foreground">My Appointments</h2>
              <p className="text-sm text-muted-foreground">
                {sortedAppointments.length} appointment{sortedAppointments.length !== 1 ? 's' : ''}
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
            <Select
              options={filterOptions}
              value={filter}
              onChange={setFilter}
              placeholder="Filter appointments"
              className="w-full sm:w-48"
            />
            <Select
              options={sortOptions}
              value={sortBy}
              onChange={setSortBy}
              placeholder="Sort appointments"
              className="w-full sm:w-48"
            />
          </div>
        </div>
      </div>

      {/* Table Content */}
      <div className="overflow-x-auto">
        {sortedAppointments.length === 0 ? (
          <div className="p-12 text-center">
            <Icon name="Calendar" size={48} className="text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">No appointments found</h3>
            <p className="text-muted-foreground mb-6">
              {filter === 'all' 
                ? "You don't have any appointments scheduled yet."
                : `No ${filter} appointments found.`
              }
            </p>
            <Button
              variant="outline"
              iconName="Plus"
              iconPosition="left"
              iconSize={16}
            >
              Book New Appointment
            </Button>
          </div>
        ) : (
          <>
            {/* Desktop Table */}
            <div className="hidden md:block">
              <table className="w-full">
                <thead className="bg-muted/50">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Date & Time
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Doctor
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Reason
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  <AnimatePresence>
                    {sortedAppointments.map((appointment, index) => (
                      <motion.tr
                        key={appointment.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                        className="hover:bg-muted/30 transition-colors duration-200"
                      >
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex flex-col">
                            <span className="text-sm font-medium text-foreground">
                              {formatDate(appointment.date)}
                            </span>
                            <span className="text-sm text-muted-foreground">
                              {formatTime(appointment.time)}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center space-x-3">
                            <div className="flex-shrink-0 w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                              <Icon name="User" size={16} className="text-primary" />
                            </div>
                            <div>
                              <span className="text-sm font-medium text-foreground">
                                {appointment.doctor}
                              </span>
                              <div className="text-xs text-muted-foreground">
                                {appointment.specialty}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-sm text-foreground line-clamp-2">
                            {appointment.reason}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex items-center space-x-1 px-2.5 py-1.5 rounded-full text-xs font-medium ${getStatusColor(appointment.status)}`}>
                            <Icon name={getStatusIcon(appointment.status)} size={12} />
                            <span className="capitalize">{appointment.status}</span>
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center space-x-2">
                            {canReschedule(appointment) && (
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => onReschedule(appointment)}
                                iconName="Calendar"
                                iconPosition="left"
                                iconSize={14}
                              >
                                Reschedule
                              </Button>
                            )}
                            {canCancel(appointment) && (
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => onCancel(appointment)}
                                iconName="X"
                                iconPosition="left"
                                iconSize={14}
                                className="text-destructive hover:text-destructive"
                              >
                                Cancel
                              </Button>
                            )}
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </AnimatePresence>
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className="md:hidden p-4 space-y-4">
              <AnimatePresence>
                {sortedAppointments.map((appointment, index) => (
                  <motion.div
                    key={appointment.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="bg-muted/30 rounded-lg p-4 border border-border"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                          <Icon name="User" size={16} className="text-primary" />
                        </div>
                        <div>
                          <h3 className="font-medium text-foreground">{appointment.doctor}</h3>
                          <p className="text-sm text-muted-foreground">{appointment.specialty}</p>
                        </div>
                      </div>
                      <span className={`inline-flex items-center space-x-1 px-2.5 py-1.5 rounded-full text-xs font-medium ${getStatusColor(appointment.status)}`}>
                        <Icon name={getStatusIcon(appointment.status)} size={12} />
                        <span className="capitalize">{appointment.status}</span>
                      </span>
                    </div>

                    <div className="space-y-2 mb-4">
                      <div className="flex items-center space-x-2 text-sm">
                        <Icon name="Calendar" size={14} className="text-muted-foreground" />
                        <span className="text-foreground">{formatDate(appointment.date)}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm">
                        <Icon name="Clock" size={14} className="text-muted-foreground" />
                        <span className="text-foreground">{formatTime(appointment.time)}</span>
                      </div>
                      <div className="flex items-start space-x-2 text-sm">
                        <Icon name="FileText" size={14} className="text-muted-foreground mt-0.5" />
                        <span className="text-foreground">{appointment.reason}</span>
                      </div>
                    </div>

                    <div className="flex space-x-2">
                      {canReschedule(appointment) && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => onReschedule(appointment)}
                          iconName="Calendar"
                          iconPosition="left"
                          iconSize={14}
                          className="flex-1"
                        >
                          Reschedule
                        </Button>
                      )}
                      {canCancel(appointment) && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => onCancel(appointment)}
                          iconName="X"
                          iconPosition="left"
                          iconSize={14}
                          className="flex-1 text-destructive hover:text-destructive"
                        >
                          Cancel
                        </Button>
                      )}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </>
        )}
      </div>
    </motion.div>
  );
};

export default AppointmentsTable;