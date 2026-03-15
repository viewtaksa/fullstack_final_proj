'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { readingService } from '@/services';
import { Card, Button, CardSkeleton } from '@/components/common';
import { formatDate } from '@/lib/utils';
import CommentsSection from '@/components/comments/CommentsSection';

export default function HistoryPage() {
  const searchParams = useSearchParams();
  const [readings, setReadings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [selectedReading, setSelectedReading] = useState(null);
  const limit = 10;

  useEffect(() => {
    loadReadings(page);
  }, [page]);

  const loadReadings = async (pageNum) => {
    try {
      setLoading(true);
      const response = await readingService.getHistory(pageNum, limit);
      setReadings(response.data?.data?.readings || []);
      const pagination = response.data?.data?.pagination;
      setTotalPages(pagination?.pages || 1);
    } catch (err) {
      setError('Failed to load reading history');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteReading = async (readingId) => {
    if (!confirm('Are you sure you want to delete this reading?')) return;

    try {
      await readingService.deleteReading(readingId);
      setReadings(readings.filter((r) => r._id !== readingId));
    } catch (err) {
      setError('Failed to delete reading');
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen pb-12">
      <div className="max-w-4xl mx-auto px-4 pt-12">
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-2">📖 Reading History</h1>
          <p className="text-dark-400">Browse and comment on your past readings</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-900/20 border border-red-500/30 rounded-lg text-red-400">
            {error}
          </div>
        )}

        {loading ? (
          <CardSkeleton />
        ) : readings.length > 0 ? (
          <>
            <div className="space-y-6 mb-8">
              {readings.map((reading) => (
                <Card key={reading._id}>
                  <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-bold">{reading.cardId.name}</h3>
                        {reading.isReversed && (
                          <span className="text-sm text-primary-400">⬇️ Reversed</span>
                        )}
                      </div>
                      <p className="text-dark-400 text-sm mb-2">
                        {reading.cardId.meaning[reading.isReversed ? 'reversed' : 'upright']}
                      </p>
                      <p className="text-dark-500 text-xs">
                        {formatDate(reading.createdAt)}
                      </p>
                      <p className="text-dark-500 text-xs mt-1">
                        💬 {reading.commentCount} comments
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() =>
                          setSelectedReading(
                            selectedReading?._id === reading._id ? null : reading
                          )
                        }
                      >
                        {selectedReading?._id === reading._id ? 'Hide' : 'Comments'}
                      </Button>
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => handleDeleteReading(reading._id)}
                      >
                        Delete
                      </Button>
                    </div>
                  </div>

                  {selectedReading?._id === reading._id && (
                    <div className="mt-6 pt-6 border-t border-dark-700">
                      <CommentsSection readingId={reading._id} />
                    </div>
                  )}
                </Card>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-4">
                <Button
                  variant="secondary"
                  disabled={page === 1}
                  onClick={() => setPage(Math.max(1, page - 1))}
                >
                  ← Previous
                </Button>
                <span className="text-dark-400">
                  Page {page} of {totalPages}
                </span>
                <Button
                  variant="secondary"
                  disabled={page === totalPages}
                  onClick={() => setPage(Math.min(totalPages, page + 1))}
                >
                  Next →
                </Button>
              </div>
            )}
          </>
        ) : (
          <Card>
            <p className="text-dark-400 text-center py-8">
              No readings yet. Go draw your first card! ✨
            </p>
          </Card>
        )}
      </div>
    </div>
  );
}
