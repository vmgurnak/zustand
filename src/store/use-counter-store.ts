import { create, type StateCreator } from 'zustand';
import { createJSONStorage, persist, devtools } from 'zustand/middleware';

interface IActions {
  increment: () => void;
  decrement: () => void;
}

interface IinitialState {
  count: number;
  newCount: number;
}

interface ICounterState extends IinitialState, IActions {}

const initialState: IinitialState = {
  count: 0,
  newCount: 5,
};

// store
const counterStore: StateCreator<
  ICounterState,
  [['zustand/devtools', never], ['zustand/persist', unknown]]
> = (set) => ({
  ...initialState,
  increment: () =>
    set((state) => ({ count: state.count + 1 }), false, 'increment'),
  decrement: () =>
    set((state) => ({ count: state.count - 1 }), false, 'decrement'),
});

const useCounterStore = create<ICounterState>()(
  devtools(
    persist(counterStore, {
      name: 'counter-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        count: state.count,
      }),
    })
  )
);

//Selectors
export const useCount = () => useCounterStore((state) => state.count);
export const useIncrement = () => useCounterStore.getState().increment;
export const useDecrement = () => useCounterStore.getState().decrement;
