import React, { useState, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const ScheduleTimeline = ({ appointments = [], onUpdateAppointment, onRescheduleAppointment }) => {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [viewMode, setViewMode] = useState('timeline');
  const [draggedAppointment, setDraggedAppointment] = useState(null);
  const [editingAppointment, setEditingAppointment] = useState(null);
  const [editForm, setEditForm] = useState({});
  const timelineRef = useRef(null);

  const timeSlots = Array.from({ length: 24 }, (_, i) => {
    const hour = i.toString().padStart(2, '0');
    return `${hour}:00`;
  });

  const doctorOptions = [
    { value: 'dr-smith', label: 'Dr. Sarah Smith - Cardiology' },
    { value: 'dr-johnson', label: 'Dr. Michael Johnson - Neurology' },
    { value: 'dr-williams', label: 'Dr. Emily Williams - Pediatrics' },
    { value: 'dr-brown', label: 'Dr. David Brown - Orthopedics' },
    { value: 'dr-davis', label: 'Dr. Lisa Davis - Dermatology' }
  ];

  const statusOptions = [
    { value: 'confirmed', label: 'Confirmed' },
    { value: 'pending', label: 'Pending' },
    { value: 'critical', label: 'Critical' },
    { value: 'cancelled', label: 'Cancelled' }
  ];

  const viewModeOptions = [
    { value: 'timeline', label: 'Timeline View' },
    { value: 'list', label: 'List View' }
  ];

  const getAppointmentColor = (status) => {
    switch (status) {
      case 'confirmed':
        return 'bg-success border-success text-success-foreground';
      case 'pending':
        return 'bg-warning border-warning text-warning-foreground';
      case 'critical':
        return 'bg-error border-error text-error-foreground animate-heartbeat';
      case 'cancelled':
        return 'bg-muted border-muted text-muted-foreground';
      default:
        return 'bg-primary border-primary text-primary-foreground';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'confirmed':
        return 'CheckCircle';
      case 'pending':
        return 'Clock';
      case 'critical':
        return 'AlertTriangle';
      case 'cancelled':
        return 'XCircle';
      default:
        return 'Calendar';
    }
  };

  const filteredAppointments = appointments.filter(apt => 
    apt.date === selectedDate
  ).sort((a, b) => a.time.localeCompare(b.time));

  const handleDragStart = (e, appointment) => {
    setDraggedAppointment(appointment);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e, newTime) => {
    e.preventDefault();
    if (draggedAppointment && draggedAppointment.time !== newTime) {
      onRescheduleAppointment(draggedAppointment.id, newTime);
    }
    setDraggedAppointment(null);
  };

  const handleEditAppointment = (appointment) => {
    setEditingAppointment(appointment.id);
    setEditForm({
      patientName: appointment.patientName,
      doctor: appointment.doctor,
      time: appointment.time,
      status: appointment.status,
      notes: appointment.notes || ''
    });
  };

  const handleSaveEdit = () => {
    onUpdateAppointment(editingAppointment, editForm);
    setEditingAppointment(null);
    setEditForm({});
  };

  const handleCancelEdit = () => {
    setEditingAppointment(null);
    setEditForm({});
  };

  const formatTime = (time) => {
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  const getCurrentTimePosition = () => {
    const now = new Date();
    const currentHour = now.getHours();
    const currentMinute = now.getMinutes();
    return ((currentHour * 60 + currentMinute) / (24 * 60)) * 100;
  };

  return (
    <div className="bg-card rounded-lg border border-border shadow-clinical h-full flex flex-col">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-foreground">Today's Schedule</h2>
          <div className="flex items-center space-x-2">
            <Select
              options={viewModeOptions}
              value={viewMode}
              onChange={setViewMode}
            />
            <Button
              variant="outline"
              size="sm"
              iconName="RefreshCw"
              iconPosition="left"
              iconSize={16}
            >
              Refresh
            </Button>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <Input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="w-auto"
          />
          <div className="flex items-center space-x-4 text-sm">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-success rounded-full"></div>
              <span className="text-muted-foreground">Confirmed</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-warning rounded-full"></div>
              <span className="text-muted-foreground">Pending</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-error rounded-full animate-heartbeat"></div>
              <span className="text-muted-foreground">Critical</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {viewMode === 'timeline' ? (
          <div className="relative p-6" ref={timelineRef}>
            {/* Current time indicator */}
            {selectedDate === new Date().toISOString().split('T')[0] && (
              <div
                className="absolute left-0 right-0 h-0.5 bg-error z-10"
                style={{ top: `${getCurrentTimePosition()}%` }}
              >
                <div className="absolute -left-2 -top-2 w-4 h-4 bg-error rounded-full"></div>
              </div>
            )}

            {/* Time slots */}
            <div className="space-y-4">
              {timeSlots.map((timeSlot) => {
                const appointmentsAtTime = filteredAppointments.filter(apt => 
                  apt.time === timeSlot
                );

                return (
                  <div
                    key={timeSlot}
                    className="flex items-start space-x-4 min-h-[60px] border-b border-border/50 pb-4"
                    onDragOver={handleDragOver}
                    onDrop={(e) => handleDrop(e, timeSlot)}
                  >
                    <div className="w-16 text-sm font-medium text-muted-foreground pt-2">
                      {formatTime(timeSlot)}
                    </div>
                    
                    <div className="flex-1 space-y-2">
                      {appointmentsAtTime.length === 0 ? (
                        <div className="h-12 border-2 border-dashed border-border rounded-lg flex items-center justify-center text-muted-foreground text-sm">
                          Available
                        </div>
                      ) : (
                        appointmentsAtTime.map((appointment) => (
                          <div
                            key={appointment.id}
                            draggable
                            onDragStart={(e) => handleDragStart(e, appointment)}
                            className={`p-3 rounded-lg border-2 cursor-move hover:shadow-md transition-all duration-normal ${getAppointmentColor(appointment.status)}`}
                          >
                            {editingAppointment === appointment.id ? (
                              <div className="space-y-3">
                                <Input
                                  value={editForm.patientName}
                                  onChange={(e) => setEditForm(prev => ({ ...prev, patientName: e.target.value }))}
                                  placeholder="Patient name"
                                />
                                <div className="grid grid-cols-2 gap-2">
                                  <Select
                                    options={doctorOptions}
                                    value={editForm.doctor}
                                    onChange={(value) => setEditForm(prev => ({ ...prev, doctor: value }))}
                                  />
                                  <Select
                                    options={statusOptions}
                                    value={editForm.status}
                                    onChange={(value) => setEditForm(prev => ({ ...prev, status: value }))}
                                  />
                                </div>
                                <Input
                                  value={editForm.notes}
                                  onChange={(e) => setEditForm(prev => ({ ...prev, notes: e.target.value }))}
                                  placeholder="Notes"
                                />
                                <div className="flex space-x-2">
                                  <Button size="xs" onClick={handleSaveEdit}>Save</Button>
                                  <Button size="xs" variant="outline" onClick={handleCancelEdit}>Cancel</Button>
                                </div>
                              </div>
                            ) : (
                              <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-3">
                                  <Icon name={getStatusIcon(appointment.status)} size={16} />
                                  <div>
                                    <p className="font-medium">{appointment.patientName}</p>
                                    <p className="text-sm opacity-90">{appointment.doctor}</p>
                                  </div>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <Button
                                    size="xs"
                                    variant="ghost"
                                    onClick={() => handleEditAppointment(appointment)}
                                    iconName="Edit"
                                    iconSize={12}
                                  />
                                  <Button
                                    size="xs"
                                    variant="ghost"
                                    iconName="MoreVertical"
                                    iconSize={12}
                                  />
                                </div>
                              </div>
                            )}
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="p-6">
            <div className="space-y-3">
              {filteredAppointments.length === 0 ? (
                <div className="text-center py-8">
                  <Icon name="Calendar" size={48} className="text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">No appointments scheduled for this date</p>
                </div>
              ) : (
                filteredAppointments.map((appointment) => (
                  <div
                    key={appointment.id}
                    className={`p-4 rounded-lg border-2 ${getAppointmentColor(appointment.status)}`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <Icon name={getStatusIcon(appointment.status)} size={20} />
                        <div>
                          <p className="font-medium">{appointment.patientName}</p>
                          <p className="text-sm opacity-90">{appointment.doctor}</p>
                          <p className="text-sm opacity-75">{formatTime(appointment.time)}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => handleEditAppointment(appointment)}
                          iconName="Edit"
                          iconSize={16}
                        />
                        <Button
                          size="sm"
                          variant="ghost"
                          iconName="MoreVertical"
                          iconSize={16}
                        />
                      </div>
                    </div>
                    {appointment.notes && (
                      <p className="text-sm mt-2 opacity-80">{appointment.notes}</p>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ScheduleTimeline;