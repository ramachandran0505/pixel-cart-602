import React, { useState } from 'react';
import * as Icons from 'lucide-react';

const PaymentForm = ({ paymentMethod, onSubmit, isProcessing }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    zipCode: '',
    cardNumber: '',
    expiryDate: '',
    cvv: ''
  });
  const [errors, setErrors] = useState({});

  const UserIcon = Icons?.User || Icons.HelpCircle;
  const MailIcon = Icons?.Mail || Icons.HelpCircle;
  const PhoneIcon = Icons?.Phone || Icons.HelpCircle;
  const MapPinIcon = Icons?.MapPin || Icons.HelpCircle;
  const CreditCardIcon = Icons?.CreditCard || Icons.HelpCircle;
  const CalendarIcon = Icons?.Calendar || Icons.HelpCircle;
  const LockIcon = Icons?.Lock || Icons.HelpCircle;
  const LoaderIcon = Icons?.Loader2 || Icons.HelpCircle;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name) newErrors.name = 'Name is required';
    if (!formData.email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
    if (!formData.phone) newErrors.phone = 'Phone is required';
    if (!formData.address) newErrors.address = 'Address is required';
    if (!formData.city) newErrors.city = 'City is required';
    if (!formData.zipCode) newErrors.zipCode = 'ZIP code is required';
    
    if (paymentMethod === 'card') {
      if (!formData.cardNumber) newErrors.cardNumber = 'Card number is required';
      else if (formData.cardNumber.replace(/\s/g, '').length !== 16) newErrors.cardNumber = 'Invalid card number';
      if (!formData.expiryDate) newErrors.expiryDate = 'Expiry date is required';
      if (!formData.cvv) newErrors.cvv = 'CVV is required';
      else if (formData.cvv.length !== 3) newErrors.cvv = 'Invalid CVV';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  const formatCardNumber = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      return parts.join(' ');
    } else {
      return v;
    }
  };

  const formatExpiryDate = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      return v.substring(0, 2) + '/' + v.substring(2, 4);
    }
    return v;
  };

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10">
      <h2 className="text-xl font-semibold text-white mb-6">Payment Details</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-white/80 text-sm font-medium mb-2">Full Name</label>
            <div className="relative">
              <UserIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/40" />
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={`w-full pl-10 pr-4 py-3 bg-white/10 backdrop-blur-sm text-white rounded-xl border transition-all ${
                  errors.name ? 'border-red-500' : 'border-white/20 focus:border-purple-400'
                } focus:outline-none focus:ring-2 focus:ring-purple-400/20`}
                placeholder="John Doe"
              />
            </div>
            {errors.name && <p className="mt-1 text-red-400 text-sm">{errors.name}</p>}
          </div>
          
          <div>
            <label className="block text-white/80 text-sm font-medium mb-2">Email</label>
            <div className="relative">
              <MailIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/40" />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={`w-full pl-10 pr-4 py-3 bg-white/10 backdrop-blur-sm text-white rounded-xl border transition-all ${
                  errors.email ? 'border-red-500' : 'border-white/20 focus:border-purple-400'
                } focus:outline-none focus:ring-2 focus:ring-purple-400/20`}
                placeholder="john@example.com"
              />
            </div>
            {errors.email && <p className="mt-1 text-red-400 text-sm">{errors.email}</p>}
          </div>
        </div>
        
        <div>
          <label className="block text-white/80 text-sm font-medium mb-2">Phone</label>
          <div className="relative">
            <PhoneIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/40" />
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className={`w-full pl-10 pr-4 py-3 bg-white/10 backdrop-blur-sm text-white rounded-xl border transition-all ${
                errors.phone ? 'border-red-500' : 'border-white/20 focus:border-purple-400'
              } focus:outline-none focus:ring-2 focus:ring-purple-400/20`}
              placeholder="+1 (555) 123-4567"
            />
          </div>
          {errors.phone && <p className="mt-1 text-red-400 text-sm">{errors.phone}</p>}
        </div>
        
        <div>
          <label className="block text-white/80 text-sm font-medium mb-2">Address</label>
          <div className="relative">
            <MapPinIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/40" />
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              className={`w-full pl-10 pr-4 py-3 bg-white/10 backdrop-blur-sm text-white rounded-xl border transition-all ${
                errors.address ? 'border-red-500' : 'border-white/20 focus:border-purple-400'
              } focus:outline-none focus:ring-2 focus:ring-purple-400/20`}
              placeholder="123 Main Street"
            />
          </div>
          {errors.address && <p className="mt-1 text-red-400 text-sm">{errors.address}</p>}
        </div>
        
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-white/80 text-sm font-medium mb-2">City</label>
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              className={`w-full px-4 py-3 bg-white/10 backdrop-blur-sm text-white rounded-xl border transition-all ${
                errors.city ? 'border-red-500' : 'border-white/20 focus:border-purple-400'
              } focus:outline-none focus:ring-2 focus:ring-purple-400/20`}
              placeholder="New York"
            />
            {errors.city && <p className="mt-1 text-red-400 text-sm">{errors.city}</p>}
          </div>
          
          <div>
            <label className="block text-white/80 text-sm font-medium mb-2">ZIP Code</label>
            <input
              type="text"
              name="zipCode"
              value={formData.zipCode}
              onChange={handleChange}
              className={`w-full px-4 py-3 bg-white/10 backdrop-blur-sm text-white rounded-xl border transition-all ${
                errors.zipCode ? 'border-red-500' : 'border-white/20 focus:border-purple-400'
              } focus:outline-none focus:ring-2 focus:ring-purple-400/20`}
              placeholder="10001"
            />
            {errors.zipCode && <p className="mt-1 text-red-400 text-sm">{errors.zipCode}</p>}
          </div>
        </div>
        
        {paymentMethod === 'card' && (
          <div className="space-y-4 pt-4 border-t border-white/10">
            <div>
              <label className="block text-white/80 text-sm font-medium mb-2">Card Number</label>
              <div className="relative">
                <CreditCardIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/40" />
                <input
                  type="text"
                  name="cardNumber"
                  value={formData.cardNumber}
                  onChange={(e) => setFormData(prev => ({ ...prev, cardNumber: formatCardNumber(e.target.value) }))}
                  className={`w-full pl-10 pr-4 py-3 bg-white/10 backdrop-blur-sm text-white rounded-xl border transition-all ${
                    errors.cardNumber ? 'border-red-500' : 'border-white/20 focus:border-purple-400'
                  } focus:outline-none focus:ring-2 focus:ring-purple-400/20`}
                  placeholder="1234 5678 9012 3456"
                  maxLength="19"
                />
              </div>
              {errors.cardNumber && <p className="mt-1 text-red-400 text-sm">{errors.cardNumber}</p>}
            </div>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">Expiry Date</label>
                <div className="relative">
                  <CalendarIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/40" />
                  <input
                    type="text"
                    name="expiryDate"
                    value={formData.expiryDate}
                    onChange={(e) => setFormData(prev => ({ ...prev, expiryDate: formatExpiryDate(e.target.value) }))}
                    className={`w-full pl-10 pr-4 py-3 bg-white/10 backdrop-blur-sm text-white rounded-xl border transition-all ${
                      errors.expiryDate ? 'border-red-500' : 'border-white/20 focus:border-purple-400'
                    } focus:outline-none focus:ring-2 focus:ring-purple-400/20`}
                    placeholder="MM/YY"
                    maxLength="5"
                  />
                </div>
                {errors.expiryDate && <p className="mt-1 text-red-400 text-sm">{errors.expiryDate}</p>}
              </div>
              
              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">CVV</label>
                <div className="relative">
                  <LockIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/40" />
                  <input
                    type="text"
                    name="cvv"
                    value={formData.cvv}
                    onChange={handleChange}
                    className={`w-full pl-10 pr-4 py-3 bg-white/10 backdrop-blur-sm text-white rounded-xl border transition-all ${
                      errors.cvv ? 'border-red-500' : 'border-white/20 focus:border-purple-400'
                    } focus:outline-none focus:ring-2 focus:ring-purple-400/20`}
                    placeholder="123"
                    maxLength="3"
                  />
                </div>
                {errors.cvv && <p className="mt-1 text-red-400 text-sm">{errors.cvv}</p>}
              </div>
            </div>
          </div>
        )}
        
        <button
          type="submit"
          disabled={isProcessing}
          className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-xl hover:from-purple-600 hover:to-pink-600 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center space-x-2"
        >
          {isProcessing ? (
            <>
              <LoaderIcon className="w-5 h-5 animate-spin" />
              <span>Processing...</span>
            </>
          ) : (
            <span>Complete Order</span>
          )}
        </button>
      </form>
    </div>
  );
};

export default PaymentForm;