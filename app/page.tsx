'use client';

import { useEffect, useState } from 'react';
import { getComputerSets } from '@/actions/computerSets';
import ComputerSetCard from '@/components/ComputerSetCard';
import FilterBar, { FilterState } from '@/components/FilterBar';
import Link from 'next/link';

export default function HomePage() {
  const [computerSets, setComputerSets] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const loadComputerSets = async (filters: FilterState) => {
    setIsLoading(true);
    setError('');

    try {
      const filterParams: any = {};
      
      if (filters.category && filters.category !== 'all') {
        filterParams.category = filters.category;
      }
      
      if (filters.minPrice) {
        filterParams.minPrice = parseFloat(filters.minPrice);
      }
      
      if (filters.maxPrice) {
        filterParams.maxPrice = parseFloat(filters.maxPrice);
      }
      
      if (filters.sortBy) {
        filterParams.sortBy = filters.sortBy;
      }

      const result = await getComputerSets(1, 12, filterParams);

      if (result.error || !result.success || !result.computerSets) {
        setError('Błąd podczas ładowania zestawów');
        setComputerSets([]);
      } else {
        setComputerSets(result.computerSets);
      }
    } catch (err) {
      console.error('Load error:', err);
      setError('Błąd podczas ładowania zestawów');
      setComputerSets([]);
    }

    setIsLoading(false);
  };

  useEffect(() => {
    loadComputerSets({
      category: 'all',
      minPrice: '',
      maxPrice: '',
      sortBy: 'newest',
    });
  }, []);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">Zestawy komputerowe</h1>
        <Link
          href="/ranking"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
        >
          Zobacz ranking
        </Link>
      </div>

      <FilterBar onFilterChange={loadComputerSets} />

      {isLoading ? (
        <div className="text-center py-16">
          <p className="text-gray-500 text-xl">Ładowanie...</p>
        </div>
      ) : error ? (
        <div className="text-center py-16">
          <p className="text-red-600 text-xl">{error}</p>
        </div>
      ) : computerSets.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-gray-500 text-xl mb-4">Brak zestawów spełniających kryteria</p>
          <Link
            href="/utworz-zestaw"
            className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition inline-block"
          >
            Dodaj pierwszy zestaw
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {computerSets.map((set: any) => (
            <ComputerSetCard
              key={set._id}
              id={set._id}
              title={set.title}
              processor={set.processor}
              gpu={set.gpu}
              totalPrice={set.totalPrice}
              averageRating={set.averageRating}
              ratingsCount={set.ratingsCount}
              images={set.images}
              author={set.author}
            />
          ))}
        </div>
      )}
    </div>
  );
}
