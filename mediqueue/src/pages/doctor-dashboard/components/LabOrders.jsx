import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const LabOrders = () => {
  const [labOrders] = useState([
    {
      id: 1,
      patientName: 'John Doe',
      patientId: 'P001',
      date: '2024-01-15',
      status: 'pending',
      tests: [
        { name: 'Complete Blood Count', code: 'CBC', priority: 'routine' },
        { name: 'Blood Glucose', code: 'GLU', priority: 'urgent' }
      ],
      notes: 'Fasting required for glucose test'
    },
    {
      id: 2,
      patientName: 'Jane Smith',
      patientId: 'P002',
      date: '2024-01-14',
      status: 'completed',
      tests: [
        { name: 'Lipid Panel', code: 'LIPID', priority: 'routine' }
      ],
      notes: 'Results available in patient portal'
    }
  ]);

  const [showNewForm, setShowNewForm] = useState(false);
  const [newOrder, setNewOrder] = useState({
    patientName: '',
    patientId: '',
    tests: [{ name: '', code: '', priority: 'routine' }],
    notes: ''
  });

  const availableTests = [
    { name: 'Complete Blood Count', code: 'CBC' },
    { name: 'Blood Glucose', code: 'GLU' },
    { name: 'Lipid Panel', code: 'LIPID' },
    { name: 'Liver Function Tests', code: 'LFT' },
    { name: 'Kidney Function Tests', code: 'KFT' },
    { name: 'Thyroid Function Tests', code: 'TFT' },
    { name: 'Urinalysis', code: 'UA' },
    { name: 'Electrocardiogram', code: 'ECG' }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'bg-warning/10 text-warning border-warning/20';
      case 'in-progress':
        return 'bg-primary/10 text-primary border-primary/20';
      case 'completed':
        return 'bg-success/10 text-success border-success/20';
      case 'cancelled':
        return 'bg-destructive/10 text-destructive border-destructive/20';
      default:
        return 'bg-muted/10 text-muted-foreground border-muted/20';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'urgent':
        return 'bg-destructive/10 text-destructive';
      case 'routine':
        return 'bg-primary/10 text-primary';
      case 'stat':
        return 'bg-warning/10 text-warning';
      default:
        return 'bg-muted/10 text-muted-foreground';
    }
  };

  const addTest = () => {
    setNewOrder(prev => ({
      ...prev,
      tests: [...prev.tests, { name: '', code: '', priority: 'routine' }]
    }));
  };

  const removeTest = (index) => {
    setNewOrder(prev => ({
      ...prev,
      tests: prev.tests.filter((_, i) => i !== index)
    }));
  };

  const updateTest = (index, field, value) => {
    setNewOrder(prev => ({
      ...prev,
      tests: prev.tests.map((test, i) => 
        i === index ? { ...test, [field]: value } : test
      )
    }));
  };

  const handleSubmit = () => {
    console.log('New lab order:', newOrder);
    setShowNewForm(false);
    setNewOrder({
      patientName: '',
      patientId: '',
      tests: [{ name: '', code: '', priority: 'routine' }],
      notes: ''
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Lab Orders</h1>
          <p className="text-muted-foreground">Order and review laboratory tests</p>
        </div>
        <Button
          variant="primary"
          iconName="PlusCircle"
          iconPosition="left"
          onClick={() => setShowNewForm(true)}
        >
          New Lab Order
        </Button>
      </div>

      {/* New Lab Order Form */}
      {showNewForm && (
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold">New Lab Order</h2>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowNewForm(false)}
            >
              Cancel
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <Input
              label="Patient Name"
              placeholder="Enter patient name"
              value={newOrder.patientName}
              onChange={(e) => setNewOrder(prev => ({ ...prev, patientName: e.target.value }))}
            />
            <Input
              label="Patient ID"
              placeholder="Enter patient ID"
              value={newOrder.patientId}
              onChange={(e) => setNewOrder(prev => ({ ...prev, patientId: e.target.value }))}
            />
          </div>

          <div className="mb-6">
            <h3 className="font-semibold mb-4">Tests</h3>
            <div className="space-y-4">
              {newOrder.tests.map((test, index) => (
                <div key={index} className="border border-border rounded-lg p-4">
                  <div className="flex justify-between items-center mb-4">
                    <h4 className="font-medium">Test {index + 1}</h4>
                    {newOrder.tests.length > 1 && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => removeTest(index)}
                        iconName="Trash2"
                      >
                        Remove
                      </Button>
                    )}
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Select
                      placeholder="Select test"
                      value={test.name}
                      onChange={(value) => {
                        const selectedTest = availableTests.find(t => t.name === value);
                        updateTest(index, 'name', value);
                        updateTest(index, 'code', selectedTest?.code || '');
                      }}
                    >
                      {availableTests.map((testOption) => (
                        <option key={testOption.code} value={testOption.name}>
                          {testOption.name}
                        </option>
                      ))}
                    </Select>
                    <Input
                      placeholder="Test code"
                      value={test.code}
                      onChange={(e) => updateTest(index, 'code', e.target.value)}
                      readOnly
                    />
                    <Select
                      placeholder="Priority"
                      value={test.priority}
                      onChange={(value) => updateTest(index, 'priority', value)}
                    >
                      <option value="routine">Routine</option>
                      <option value="urgent">Urgent</option>
                      <option value="stat">Stat</option>
                    </Select>
                  </div>
                </div>
              ))}
              <Button
                variant="outline"
                onClick={addTest}
                iconName="Plus"
                iconPosition="left"
              >
                Add Test
              </Button>
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium mb-2">Notes</label>
            <textarea
              className="w-full p-3 border border-border rounded-lg bg-background text-foreground resize-none"
              rows={3}
              placeholder="Enter order notes..."
              value={newOrder.notes}
              onChange={(e) => setNewOrder(prev => ({ ...prev, notes: e.target.value }))}
            />
          </div>

          <div className="flex justify-end space-x-2">
            <Button
              variant="outline"
              onClick={() => setShowNewForm(false)}
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              onClick={handleSubmit}
              iconName="Save"
              iconPosition="left"
            >
              Save Order
            </Button>
          </div>
        </div>
      )}

      {/* Lab Orders List */}
      <div className="space-y-4">
        {labOrders.map((order) => (
          <div
            key={order.id}
            className="bg-card border border-border rounded-lg p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center space-x-4">
                <div className="bg-primary/10 rounded-full p-3">
                  <Icon name="TestTube" size={24} className="text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">
                    {order.patientName}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    ID: {order.patientId} • {order.date}
                  </p>
                </div>
              </div>
              <div className={`px-3 py-1 rounded-full border text-sm font-medium ${getStatusColor(order.status)}`}>
                <span className="capitalize">{order.status}</span>
              </div>
            </div>

            <div className="space-y-3 mb-4">
              {order.tests.map((test, index) => (
                <div key={index} className="bg-muted/30 rounded-lg p-3">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="font-medium text-foreground">{test.name}</div>
                      <div className="text-sm text-muted-foreground">
                        Code: {test.code}
                      </div>
                    </div>
                    <div className={`px-2 py-1 rounded text-xs font-medium ${getPriorityColor(test.priority)}`}>
                      {test.priority.toUpperCase()}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {order.notes && (
              <div className="bg-muted/30 rounded-lg p-3 mb-4">
                <p className="text-sm text-muted-foreground">{order.notes}</p>
              </div>
            )}

            <div className="flex justify-end space-x-2">
              <Button
                variant="outline"
                size="sm"
                iconName="Eye"
                iconPosition="left"
                onClick={() => console.log('View order', order.id)}
              >
                View Details
              </Button>
              {order.status === 'completed' && (
                <Button
                  variant="outline"
                  size="sm"
                  iconName="FileText"
                  iconPosition="left"
                  onClick={() => console.log('View results', order.id)}
                >
                  View Results
                </Button>
              )}
              {order.status === 'pending' && (
                <Button
                  variant="primary"
                  size="sm"
                  iconName="Edit"
                  iconPosition="left"
                  onClick={() => console.log('Edit order', order.id)}
                >
                  Edit
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LabOrders; 