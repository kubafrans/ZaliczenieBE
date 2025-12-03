'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createComputerSet } from '@/actions/computerSets';

export default function CreateComputerSetPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    const formData = new FormData(e.currentTarget);
    const result = await createComputerSet(formData);

    if (result.error) {
      setError(result.error);
      setIsLoading(false);
    } else if (result.success && result.id) {
      router.push(`/zestawy/${result.id}`);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">
        Dodaj nowy zestaw komputerowy
      </h1>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-lg shadow-lg p-8 space-y-6"
      >
        <div>
          <label
            htmlFor="title"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Tytuł *
          </label>
          <input
            id="title"
            name="title"
            type="text"
            required
            maxLength={100}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label
            htmlFor="description"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Opis *
          </label>
          <textarea
            id="description"
            name="description"
            required
            maxLength={2000}
            rows={5}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="processor"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Procesor *
            </label>
            <input
              id="processor"
              name="processor"
              type="text"
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label
              htmlFor="motherboard"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Płyta główna *
            </label>
            <input
              id="motherboard"
              name="motherboard"
              type="text"
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label
              htmlFor="ram"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              RAM *
            </label>
            <input
              id="ram"
              name="ram"
              type="text"
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label
              htmlFor="gpu"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Karta graficzna *
            </label>
            <input
              id="gpu"
              name="gpu"
              type="text"
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label
              htmlFor="storage"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Pamięć masowa *
            </label>
            <input
              id="storage"
              name="storage"
              type="text"
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label
              htmlFor="powerSupply"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Zasilacz *
            </label>
            <input
              id="powerSupply"
              name="powerSupply"
              type="text"
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label
              htmlFor="pcCase"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Obudowa *
            </label>
            <input
              id="pcCase"
              name="pcCase"
              type="text"
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label
              htmlFor="cooling"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Chłodzenie
            </label>
            <input
              id="cooling"
              name="cooling"
              type="text"
              placeholder="Standardowe chłodzenie"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label
              htmlFor="totalPrice"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Łączna cena (zł) *
            </label>
            <input
              id="totalPrice"
              name="totalPrice"
              type="number"
              step="0.01"
              min="0"
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="category"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Kategoria *
          </label>
          <select
            id="category"
            name="category"
            required
            defaultValue="Gaming"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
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
            htmlFor="images"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Zdjęcia (opcjonalnie, maksymalnie 10MB każde)
          </label>
          <input
            id="images"
            name="images"
            type="file"
            accept="image/*"
            multiple
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition text-lg font-semibold"
        >
          {isLoading ? 'Dodawanie...' : 'Dodaj zestaw'}
        </button>
      </form>
    </div>
  );
}
