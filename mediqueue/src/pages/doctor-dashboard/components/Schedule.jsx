import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const Schedule = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [schedule] = useState([
    {
      id: 1,
      date: '2024-01-15',
      time: '09:00',
      patientName: 'John Doe',
      patientId: 'P001',
      type: 'Follow-up',
      duration: 30,
      status: 'confirmed'
    },
    {
      id: 2,
      date: '2024-01-15',
      time: '10:00',
      patientName: 'Jane Smith',
      patientId: 'P002',
      type: 'Initial Consultation',
      duration: 45,
      status: 'confirmed'
    },
    {
      id: 3,
      date: '2024-01-15',
      time: '11:30',
      patientName: 'Mike Johnson',
      patientId: 'P003',
      type: 'Routine Check',
      duration: 20,
      status: 'pending'
    },
    {
      id: 4,
      date: '2024-01-16',
      time: '09:00',
      patientName: 'Sarah Wilson',
      patientId: 'P004',
      type: 'Emergency',
      duration: 60,
      status: 'confirmed'
    }
  ]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed':
        return 'bg-success/10 text-success border-success/20';
      case 'pending':
        return 'bg-warning/10 text-warning border-warning/20';
      case 'cancelled':
        return 'bg-destructive/10 text-destructive border-destructive/20';
      default:
        return 'bg-muted/10 text-muted-foreground border-muted/20';
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'Emergency':
        return 'bg-destructive/10 text-destructive';
      case 'Initial Consultation':
        return 'bg-primary/10 text-primary';
      case 'Follow-up':
        return 'bg-accent/10 text-accent';
      case 'Routine Check':
        return 'bg-success/10 text-success';
      default:
        return 'bg-muted/10 text-muted-foreground';
    }
  };

  const formatTime = (time) => {
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  const getDayName = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { weekday: 'long' });
  };

  const getFormattedDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  const todaySchedule = schedule.filter(appointment => 
    appointment.date === selectedDate.toISOString().split('T')[0]
  );

  const upcomingSchedule = schedule.filter(appointment => 
    new Date(appointment.date) > selectedDate
  ).slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Schedule</h1>
          <p className="text-muted-foreground">Manage your appointments and schedule</p>
        </div>
        <Button
          variant="primary"
          iconName="PlusCircle"
          iconPosition="left"
          onClick={() => console.log('Add new appointment')}
        >
          New Appointment
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's Schedule */}
        <div className="lg:col-span-2">
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold">Today's Schedule</h2>
              <div className="text-sm text-muted-foreground">
                {getDayName(selectedDate.toISOString().split('T')[0])}, {getFormattedDate(selectedDate.toISOString().split('T')[0])}
              </div>
            </div>

            {todaySchedule.length > 0 ? (
              <div className="space-y-4">
                {todaySchedule.map((appointment) => (
                  <div
                    key={appointment.id}
                    className="border border-border rounded-lg p-4 hover:shadow-md transition-shadow"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex items-center space-x-4">
                        <div className="bg-primary/10 rounded-full p-3">
                          <Icon name="Clock" size={20} className="text-primary" />
                        </div>
                        <div>
                          <div className="font-semibold text-foreground">
                            {formatTime(appointment.time)}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {appointment.duration} minutes
                          </div>
                        </div>
                      </div>
                      <div className={`px-3 py-1 rounded-full border text-sm font-medium ${getStatusColor(appointment.status)}`}>
                        <span className="capitalize">{appointment.status}</span>
                      </div>
                    </div>

                    <div className="flex justify-between items-center">
                      <div>
                        <div className="font-medium text-foreground">{appointment.patientName}</div>
                        <div className="text-sm text-muted-foreground">
                          ID: {appointment.patientId}
                        </div>
                      </div>
                      <div className={`px-2 py-1 rounded text-xs font-medium ${getTypeColor(appointment.type)}`}>
                        {appointment.type}
                      </div>
                    </div>

                    <div className="flex justify-end space-x-2 mt-3">
                      <Button
                        variant="outline"
                        size="sm"
                        iconName="Eye"
                        iconPosition="left"
                        onClick={() => console.log('View appointment', appointment.id)}
                      >
                        View
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        iconName="Edit"
                        iconPosition="left"
                        onClick={() => console.log('Edit appointment', appointment.id)}
                      >
                        Edit
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Icon name="Calendar" size={48} className="text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">No Appointments Today</h3>
                <p className="text-muted-foreground">You have a free day! Consider adding some appointments.</p>
              </div>
            )}
          </div>
        </div>

        {/* Upcoming Schedule */}
        <div className="lg:col-span-1">
          <div className="bg-card border border-border rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-6">Upcoming</h2>
            
            {upcomingSchedule.length > 0 ? (
              <div className="space-y-4">
                {upcomingSchedule.map((appointment) => (
                  <div
                    key={appointment.id}
                    className="border border-border rounded-lg p-4 hover:shadow-md transition-shadow"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex items-center space-x-3">
                        <div className="bg-accent/10 rounded-full p-2">
                          <Icon name="Calendar" size={16} className="text-accent" />
                        </div>
                        <div>
                          <div className="font-medium text-foreground">
                            {formatTime(appointment.time)}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {getFormattedDate(appointment.date)}
                          </div>
                        </div>
                      </div>
                      <div className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(appointment.status)}`}>
                        <span className="capitalize">{appointment.status}</span>
                      </div>
                    </div>

                    <div className="flex justify-between items-center">
                      <div>
                        <div className="font-medium text-foreground">{appointment.patientName}</div>
                        <div className="text-sm text-muted-foreground">
                          {appointment.type}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Icon name="Calendar" size={32} className="text-muted-foreground mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">No upcoming appointments</p>
              </div>
            )}
          </div>

          {/* Quick Stats */}
          <div className="bg-card border border-border rounded-lg p-6 mt-6">
            <h3 className="font-semibold mb-4">This Week</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Total Appointments</span>
                <span className="font-semibold">12</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Confirmed</span>
                <span className="font-semibold text-success">10</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Pending</span>
                <span className="font-semibold text-warning">2</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Available Slots</span>
                <span className="font-semibold text-primary">8</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Schedule; 