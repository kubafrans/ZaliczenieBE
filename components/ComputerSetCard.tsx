'use client';

import Link from 'next/link';
import Image from 'next/image';

interface ComputerSetCardProps {
  id: string;
  title: string;
  processor: string;
  gpu: string;
  totalPrice: number;
  averageRating: number;
  ratingsCount: number;
  images: string[];
  author?: {
    username: string;
  } | null;
}

export default function ComputerSetCard({
  id,
  title,
  processor,
  gpu,
  totalPrice,
  averageRating,
  ratingsCount,
  images,
  author,
}: ComputerSetCardProps) {
  return (
    <Link href={`/zestawy/${id}`}>
      <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow cursor-pointer h-full">
        <div className="relative h-48 bg-gray-200">
          {images && images.length > 0 ? (
            <Image
              src={images[0]}
              alt={title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : (
            <div className="flex items-center justify-center h-full text-gray-400">
              Brak zdjęcia
            </div>
          )}
        </div>

        <div className="p-4">
          <h3 className="text-xl font-bold mb-2 text-gray-900 truncate">
            {title}
          </h3>

          <div className="space-y-1 text-sm text-gray-600 mb-3">
            <p className="truncate">
              <span className="font-semibold">CPU:</span> {processor}
            </p>
            <p className="truncate">
              <span className="font-semibold">GPU:</span> {gpu}
            </p>
          </div>

          <div className="flex justify-between items-center mb-2">
            <span className="text-lg font-bold text-blue-600">
              {totalPrice.toFixed(2)} zł
            </span>
            <div className="flex items-center gap-1">
              <span className="text-yellow-500">★</span>
              <span className="font-semibold text-gray-900">
                {averageRating > 0
                  ? averageRating.toFixed(1)
                  : 'Brak'}
              </span>
              <span className="text-gray-500 text-sm">
                ({ratingsCount})
              </span>
            </div>
          </div>

          <p className="text-sm text-gray-500">
            Autor:{' '}
            <span className="font-semibold">
              {author?.username || 'Nieznany'}
            </span>
          </p>
        </div>
      </div>
    </Link>
  );
}
