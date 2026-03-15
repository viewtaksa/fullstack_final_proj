'use client';

import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { commentService } from '@/services';
import { commentSchema } from '@/lib/validation';
import { Button, Input } from '@/components/common';
import { formatDate } from '@/lib/utils';
import useAuthStore from '@/store/authStore';

export default function CommentsSection({ readingId }) {
  const { user } = useAuthStore();
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [replyingTo, setReplyingTo] = useState(null);
  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: zodResolver(commentSchema),
  });

  useEffect(() => {
    loadComments();
  }, [readingId]);

  const loadComments = async () => {
    try {
      setLoading(true);
      const response = await commentService.getComments(readingId);
      setComments(response.data?.data?.comments || []);
    } catch (error) {
      console.error('Failed to load comments:', error);
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = async (data) => {
    try {
      await commentService.createComment(readingId, {
        content: data.content,
        parentCommentId: replyingTo || null,
      });
      reset();
      setReplyingTo(null);
      loadComments();
    } catch (error) {
      console.error('Failed to create comment:', error);
    }
  };

  const handleDeleteComment = async (commentId) => {
    if (!confirm('Delete this comment?')) return;
    try {
      await commentService.deleteComment(commentId);
      loadComments();
    } catch (error) {
      console.error('Failed to delete comment:', error);
    }
  };

  return (
    <div className="space-y-6">
      <h3 className="text-xl font-bold">Comments</h3>

      {/* Comment Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
        <textarea
          placeholder={replyingTo ? 'Write a reply...' : 'Add a comment...'}
          {...register('content')}
          className="w-full bg-dark-700 border border-dark-600 rounded px-4 py-2 text-white placeholder-dark-500"
          rows="3"
        />
        {errors.content && (
          <p className="text-red-400 text-sm">{errors.content.message}</p>
        )}
        <div className="flex gap-2">
          <Button type="submit" size="sm">
            {replyingTo ? 'Reply' : 'Comment'}
          </Button>
          {replyingTo && (
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => setReplyingTo(null)}
            >
              Cancel
            </Button>
          )}
        </div>
      </form>

      {/* Comments List */}
      {loading ? (
        <p className="text-dark-400">Loading comments...</p>
      ) : comments.length === 0 ? (
        <p className="text-dark-400 py-4">No comments yet. Be the first to comment!</p>
      ) : (
        <div className="space-y-4">
          {comments.map((comment) => (
            <div key={comment._id} className="glass-sm p-4 rounded">
              {/* Parent Comment */}
              <div className="mb-4">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="font-semibold text-primary-400">
                      {comment.userId?.username}
                    </p>
                    <p className="text-xs text-dark-500">
                      {formatDate(comment.createdAt)}
                    </p>
                  </div>
                  {user?._id === comment.userId?._id && (
                    <button
                      onClick={() => handleDeleteComment(comment._id)}
                      className="text-red-400 hover:text-red-300 text-sm"
                    >
                      Delete
                    </button>
                  )}
                </div>
                <p className="text-dark-200">{comment.content}</p>
                <button
                  onClick={() => setReplyingTo(comment._id)}
                  className="text-xs text-primary-400 hover:text-primary-300 mt-2"
                >
                  Reply
                </button>
              </div>

              {/* Replies */}
              {comment.replies && comment.replies.length > 0 && (
                <div className="ml-4 pt-4 border-l border-dark-600 space-y-3">
                  {comment.replies.map((reply) => (
                    <div key={reply._id} className="bg-dark-700 p-3 rounded">
                      <div className="flex items-start justify-between mb-1">
                        <div>
                          <p className="font-semibold text-primary-400 text-sm">
                            {reply.userId?.username}
                          </p>
                          <p className="text-xs text-dark-500">
                            {formatDate(reply.createdAt)}
                          </p>
                        </div>
                        {user?._id === reply.userId?._id && (
                          <button
                            onClick={() => handleDeleteComment(reply._id)}
                            className="text-red-400 hover:text-red-300 text-xs"
                          >
                            Delete
                          </button>
                        )}
                      </div>
                      <p className="text-dark-200 text-sm">{reply.content}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
