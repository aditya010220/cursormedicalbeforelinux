import React from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const QueueFilters = ({ filters, onFilterChange, activeCount }) => {
  const filterOptions = [
    { id: 'all', label: 'All Cases', icon: 'List' },
    { id: 'immediate', label: 'Immediate', icon: 'AlertTriangle', color: 'text-error' },
    { id: '1-hour', label: '1 Hour', icon: 'Clock', color: 'text-warning' },
    { id: '3-hour', label: '3 Hour', icon: 'Timer', color: 'text-amber-500' },
    { id: 'scheduled', label: 'Scheduled', icon: 'Calendar', color: 'text-primary' }
  ];

  const procedureTypes = [
    'Cardiac Surgery',
    'Orthopedic Surgery',
    'Neurosurgery',
    'General Surgery',
    'Plastic Surgery',
    'Vascular Surgery'
  ];

  const surgeons = [
    'Dr. Sarah Johnson',
    'Dr. Michael Chen',
    'Dr. Emily Rodriguez',
    'Dr. David Kim',
    'Dr. Lisa Anderson'
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-4 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-foreground">Queue Filters</h3>
        <div className="flex items-center space-x-2">
          <Icon name="Filter" size={16} className="text-muted-foreground" />
          <span className="text-sm text-muted-foreground">
            {activeCount} active {activeCount === 1 ? 'case' : 'cases'}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Urgency Filter */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Urgency Level</label>
          <div className="flex flex-wrap gap-2">
            {filterOptions.map((option) => (
              <Button
                key={option.id}
                variant={filters.urgency === option.id ? 'default' : 'outline'}
                size="sm"
                onClick={() => onFilterChange('urgency', option.id)}
                className={`text-sm ${option.color || ''}`}
              >
                <Icon name={option.icon} size={14} className="mr-1" />
                {option.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Procedure Type Filter */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Procedure Type</label>
          <select
            value={filters.procedureType}
            onChange={(e) => onFilterChange('procedureType', e.target.value)}
            className="w-full p-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="">All Procedures</option>
            {procedureTypes.map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>

        {/* Surgeon Filter */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Surgeon</label>
          <select
            value={filters.surgeon}
            onChange={(e) => onFilterChange('surgeon', e.target.value)}
            className="w-full p-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="">All Surgeons</option>
            {surgeons.map((surgeon) => (
              <option key={surgeon} value={surgeon}>{surgeon}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onFilterChange('reset')}
          iconName="RotateCcw"
          iconPosition="left"
          iconSize={14}
        >
          Reset Filters
        </Button>
        
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            iconName="Download"
            iconPosition="left"
            iconSize={14}
          >
            Export
          </Button>
          <Button
            variant="outline"
            size="sm"
            iconName="RefreshCw"
            iconPosition="left"
            iconSize={14}
          >
            Refresh
          </Button>
        </div>
      </div>
    </div>
  );
};

export default QueueFilters;