import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Pricing from './components/Pricing';
import OrderModal from './components/OrderModal';
import SuccessModal from './components/SuccessModal';
import AdminDashboard from './components/AdminDashboard';
import { DataPlan, Order, View } from './types';

const DATA_PLANS: DataPlan[] = [
  { id: 'plan-2gb', gb: 2, price: 11 },
  { id: 'plan-3gb', gb: 3, price: 16 },
  { id: 'plan-4gb', gb: 4, price: 21 },
];

const WHATSAPP_NUMBER = '233534337934';

const App: React.FC = () => {
  const [view, setView] = useState<View>('home');
  const [selectedPlan, setSelectedPlan] = useState<DataPlan | null>(null);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [lastOrder, setLastOrder] = useState<Order | null>(null);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [orders, setOrders] = useState<Order[]>([]);

  // Load orders from localStorage on mount
  useEffect(() => {
    const savedOrders = localStorage.getItem('dataswift_orders');
    if (savedOrders) {
      try {
        setOrders(JSON.parse(savedOrders));
      } catch (e) {
        console.error('Failed to parse orders from localStorage', e);
      }
    }
  }, []);

  // Save orders to localStorage when they change
  useEffect(() => {
    localStorage.setItem('dataswift_orders', JSON.stringify(orders));
  }, [orders]);

  const handleSelectPlan = (plan: DataPlan) => {
    if (plan.id === 'custom') {
      // Redirect to WhatsApp for bulk orders (> 4GB)
      const message = encodeURIComponent('Hello, I want to order more than 4GB of data. Please help me.');
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
      return;
    }
    setSelectedPlan(plan);
    setIsOrderModalOpen(true);
  };

  const handleOrderSubmit = (phoneNumber: string) => {
    if (!selectedPlan) return;

    const serviceFee = 1;
    const newOrder: Order = {
      id: `ORD-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      planId: selectedPlan.id,
      gb: selectedPlan.gb,
      price: selectedPlan.price,
      phoneNumber,
      timestamp: Date.now(),
      totalAmount: selectedPlan.price + serviceFee,
    };

    // Prepare WhatsApp message with order details
    const message = encodeURIComponent(
      `🚀 *New Data Order!*\n\n` +
      `🆔 *Order ID:* ${newOrder.id}\n` +
      `📦 *Data:* ${newOrder.gb}GB\n` +
      `💰 *Amount:* GH₵${newOrder.totalAmount.toFixed(2)}\n` +
      `📱 *Customer Phone:* ${phoneNumber}`
    );

    // Open WhatsApp
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');

    setOrders((prevOrders) => [newOrder, ...prevOrders]);
    setLastOrder(newOrder);
    setIsSuccessModalOpen(true);
    setIsOrderModalOpen(false);
    setSelectedPlan(null);
  };

  const scrollToPricing = () => {
    const element = document.getElementById('pricing');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">
      <Navbar currentView={view} setView={setView} />

      <main>
        {view === 'home' ? (
          <>
            <Hero onGetStarted={scrollToPricing} />
            <Pricing plans={DATA_PLANS} onSelectPlan={handleSelectPlan} />
            
            {/* Simple Footer */}
            <footer className="bg-gray-50 py-12 border-t border-gray-100">
              <div className="max-w-7xl mx-auto px-4 text-center">
                <div className="flex items-center justify-center gap-2 mb-4">
                  <div className="bg-indigo-600 p-1.5 rounded-lg">
                    <div className="w-4 h-4 bg-white rounded-sm" />
                  </div>
                  <span className="text-lg font-bold text-gray-900">DataSwift Ghana</span>
                </div>
                <p className="text-gray-500 text-sm">
                  &copy; {new Date().getFullYear()} DataSwift Ghana. All rights reserved.
                </p>
                <p className="text-gray-400 text-xs mt-2">
                  Fast, reliable, and affordable mobile data.
                </p>
              </div>
            </footer>
          </>
        ) : (
          <AdminDashboard orders={orders} />
        )}
      </main>

      <OrderModal
        plan={selectedPlan || DATA_PLANS[0]}
        isOpen={isOrderModalOpen}
        onClose={() => setIsOrderModalOpen(false)}
        onSubmit={handleOrderSubmit}
      />

      <SuccessModal
        order={lastOrder}
        isOpen={isSuccessModalOpen}
        onClose={() => setIsSuccessModalOpen(false)}
      />
    </div>
  );
};

export default App;
