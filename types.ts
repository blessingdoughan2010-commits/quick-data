export type DataPlan = {
  id: string;
  gb: number;
  price: number;
};

export type Order = {
  id: string;
  planId: string;
  gb: number;
  price: number;
  phoneNumber: string;
  timestamp: number;
  totalAmount: number;
};

export type View = 'home' | 'admin';
