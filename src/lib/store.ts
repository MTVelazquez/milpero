import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AppState {
  selectedPlotId: string | null;
  theme: 'dark' | 'light';
  demoMode: boolean;
  operatorMode: boolean;
  filters: {
    crop?: string;
    status?: string;
    searchQuery?: string;
  };
  // Pricing preferences
  pricingCurrency: 'MXN' | 'USD';
  pricingPeriod: 'monthly' | 'annual';

  setSelectedPlotId: (id: string | null) => void;
  toggleTheme: () => void;
  setFilter: (key: string, value: string | undefined) => void;
  clearFilters: () => void;
  setDemoMode: (enabled: boolean) => void;
  toggleOperatorMode: () => void;
  setPricingCurrency: (currency: 'MXN' | 'USD') => void;
  setPricingPeriod: (period: 'monthly' | 'annual') => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      selectedPlotId: null,
      theme: 'dark',
      demoMode: true,
      operatorMode: false,
      filters: {},
      pricingCurrency: 'MXN',
      pricingPeriod: 'monthly',

      setSelectedPlotId: (id) => set({ selectedPlotId: id }),
      toggleTheme: () => set((state) => ({ theme: state.theme === 'dark' ? 'light' : 'dark' })),
      setFilter: (key, value) =>
        set((state) => ({
          filters: { ...state.filters, [key]: value }
        })),
      clearFilters: () => set({ filters: {} }),
      setDemoMode: (enabled) => set({ demoMode: enabled }),
      toggleOperatorMode: () => set((state) => ({ operatorMode: !state.operatorMode })),
      setPricingCurrency: (currency) => set({ pricingCurrency: currency }),
      setPricingPeriod: (period) => set({ pricingPeriod: period }),
    }),
    {
      name: 'smartgrow-storage',
      partialize: (state) => ({
        theme: state.theme,
        demoMode: state.demoMode,
        operatorMode: state.operatorMode,
        pricingCurrency: state.pricingCurrency,
        pricingPeriod: state.pricingPeriod,
      }),
    }
  )
);
