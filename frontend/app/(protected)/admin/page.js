'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import useAuthStore from '@/store/authStore';
import { cardService } from '@/services';
import { Card, Button, CardSkeleton } from '@/components/common';

export default function AdminPage() {
  const router = useRouter();
  const { user } = useAuthStore();
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingCard, setEditingCard] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    arcana: 'Major',
    suit: 'None',
    number: 0,
    meaning: { upright: '', reversed: '' },
    description: '',
  });

  useEffect(() => {
    if (user && user.role !== 'admin') {
      router.push('/dashboard');
    }
    loadCards();
  }, [user, router]);

  const loadCards = async () => {
    try {
      setLoading(true);
      const response = await cardService.getAllCards(1, 100);
      setCards(response.data?.data?.cards || []);
    } catch (err) {
      setError('Failed to load cards');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingCard) {
        await cardService.updateCard(editingCard._id, formData);
      } else {
        await cardService.createCard(formData);
      }
      loadCards();
      setShowForm(false);
      setEditingCard(null);
      setFormData({
        name: '',
        arcana: 'Major',
        suit: 'None',
        number: 0,
        meaning: { upright: '', reversed: '' },
        description: '',
      });
    } catch (err) {
      setError('Failed to save card');
      console.error(err);
    }
  };

  const handleDelete = async (cardId) => {
    if (!confirm('Are you sure?')) return;
    try {
      await cardService.deleteCard(cardId);
      loadCards();
    } catch (err) {
      setError('Failed to delete card');
      console.error(err);
    }
  };

  const handleEdit = (card) => {
    setEditingCard(card);
    setFormData(card);
    setShowForm(true);
  };

  return (
    <div className="min-h-screen pb-12">
      <div className="max-w-6xl mx-auto px-4 pt-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">👨‍💼 Admin Panel</h1>
            <p className="text-dark-400">Manage tarot cards</p>
          </div>
          <Button onClick={() => setShowForm(!showForm)}>
            {showForm ? 'Cancel' : '+ Add Card'}
          </Button>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-900/20 border border-red-500/30 rounded-lg text-red-400">
            {error}
          </div>
        )}

        {/* Form */}
        {showForm && (
          <Card className="mb-8">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Card Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="bg-dark-700 border border-dark-600 rounded px-4 py-2"
                  required
                />
                <input
                  type="number"
                  placeholder="Number"
                  value={formData.number}
                  onChange={(e) => setFormData({ ...formData, number: parseInt(e.target.value) })}
                  className="bg-dark-700 border border-dark-600 rounded px-4 py-2"
                  required
                />
                <select
                  value={formData.arcana}
                  onChange={(e) => setFormData({ ...formData, arcana: e.target.value })}
                  className="bg-dark-700 border border-dark-600 rounded px-4 py-2"
                >
                  <option>Major</option>
                  <option>Minor</option>
                </select>
                <select
                  value={formData.suit}
                  onChange={(e) => setFormData({ ...formData, suit: e.target.value })}
                  className="bg-dark-700 border border-dark-600 rounded px-4 py-2"
                >
                  <option>None</option>
                  <option>Wands</option>
                  <option>Cups</option>
                  <option>Swords</option>
                  <option>Pentacles</option>
                </select>
              </div>

              <textarea
                placeholder="Upright Meaning"
                value={formData.meaning.upright}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    meaning: { ...formData.meaning, upright: e.target.value },
                  })
                }
                className="w-full bg-dark-700 border border-dark-600 rounded px-4 py-2"
                required
              />

              <textarea
                placeholder="Reversed Meaning"
                value={formData.meaning.reversed}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    meaning: { ...formData.meaning, reversed: e.target.value },
                  })
                }
                className="w-full bg-dark-700 border border-dark-600 rounded px-4 py-2"
                required
              />

              <textarea
                placeholder="Description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full bg-dark-700 border border-dark-600 rounded px-4 py-2"
                required
              />

              <div className="flex gap-4">
                <Button type="submit">
                  {editingCard ? 'Update Card' : 'Create Card'}
                </Button>
                {editingCard && (
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={() => {
                      setEditingCard(null);
                      setFormData({
                        name: '',
                        arcana: 'Major',
                        suit: 'None',
                        number: 0,
                        meaning: { upright: '', reversed: '' },
                        description: '',
                      });
                    }}
                  >
                    Clear
                  </Button>
                )}
              </div>
            </form>
          </Card>
        )}

        {/* Cards List */}
        <div>
          <h2 className="text-2xl font-bold mb-6">All Cards</h2>

          {loading ? (
            <CardSkeleton />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {cards.map((card) => (
                <Card key={card._id}>
                  <h3 className="text-lg font-bold mb-2">{card.name}</h3>
                  <p className="text-sm text-dark-400 mb-4">
                    {card.arcana} - {card.suit}
                  </p>
                  <p className="text-dark-300 text-sm mb-4 line-clamp-2">
                    {card.meaning.upright}
                  </p>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() => handleEdit(card)}
                      className="flex-1"
                    >
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="danger"
                      onClick={() => handleDelete(card._id)}
                      className="flex-1"
                    >
                      Delete
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
