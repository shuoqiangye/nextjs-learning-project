import { create } from 'zustand'

// Zustand State 接口
interface CounterState {
  count: number
  increment: () => void
  decrement: () => void
  incrementByAmount: (amount: number) => void
  reset: () => void
}

// Zustand Store
export const useCounterStore = create<CounterState>((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 })),
  decrement: () => set((state) => ({ count: state.count - 1 })),
  incrementByAmount: (amount: number) =>
    set((state) => ({ count: state.count + amount })),
  reset: () => set({ count: 0 }),
}))
