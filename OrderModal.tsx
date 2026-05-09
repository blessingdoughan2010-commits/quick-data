import React, { useState } from 'react';
import { X, Phone, CreditCard } from 'lucide-react';
import { DataPlan } from '../types';

interface OrderModalProps {
  plan: DataPlan;
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (phoneNumber: string) => void;
}

const OrderModal: React.FC<OrderModalProps> = ({ plan, isOpen, onClose, onSubmit }) => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneNumber.match(/^\+?233\d{8,9}$/)) {
      setError('Please enter a valid Ghana phone number (e.g., +233XXXXXXXXX)');
      return;
    }
    setError('');
    onSubmit(phoneNumber);
  };

  const serviceFee = 1;
  const total = plan.price + serviceFee;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl">
        <div className="flex justify-between items-center p-6 border-b">
          <h3 className="text-xl font-bold text-gray-900">Complete Your Order</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Selected Plan
            </label>
            <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
              <div className="flex justify-between items-center">
                <span className="font-semibold text-gray-900">{plan.gb}GB Bundle</span>
                <span className="font-bold text-indigo-600">GH₵{plan.price.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Phone Number for Delivery
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Phone className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="tel"
                required
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                className={`block w-full pl-10 pr-3 py-3 border ${
                  error ? 'border-red-500' : 'border-gray-300'
                } rounded-xl leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm`}
                placeholder="+233XXXXXXXXX"
              />
            </div>
            {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
          </div>

          <div className="space-y-2 mb-8">
            <div className="flex justify-between text-sm text-gray-600">
              <span>Plan Price</span>
              <span>GH₵{plan.price.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm text-gray-600">
              <span>Service Fee</span>
              <span>GH₵{serviceFee.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-lg font-bold text-gray-900 pt-2 border-t">
              <span>Total Amount</span>
              <span>GH₵{total.toFixed(2)}</span>
            </div>
          </div>

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 py-4 bg-indigo-600 text-white rounded-xl font-bold text-lg hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200"
          >
            <CreditCard className="w-5 h-5" />
            Pay Now
          </button>
        </form>
      </div>
    </div>
  );
};

export default OrderModal;
