import React from 'react';
import { X, CheckCircle2, Download, Share2 } from 'lucide-react';
import { Order } from '../types';

interface SuccessModalProps {
  order: Order | null;
  isOpen: boolean;
  onClose: () => void;
}

const SuccessModal: React.FC<SuccessModalProps> = ({ order, isOpen, onClose }) => {
  if (!isOpen || !order) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl text-center p-8">
        <div className="flex justify-end">
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
            <CheckCircle2 className="w-12 h-12 text-green-500" />
          </div>
        </div>

        <h3 className="text-2xl font-bold text-gray-900 mb-2">Order Successful!</h3>
        <p className="text-gray-600 mb-8">Your data is being processed and will be delivered shortly.</p>

        <div className="bg-gray-50 rounded-xl p-6 mb-8 text-left space-y-3">
          <div className="flex justify-between">
            <span className="text-gray-500">Order ID</span>
            <span className="font-mono font-bold text-indigo-600">{order.id}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Data Amount</span>
            <span className="font-semibold text-gray-900">{order.gb}GB</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Phone Number</span>
            <span className="font-semibold text-gray-900">{order.phoneNumber}</span>
          </div>
          <div className="flex justify-between pt-3 border-t border-gray-200">
            <span className="text-gray-900 font-bold">Total Paid</span>
            <span className="font-bold text-indigo-600">GH₵{order.totalAmount.toFixed(2)}</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => window.print()}
            className="flex items-center justify-center gap-2 py-3 px-4 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-colors"
          >
            <Download className="w-4 h-4" />
            Receipt
          </button>
          <button
            onClick={() => {
              // Simple share implementation
              const text = `My Order ID: ${order.id} for ${order.gb}GB data on DataSwift Ghana`;
              navigator.clipboard.writeText(text);
              alert('Order details copied to clipboard!');
            }}
            className="flex items-center justify-center gap-2 py-3 px-4 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition-colors"
          >
            <Share2 className="w-4 h-4" />
            Share
          </button>
        </div>

        <button
          onClick={onClose}
          className="w-full mt-4 py-3 text-gray-500 font-medium hover:text-gray-700 transition-colors"
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default SuccessModal;
