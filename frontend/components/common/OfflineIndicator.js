'use client';

import { useEffect, useState } from 'react';
import useOfflineStore from '@/store/offlineStore';

export default function OfflineIndicator() {
  const { isOnline, queue } = useOfflineStore();
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    if (!isOnline || queue.length > 0) {
      setShowBanner(true);
    }
  }, [isOnline, queue]);

  if (!showBanner) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {!isOnline && (
        <div className="glass p-4 rounded-lg border border-yellow-500/30 text-yellow-400 mb-2">
          📡 You are offline
          {queue.length > 0 && ` • ${queue.length} syncing...`}
        </div>
      )}
      {isOnline && queue.length > 0 && (
        <div className="glass p-4 rounded-lg border border-green-500/30 text-green-400">
          ✓ Syncing actions...
        </div>
      )}
    </div>
  );
}
