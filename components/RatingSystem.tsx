'use client';

import { useState } from 'react';
import { addOrUpdateRating } from '@/actions/ratings';
import { useSession } from 'next-auth/react';

interface RatingSystemProps {
  computerSetId: string;
  initialRating: number | null;
  averageRating: number;
  ratingsCount: number;
  authorId: string;
}

export default function RatingSystem({
  computerSetId,
  initialRating,
  averageRating,
  ratingsCount,
  authorId,
}: RatingSystemProps) {
  const { data: session } = useSession();
  const [userRating, setUserRating] = useState(initialRating);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentAverage, setCurrentAverage] = useState(averageRating);
  const [currentCount, setCurrentCount] = useState(ratingsCount);

  const isAuthor = session && (session.user as any).id === authorId;
  const canRate = session && !isAuthor;

  const handleRating = async (rating: number) => {
    setIsSubmitting(true);
    const result = await addOrUpdateRating(computerSetId, rating);

    if (result.success) {
      setUserRating(rating);
      if (result.averageRating !== undefined) {
        setCurrentAverage(result.averageRating);
      }
      if (result.ratingsCount !== undefined) {
        setCurrentCount(result.ratingsCount);
      }
    } else {
      alert(result.error);
    }

    setIsSubmitting(false);
  };

  return (
    <div className="bg-gray-50 p-4 rounded-lg">
      <h3 className="text-lg font-semibold mb-3">Oceń ten zestaw</h3>

      {!session ? (
        <p className="text-gray-600 mb-3">
          Zaloguj się, aby ocenić ten zestaw
        </p>
      ) : isAuthor ? (
        <p className="text-gray-600 mb-3">
          Nie możesz ocenić własnego zestawu
        </p>
      ) : (
        <div className="flex items-center gap-4 mb-3">
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                disabled={isSubmitting || !canRate}
                onClick={() => handleRating(star)}
                onMouseEnter={() => setHoveredRating(star)}
                onMouseLeave={() => setHoveredRating(0)}
                className={`text-3xl transition-colors ${
                  star <= (hoveredRating || userRating || 0)
                    ? 'text-yellow-500'
                    : 'text-gray-300'
                } ${
                  isSubmitting || !canRate
                    ? 'cursor-not-allowed'
                    : 'cursor-pointer hover:scale-110'
                }`}
              >
                ★
              </button>
            ))}
          </div>
          {userRating && (
            <span className="text-sm text-gray-600">
              Twoja ocena: {userRating}/5
            </span>
          )}
        </div>
      )}

      <div className="text-sm text-gray-600">
        <p>
          Średnia ocena:{' '}
          <span className="font-semibold">
            {currentAverage.toFixed(1)}/5
          </span>
        </p>
        <p>Liczba ocen: {currentCount}</p>
      </div>
    </div>
  );
}
