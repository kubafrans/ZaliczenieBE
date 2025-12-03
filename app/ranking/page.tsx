import { getTopRatedComputerSets } from '@/actions/ranking';
import ComputerSetCard from '@/components/ComputerSetCard';
import Link from 'next/link';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/authOptions';
import { redirect } from 'next/navigation';

export default async function RankingPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect('/login?callbackUrl=/ranking');
  }

  const result = await getTopRatedComputerSets(20);

  if (!result.success || !result.computerSets) {
    return (
      <div className="container mx-auto px-4 py-8">
        <p className="text-red-600">
          Błąd podczas ładowania rankingu
        </p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">
          Ranking najlepszych zestawów
        </h1>
        <Link href="/" className="text-blue-600 hover:underline">
          ← Powrót do strony głównej
        </Link>
      </div>

      {result.computerSets.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-gray-500 text-xl">
            Brak ocenionych zestawów
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {result.computerSets.map((set: any, index: number) => (
            <div key={set._id} className="flex items-center gap-4">
              <div className="text-4xl font-bold text-gray-400 w-16 text-center">
                #{index + 1}
              </div>
              <div className="flex-1">
                <ComputerSetCard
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
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
