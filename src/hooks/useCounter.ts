import { useCounterStore } from '@/store/counterStore';

/**
 * Custom hook for counter logic
 * This demonstrates separation of logic from presentation (SOLID principle)
 */
export const useCounter = () => {
  const { count, increment, decrement, reset } = useCounterStore();

  return {
    count,
    increment,
    decrement,
    reset,
  };
};
