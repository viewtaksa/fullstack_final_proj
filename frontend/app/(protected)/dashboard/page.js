'use client';

import { useEffect, useState } from 'react';
import { readingService } from '@/services';
import { Card, Button, CardSkeleton } from '@/components/common';
import { formatDate } from '@/lib/utils';

export default function DashboardPage() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadStatistics();
  }, []);

  const loadStatistics = async () => {
    try {
      setLoading(true);
      const response = await readingService.getStatistics();
      setStats(response.data?.data?.statistics || []);
    } catch (err) {
      setError('Failed to load statistics');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pb-12">
      <div className="max-w-7xl mx-auto px-4 pt-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-2">Dashboard 🎴</h1>
          <p className="text-dark-400">Welcome back! Check your reading statistics.</p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card>
            <h3 className="text-lg font-semibold mb-4">Draw a Card</h3>
            <p className="text-dark-400 mb-4">Get your next reading</p>
            <a href="/draw">
              <Button className="w-full">Draw Now ✨</Button>
            </a>
          </Card>

          <Card>
            <h3 className="text-lg font-semibold mb-4">View History</h3>
            <p className="text-dark-400 mb-4">Browse your readings</p>
            <a href="/history">
              <Button className="w-full">View History 📖</Button>
            </a>
          </Card>

          <Card>
            <h3 className="text-lg font-semibold mb-4">Statistics</h3>
            <p className="text-dark-400 mb-4">See your top cards</p>
            <Button className="w-full" variant="secondary">
              Below ⬇️
            </Button>
          </Card>
        </div>

        {/* Statistics */}
        <div>
          <h2 className="text-2xl font-bold mb-6">Your Top Cards 🏆</h2>

          {error && (
            <div className="p-4 bg-red-900/20 border border-red-500/30 rounded-lg text-red-400 mb-6">
              {error}
            </div>
          )}

          {loading ? (
            <CardSkeleton />
          ) : stats && stats.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {stats.slice(0, 6).map((stat, idx) => (
                <Card key={idx}>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold">{stat.cardName}</h3>
                    <span className="text-3xl font-bold text-primary-400">{stat.count}</span>
                  </div>
                  <p className="text-sm text-dark-400">
                    Times drawn • {stat.arcana}
                  </p>
                </Card>
              ))}
            </div>
          ) : (
            <Card>
              <p className="text-dark-400 text-center py-8">
                No card draws yet. Start by drawing a card! ✨
              </p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
