'use client';

import { useState } from 'react';

interface FilterBarProps {
  onFilterChange: (filters: FilterState) => void;
}

export interface FilterState {
  category: string;
  minPrice: string;
  maxPrice: string;
  sortBy: string;
}

export default function FilterBar({
  onFilterChange,
}: FilterBarProps) {
  const [filters, setFilters] = useState<FilterState>({
    category: 'all',
    minPrice: '',
    maxPrice: '',
    sortBy: 'newest',
  });

  const [isExpanded, setIsExpanded] = useState(false);

  const handleFilterChange = (
    key: keyof FilterState,
    value: string
  ) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleReset = () => {
    const defaultFilters: FilterState = {
      category: 'all',
      minPrice: '',
      maxPrice: '',
      sortBy: 'newest',
    };
    setFilters(defaultFilters);
    onFilterChange(defaultFilters);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Filtry</h2>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-blue-600 hover:text-blue-700 md:hidden"
        >
          {isExpanded ? 'Zwiń' : 'Rozwiń'}
        </button>
      </div>

      <div
        className={`grid grid-cols-1 md:grid-cols-4 gap-4 ${
          isExpanded ? 'block' : 'hidden md:grid'
        }`}
      >
        <div>
          <label
            htmlFor="category"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Kategoria
          </label>
          <select
            id="category"
            value={filters.category}
            onChange={(e) =>
              handleFilterChange('category', e.target.value)
            }
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">Wszystkie</option>
            <option value="Gaming">Gaming</option>
            <option value="Workstation">Workstation</option>
            <option value="Office">Office</option>
            <option value="Budget">Budget</option>
            <option value="High-End">High-End</option>
            <option value="Server">Server</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="minPrice"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Cena min (zł)
          </label>
          <input
            id="minPrice"
            type="number"
            min="0"
            step="100"
            value={filters.minPrice}
            onChange={(e) =>
              handleFilterChange('minPrice', e.target.value)
            }
            placeholder="0"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label
            htmlFor="maxPrice"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Cena max (zł)
          </label>
          <input
            id="maxPrice"
            type="number"
            min="0"
            step="100"
            value={filters.maxPrice}
            onChange={(e) =>
              handleFilterChange('maxPrice', e.target.value)
            }
            placeholder="10000"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label
            htmlFor="sortBy"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Sortuj
          </label>
          <select
            id="sortBy"
            value={filters.sortBy}
            onChange={(e) =>
              handleFilterChange('sortBy', e.target.value)
            }
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="newest">Najnowsze</option>
            <option value="rating">Najwyżej oceniane</option>
            <option value="price-asc">Cena rosnąco</option>
            <option value="price-desc">Cena malejąco</option>
          </select>
        </div>
      </div>

      <div
        className={`mt-4 flex justify-end ${
          isExpanded ? 'block' : 'hidden md:flex'
        }`}
      >
        <button
          onClick={handleReset}
          className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition"
        >
          Wyczyść filtry
        </button>
      </div>
    </div>
  );
}
