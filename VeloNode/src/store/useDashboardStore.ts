import { create } from 'zustand';

interface DashboardState {
  filter: '24h' | '7d' | '30d' | '90d';
  setFilter: (value: DashboardState['filter']) => void;
}

export const useDashboardStore = create<DashboardState>((set) => ({
  filter: '24h',
  setFilter: (value) => set({ filter: value })
}));
