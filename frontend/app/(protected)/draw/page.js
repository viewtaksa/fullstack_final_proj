'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { readingService } from '@/services';
import useOfflineStore from '@/store/offlineStore';
import { Card, Button } from '@/components/common';
import { formatDate } from '@/lib/utils';

export default function DrawPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [cardDrawn, setCardDrawn] = useState(null);
  const [error, setError] = useState('');
  const { isOnline, queueAction } = useOfflineStore();

  const handleDrawCard = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await readingService.drawCard();
      setCardDrawn(response.data?.data?.reading);
    } catch (err) {
      if (!isOnline) {
        queueAction({
          url: `${process.env.NEXT_PUBLIC_API_URL}/readings/draw`,
          method: 'POST',
          body: {},
        });
        setError('You are offline. Your action will be synced when you come online.');
        setTimeout(() => {
          router.push('/history');
        }, 2000);
      } else {
        setError('Failed to draw card. Please try again.');
        console.error(err);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pb-12">
      <div className="max-w-2xl mx-auto px-4 pt-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">✨ Draw a Card</h1>
          <p className="text-dark-400">
            Click below to receive your tarot reading
          </p>
        </div>

        {!isOnline && (
          <div className="mb-6 p-4 bg-yellow-900/20 border border-yellow-500/30 rounded-lg text-yellow-400">
            📡 You are offline. Your action will be synced when online.
          </div>
        )}

        {error && (
          <div className="mb-6 p-4 bg-red-900/20 border border-red-500/30 rounded-lg text-red-400">
            {error}
          </div>
        )}

        <Card className="text-center py-16">
          {!cardDrawn ? (
            <>
              <div className="mb-8">
                <div className="text-7xl mb-4">🔮</div>
                <p className="text-dark-400">Click the button below to reveal your card</p>
              </div>
              <Button
                onClick={handleDrawCard}
                disabled={loading}
                size="lg"
                className="w-full md:w-auto px-8"
              >
                {loading ? 'Drawing...' : 'Draw My Card'}
              </Button>
            </>
          ) : (
            <div className="space-y-6">
              <h2 className="text-3xl font-bold">{cardDrawn.cardId.name}</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
                <Card className="bg-dark-700">
                  <h3 className="font-semibold text-primary-400 mb-2">
                    {cardDrawn.isReversed ? '⬇️ Reversed' : '⬆️ Upright'}
                  </h3>
                  <p className="text-dark-300">
                    {cardDrawn.isReversed
                      ? cardDrawn.cardId.meaning.reversed
                      : cardDrawn.cardId.meaning.upright}
                  </p>
                </Card>

                <Card className="bg-dark-700">
                  <h3 className="font-semibold text-primary-400 mb-2">Card Details</h3>
                  <div className="space-y-2 text-sm text-dark-300">
                    <p>Arcana: {cardDrawn.cardId.arcana}</p>
                    <p>Suit: {cardDrawn.cardId.suit}</p>
                    <p>Number: {cardDrawn.cardId.number}</p>
                  </div>
                </Card>
              </div>

              <p className="text-dark-400 text-sm">
                Drawn at: {formatDate(cardDrawn.createdAt)}
              </p>

              <div className="flex gap-4 justify-center">
                <Button onClick={handleDrawCard} variant="secondary">
                  Draw Again
                </Button>
                <a href={`/history?readingId=${cardDrawn._id}`}>
                  <Button>View & Comment</Button>
                </a>
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
