import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const BillingCalculator = ({ onGenerateReceipt, onProcessPayment }) => {
  const [selectedPatient, setSelectedPatient] = useState('');
  const [billingItems, setBillingItems] = useState([]);
  const [paymentMethod, setPaymentMethod] = useState('');
  const [insuranceCoverage, setInsuranceCoverage] = useState(0);
  const [discount, setDiscount] = useState(0);
  const [notes, setNotes] = useState('');
  const [totals, setTotals] = useState({
    subtotal: 0,
    tax: 0,
    insurance: 0,
    discount: 0,
    total: 0
  });

  const patientOptions = [
    { value: 'patient-1', label: 'John Doe - ID: 12345' },
    { value: 'patient-2', label: 'Jane Smith - ID: 12346' },
    { value: 'patient-3', label: 'Michael Johnson - ID: 12347' },
    { value: 'patient-4', label: 'Sarah Williams - ID: 12348' }
  ];

  const paymentMethodOptions = [
    { value: 'cash', label: 'Cash' },
    { value: 'credit-card', label: 'Credit Card' },
    { value: 'debit-card', label: 'Debit Card' },
    { value: 'insurance', label: 'Insurance Direct' },
    { value: 'check', label: 'Check' },
    { value: 'bank-transfer', label: 'Bank Transfer' }
  ];

  const serviceCategories = {
    consultation: {
      name: 'Consultation',
      items: [
        { id: 'general-consultation', name: 'General Consultation', price: 150.00 },
        { id: 'specialist-consultation', name: 'Specialist Consultation', price: 250.00 },
        { id: 'emergency-consultation', name: 'Emergency Consultation', price: 350.00 },
        { id: 'follow-up', name: 'Follow-up Visit', price: 100.00 }
      ]
    },
    room: {
      name: 'Room Charges',
      items: [
        { id: 'private-room', name: 'Private Room (per day)', price: 300.00 },
        { id: 'semi-private-room', name: 'Semi-Private Room (per day)', price: 200.00 },
        { id: 'icu', name: 'ICU (per day)', price: 800.00 },
        { id: 'emergency-room', name: 'Emergency Room', price: 500.00 }
      ]
    },
    operation: {
      name: 'Operations',
      items: [
        { id: 'minor-surgery', name: 'Minor Surgery', price: 1500.00 },
        { id: 'major-surgery', name: 'Major Surgery', price: 5000.00 },
        { id: 'cardiac-surgery', name: 'Cardiac Surgery', price: 15000.00 },
        { id: 'orthopedic-surgery', name: 'Orthopedic Surgery', price: 8000.00 }
      ]
    },
    medicine: {
      name: 'Medicines',
      items: [
        { id: 'antibiotics', name: 'Antibiotics Course', price: 50.00 },
        { id: 'pain-medication', name: 'Pain Medication', price: 30.00 },
        { id: 'cardiac-medication', name: 'Cardiac Medication', price: 120.00 },
        { id: 'insulin', name: 'Insulin (monthly)', price: 200.00 }
      ]
    },
    diagnostic: {
      name: 'Diagnostic Tests',
      items: [
        { id: 'blood-test', name: 'Blood Test Panel', price: 80.00 },
        { id: 'x-ray', name: 'X-Ray', price: 120.00 },
        { id: 'mri', name: 'MRI Scan', price: 800.00 },
        { id: 'ct-scan', name: 'CT Scan', price: 600.00 }
      ]
    }
  };

  const addBillingItem = (categoryKey, item) => {
    const newItem = {
      id: `${Date.now()}-${item.id}`,
      category: serviceCategories[categoryKey].name,
      name: item.name,
      price: item.price,
      quantity: 1
    };
    setBillingItems(prev => [...prev, newItem]);
  };

  const updateItemQuantity = (itemId, quantity) => {
    setBillingItems(prev => prev.map(item => 
      item.id === itemId ? { ...item, quantity: Math.max(1, quantity) } : item
    ));
  };

  const removeItem = (itemId) => {
    setBillingItems(prev => prev.filter(item => item.id !== itemId));
  };

  const calculateTotals = () => {
    const subtotal = billingItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.08; // 8% tax
    const insuranceAmount = subtotal * (insuranceCoverage / 100);
    const discountAmount = subtotal * (discount / 100);
    const total = subtotal + tax - insuranceAmount - discountAmount;

    setTotals({
      subtotal,
      tax,
      insurance: insuranceAmount,
      discount: discountAmount,
      total: Math.max(0, total)
    });
  };

  useEffect(() => {
    calculateTotals();
  }, [billingItems, insuranceCoverage, discount]);

  const handleProcessPayment = () => {
    if (!selectedPatient || !paymentMethod || billingItems.length === 0) {
      alert('Please select patient, payment method, and add billing items');
      return;
    }

    const paymentData = {
      patient: selectedPatient,
      items: billingItems,
      paymentMethod,
      totals,
      insuranceCoverage,
      discount,
      notes,
      timestamp: new Date().toISOString()
    };

    onProcessPayment(paymentData);
  };

  const handleGenerateReceipt = () => {
    if (billingItems.length === 0) {
      alert('Please add billing items before generating receipt');
      return;
    }

    const receiptData = {
      patient: selectedPatient,
      items: billingItems,
      totals,
      timestamp: new Date().toISOString()
    };

    onGenerateReceipt(receiptData);
  };

  return (
    <div className="bg-card rounded-lg border border-border shadow-clinical h-full flex flex-col">
      <div className="p-6 border-b border-border">
        <h2 className="text-lg font-semibold text-foreground mb-4">Billing Calculator</h2>
        
        <div className="space-y-4">
          <Select
            label="Select Patient"
            options={patientOptions}
            value={selectedPatient}
            onChange={setSelectedPatient}
            placeholder="Choose patient"
            required
          />
          
          <Select
            label="Payment Method"
            options={paymentMethodOptions}
            value={paymentMethod}
            onChange={setPaymentMethod}
            placeholder="Select payment method"
            required
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {/* Service Categories */}
        <div className="p-6 border-b border-border">
          <h3 className="text-md font-medium text-foreground mb-4">Add Services</h3>
          <div className="space-y-4">
            {Object.entries(serviceCategories).map(([categoryKey, category]) => (
              <div key={categoryKey} className="border border-border rounded-lg p-4">
                <h4 className="font-medium text-foreground mb-3">{category.name}</h4>
                <div className="grid grid-cols-1 gap-2">
                  {category.items.map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-2 hover:bg-muted rounded-md">
                      <div>
                        <p className="text-sm font-medium text-foreground">{item.name}</p>
                        <p className="text-sm text-muted-foreground">${item.price.toFixed(2)}</p>
                      </div>
                      <Button
                        size="xs"
                        onClick={() => addBillingItem(categoryKey, item)}
                        iconName="Plus"
                        iconSize={12}
                      >
                        Add
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Billing Items */}
        <div className="p-6 border-b border-border">
          <h3 className="text-md font-medium text-foreground mb-4">Billing Items</h3>
          {billingItems.length === 0 ? (
            <div className="text-center py-8">
              <Icon name="Receipt" size={48} className="text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No items added yet</p>
            </div>
          ) : (
            <div className="space-y-3">
              {billingItems.map((item) => (
                <div key={item.id} className="flex items-center justify-between p-3 border border-border rounded-lg">
                  <div className="flex-1">
                    <p className="font-medium text-foreground">{item.name}</p>
                    <p className="text-sm text-muted-foreground">{item.category}</p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center space-x-2">
                      <Button
                        size="xs"
                        variant="outline"
                        onClick={() => updateItemQuantity(item.id, item.quantity - 1)}
                        iconName="Minus"
                        iconSize={12}
                      />
                      <span className="w-8 text-center text-sm">{item.quantity}</span>
                      <Button
                        size="xs"
                        variant="outline"
                        onClick={() => updateItemQuantity(item.id, item.quantity + 1)}
                        iconName="Plus"
                        iconSize={12}
                      />
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-foreground">${(item.price * item.quantity).toFixed(2)}</p>
                      <p className="text-sm text-muted-foreground">${item.price.toFixed(2)} each</p>
                    </div>
                    <Button
                      size="xs"
                      variant="ghost"
                      onClick={() => removeItem(item.id)}
                      iconName="Trash2"
                      iconSize={12}
                      className="text-error hover:text-error"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Adjustments */}
        <div className="p-6 border-b border-border">
          <h3 className="text-md font-medium text-foreground mb-4">Adjustments</h3>
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Insurance Coverage (%)"
              type="number"
              min="0"
              max="100"
              value={insuranceCoverage}
              onChange={(e) => setInsuranceCoverage(Number(e.target.value))}
              placeholder="0"
            />
            <Input
              label="Discount (%)"
              type="number"
              min="0"
              max="100"
              value={discount}
              onChange={(e) => setDiscount(Number(e.target.value))}
              placeholder="0"
            />
          </div>
          <Input
            label="Notes"
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Additional notes or comments"
            className="mt-4"
          />
        </div>

        {/* Totals */}
        <div className="p-6">
          <h3 className="text-md font-medium text-foreground mb-4">Payment Summary</h3>
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subtotal:</span>
              <span className="text-foreground">${totals.subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Tax (8%):</span>
              <span className="text-foreground">${totals.tax.toFixed(2)}</span>
            </div>
            {totals.insurance > 0 && (
              <div className="flex justify-between text-sm">
                <span className="text-success">Insurance Coverage:</span>
                <span className="text-success">-${totals.insurance.toFixed(2)}</span>
              </div>
            )}
            {totals.discount > 0 && (
              <div className="flex justify-between text-sm">
                <span className="text-success">Discount:</span>
                <span className="text-success">-${totals.discount.toFixed(2)}</span>
              </div>
            )}
            <div className="border-t border-border pt-3">
              <div className="flex justify-between text-lg font-semibold">
                <span className="text-foreground">Total:</span>
                <span className="text-foreground">${totals.total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div className="flex space-x-3 mt-6">
            <Button
              variant="default"
              onClick={handleProcessPayment}
              iconName="CreditCard"
              iconPosition="left"
              iconSize={16}
              disabled={!selectedPatient || !paymentMethod || billingItems.length === 0}
            >
              Process Payment
            </Button>
            <Button
              variant="outline"
              onClick={handleGenerateReceipt}
              iconName="FileText"
              iconPosition="left"
              iconSize={16}
              disabled={billingItems.length === 0}
            >
              Generate Receipt
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BillingCalculator;