import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/authOptions';
import { redirect } from 'next/navigation';
import { getUserComputerSets } from '@/actions/computerSets';
import ComputerSetCard from '@/components/ComputerSetCard';
import Link from 'next/link';

export default async function ProfilePage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect('/login');
  }

  const result = await getUserComputerSets((session.user as any).id);
  const userSets = result.success ? result.computerSets : [];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
        <h1 className="text-4xl font-bold mb-4">
          Profil użytkownika
        </h1>
        <div className="space-y-2">
          <p className="text-lg">
            <span className="font-semibold">Imię i nazwisko:</span>{' '}
            {(session.user as any).firstName}{' '}
            {(session.user as any).lastName}
          </p>
          <p className="text-lg">
            <span className="font-semibold">Nazwa użytkownika:</span>{' '}
            @{(session.user as any).username}
          </p>
          <p className="text-lg">
            <span className="font-semibold">Email:</span>{' '}
            {session.user?.email}
          </p>
        </div>
      </div>

      <div>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold">
            Moje zestawy ({userSets.length})
          </h2>
          <Link
            href="/utworz-zestaw"
            className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition"
          >
            Dodaj nowy zestaw
          </Link>
        </div>

        {userSets.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-lg shadow">
            <p className="text-gray-500 text-xl mb-4">
              Nie masz jeszcze żadnych zestawów
            </p>
            <Link
              href="/utworz-zestaw"
              className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition inline-block"
            >
              Dodaj pierwszy zestaw
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {userSets.map((set: any) => (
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
    </div>
  );
}
