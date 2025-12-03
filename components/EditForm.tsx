'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { updateComputerSet } from '@/actions/computerSets';
import Image from 'next/image';

interface ComputerSet {
  _id: string;
  title: string;
  description: string;
  processor: string;
  motherboard: string;
  ram: string;
  gpu: string;
  storage: string;
  powerSupply: string;
  pcCase: string;
  cooling: string;
  category: string;
  totalPrice: number;
  images: string[];
}

interface EditFormProps {
  computerSet: ComputerSet;
}

export default function EditForm({ computerSet }: EditFormProps) {
  const router = useRouter();
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [imagesToDelete, setImagesToDelete] = useState<string[]>([]);

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    const formData = new FormData(e.currentTarget);

    // Add images to delete to formData
    imagesToDelete.forEach((img) => {
      formData.append('deleteImages', img);
    });

    const result = await updateComputerSet(computerSet._id, formData);

    if (result.error) {
      setError(result.error);
      setIsLoading(false);
    } else if (result.success) {
      setIsLoading(false);
      setIsEditing(false);
      router.refresh();
    }
  };

  if (!isEditing) {
    return (
      <button
        onClick={() => setIsEditing(true)}
        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
      >
        Edytuj zestaw
      </button>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto">
      <div className="bg-white rounded-lg shadow-xl p-8 max-w-4xl w-full my-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Edytuj zestaw</h2>
          <button
            onClick={() => setIsEditing(false)}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            ×
          </button>
        </div>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="space-y-4 max-h-[70vh] overflow-y-auto pr-2"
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
              defaultValue={computerSet.title}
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
              defaultValue={computerSet.description}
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
                defaultValue={computerSet.processor}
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
                defaultValue={computerSet.motherboard}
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
                defaultValue={computerSet.ram}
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
                defaultValue={computerSet.gpu}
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
                defaultValue={computerSet.storage}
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
                defaultValue={computerSet.powerSupply}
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
                defaultValue={computerSet.pcCase}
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
                defaultValue={computerSet.cooling}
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
                defaultValue={computerSet.totalPrice}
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
              defaultValue={computerSet.category}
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
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Obecne zdjęcia
            </label>
            {computerSet.images.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-2">
                {computerSet.images
                  .filter((img) => !imagesToDelete.includes(img))
                  .map((image, index) => (
                    <div key={index} className="relative">
                      <Image
                        src={image}
                        alt={`Zdjęcie ${index + 1}`}
                        width={100}
                        height={100}
                        className="w-full h-24 object-cover rounded"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setImagesToDelete([
                            ...imagesToDelete,
                            image,
                          ])
                        }
                        className="absolute top-1 right-1 bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center hover:bg-red-700"
                      >
                        ×
                      </button>
                    </div>
                  ))}
              </div>
            ) : (
              <p className="text-gray-500 text-sm mb-2">Brak zdjęć</p>
            )}
          </div>

          <div>
            <label
              htmlFor="images"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Dodaj nowe zdjęcia (opcjonalnie)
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

          <div className="flex gap-4 pt-4">
            <button
              type="submit"
              disabled={isLoading}
              className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition"
            >
              {isLoading ? 'Zapisywanie...' : 'Zapisz zmiany'}
            </button>
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              disabled={isLoading}
              className="flex-1 bg-gray-600 text-white py-2 rounded-lg hover:bg-gray-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition"
            >
              Anuluj
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
