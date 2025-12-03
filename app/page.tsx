import { getComputerSets } from '@/actions/computerSets';
import ComputerSetCard from '@/components/ComputerSetCard';
import Link from 'next/link';

export default async function HomePage() {
  const result = await getComputerSets(1, 12);

  if (!result.success || !result.computerSets) {
    return (
      <div className="container mx-auto px-4 py-8">
        <p className="text-red-600">Błąd podczas ładowania zestawów</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">Najnowsze zestawy komputerowe</h1>
        <Link
          href="/ranking"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
        >
          Zobacz ranking
        </Link>
      </div>

      {result.computerSets.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-gray-500 text-xl mb-4">Brak zestawów do wyświetlenia</p>
          <Link
            href="/utworz-zestaw"
            className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition inline-block"
          >
            Dodaj pierwszy zestaw
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {result.computerSets.map((set: any) => (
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
