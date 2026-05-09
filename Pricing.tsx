import React from 'react';
import { motion } from 'framer-motion';
import { Check, Smartphone, MoreHorizontal } from 'lucide-react';
import { DataPlan } from '../types';

interface PricingProps {
  plans: DataPlan[];
  onSelectPlan: (plan: DataPlan) => void;
}

const Pricing: React.FC<PricingProps> = ({ plans, onSelectPlan }) => {
  return (
    <div id="pricing" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Choose Your Data Plan</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Simple, transparent pricing for all your internet needs. No hidden fees, just pure data.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col"
            >
              <div className="p-8">
                <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center mb-6">
                  <Smartphone className="w-6 h-6 text-indigo-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{plan.gb}GB Plan</h3>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-4xl font-bold text-gray-900">GH₵{plan.price.toFixed(2)}</span>
                  <span className="text-gray-500">/bundle</span>
                </div>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-center gap-3 text-gray-600">
                    <Check className="w-5 h-5 text-green-500" />
                    <span>Instant activation</span>
                  </li>
                  <li className="flex items-center gap-3 text-gray-600">
                    <Check className="w-5 h-5 text-green-500" />
                    <span>High speed connection</span>
                  </li>
                  <li className="flex items-center gap-3 text-gray-600">
                    <Check className="w-5 h-5 text-green-500" />
                    <span>Works on all networks</span>
                  </li>
                </ul>
              </div>
              <div className="mt-auto p-8 pt-0">
                <button
                  onClick={() => onSelectPlan(plan)}
                  className="w-full py-3 px-6 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition-colors"
                >
                  Select Plan
                </button>
              </div>
            </motion.div>
          ))}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-2xl shadow-xl overflow-hidden flex flex-col text-white"
          >
            <div className="p-8">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-6">
                <MoreHorizontal className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">Custom/Bulk Data</h3>
              <p className="text-indigo-100 mb-6">Need more than 4GB? We've got you covered.</p>
              <p className="text-3xl font-bold mb-8">Contact Us</p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3 text-indigo-100">
                  <Check className="w-5 h-5 text-indigo-300" />
                  <span>Customized bundles</span>
                </li>
                <li className="flex items-center gap-3 text-indigo-100">
                  <Check className="w-5 h-5 text-indigo-300" />
                  <span>Enterprise solutions</span>
                </li>
                <li className="flex items-center gap-3 text-indigo-100">
                  <Check className="w-5 h-5 text-indigo-300" />
                  <span>Special discounts</span>
                </li>
              </ul>
            </div>
            <div className="mt-auto p-8 pt-0">
              <button
                onClick={() => onSelectPlan({ id: 'custom', gb: 10, price: 0 })} // Using 0 price to trigger custom logic in App
                className="w-full py-3 px-6 bg-white text-indigo-600 rounded-xl font-semibold hover:bg-indigo-50 transition-colors"
              >
                WhatsApp Us
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
