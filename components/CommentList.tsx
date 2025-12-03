'use client';

import { useState } from 'react';
import { addComment, deleteComment } from '@/actions/comments';
import { useSession } from 'next-auth/react';

interface Comment {
  _id: string;
  content: string;
  createdAt: string;
  user: {
    _id: string;
    username: string;
    firstName: string;
    lastName: string;
  };
}

interface CommentListProps {
  computerSetId: string;
  initialComments: Comment[];
}

export default function CommentList({
  computerSetId,
  initialComments,
}: CommentListProps) {
  const { data: session } = useSession();
  const [comments, setComments] =
    useState<Comment[]>(initialComments);
  const [newComment, setNewComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleAddComment = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!newComment.trim()) {
      return;
    }

    setIsSubmitting(true);
    const result = await addComment(computerSetId, newComment);

    if (result.success) {
      setNewComment('');
      window.location.reload();
    } else {
      alert(result.error);
    }

    setIsSubmitting(false);
  };

  const handleDeleteComment = async (commentId: string) => {
    if (!confirm('Czy na pewno chcesz usunąć ten komentarz?')) {
      return;
    }

    const result = await deleteComment(commentId);

    if (result.success) {
      setComments(comments.filter((c) => c._id !== commentId));
    } else {
      alert(result.error);
    }
  };

  return (
    <div className="mt-8">
      <h3 className="text-2xl font-bold mb-4">
        Komentarze ({comments.length})
      </h3>

      {session && (
        <form onSubmit={handleAddComment} className="mb-6">
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Dodaj komentarz..."
            className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            rows={4}
            maxLength={1000}
            disabled={isSubmitting}
          />
          <div className="flex justify-between items-center mt-2">
            <span className="text-sm text-gray-500">
              {newComment.length}/1000
            </span>
            <button
              type="submit"
              disabled={isSubmitting || !newComment.trim()}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition"
            >
              {isSubmitting ? 'Dodawanie...' : 'Dodaj komentarz'}
            </button>
          </div>
        </form>
      )}

      <div className="space-y-4">
        {comments.length === 0 ? (
          <p className="text-gray-500 text-center py-8">
            Brak komentarzy. Bądź pierwszy!
          </p>
        ) : (
          comments.map((comment) => (
            <div
              key={comment._id}
              className="bg-gray-50 rounded-lg p-4"
            >
              <div className="flex justify-between items-start mb-2">
                <div>
                  <p className="font-semibold text-gray-900">
                    {comment.user.firstName} {comment.user.lastName}
                  </p>
                  <p className="text-sm text-gray-500">
                    @{comment.user.username}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-500">
                    {new Date(comment.createdAt).toLocaleDateString(
                      'pl-PL'
                    )}
                  </span>
                  {session &&
                    (session.user as any).id === comment.user._id && (
                      <button
                        onClick={() =>
                          handleDeleteComment(comment._id)
                        }
                        className="text-red-600 hover:text-red-800 text-sm"
                      >
                        Usuń
                      </button>
                    )}
                </div>
              </div>
              <p className="text-gray-700">{comment.content}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
