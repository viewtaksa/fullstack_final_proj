import { create } from 'zustand';

const useOfflineStore = create((set, get) => ({
  // Offline Queue
  queue: [],
  isOnline: typeof window !== 'undefined' ? navigator.onLine : true,

  // Initialize offline detection
  initializeOfflineSync: () => {
    if (typeof window === 'undefined') return;

    // Load queue from localStorage
    const savedQueue = localStorage.getItem(
      process.env.NEXT_PUBLIC_OFFLINE_QUEUE_KEY || 'simpletarot_offline_queue'
    );
    if (savedQueue) {
      try {
        set({ queue: JSON.parse(savedQueue) });
      } catch (error) {
        console.error('Failed to load offline queue:', error);
      }
    }

    // Listen for online/offline events
    const handleOnline = () => {
      set({ isOnline: true });
      get().processQueue();
    };

    const handleOffline = () => set({ isOnline: false });

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  },

  // Add action to queue
  queueAction: (action) => {
    const newQueue = [...get().queue, { ...action, id: Date.now() }];
    set({ queue: newQueue });

    // Save to localStorage
    localStorage.setItem(
      process.env.NEXT_PUBLIC_OFFLINE_QUEUE_KEY || 'simpletarot_offline_queue',
      JSON.stringify(newQueue)
    );
  },

  // Remove action from queue
  removeFromQueue: (actionId) => {
    const newQueue = get().queue.filter((item) => item.id !== actionId);
    set({ queue: newQueue });
    localStorage.setItem(
      process.env.NEXT_PUBLIC_OFFLINE_QUEUE_KEY || 'simpletarot_offline_queue',
      JSON.stringify(newQueue)
    );
  },

  // Clear entire queue
  clearQueue: () => {
    set({ queue: [] });
    localStorage.removeItem(
      process.env.NEXT_PUBLIC_OFFLINE_QUEUE_KEY || 'simpletarot_offline_queue'
    );
  },

  // Process queued actions
  processQueue: async () => {
    const queue = get().queue;
    if (queue.length === 0) return;

    for (const action of queue) {
      try {
        await fetch(action.url, {
          method: action.method,
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: action.body ? JSON.stringify(action.body) : undefined,
        });
        get().removeFromQueue(action.id);
      } catch (error) {
        console.error('Failed to process queued action:', error);
        break; // Stop processing if one fails
      }
    }
  },
}));

export default useOfflineStore;
