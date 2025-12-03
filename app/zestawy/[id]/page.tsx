import { getComputerSetById } from '@/actions/computerSets';
import { getCommentsForComputerSet } from '@/actions/comments';
import { getUserRating } from '@/actions/ratings';
import Image from 'next/image';
import Link from 'next/link';
import RatingSystem from '@/components/RatingSystem';
import CommentList from '@/components/CommentList';
import DeleteButton from '@/components/DeleteButton';
import EditForm from '@/components/EditForm';
import { notFound, redirect } from 'next/navigation';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/authOptions';

export default async function ComputerSetDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect('/login?callbackUrl=/zestawy/' + params.id);
  }

  const result = await getComputerSetById(params.id);

  if (!result.success || !result.computerSet) {
    notFound();
  }

  const computerSet = result.computerSet;

  const commentsResult = await getCommentsForComputerSet(params.id);
  const comments = commentsResult.success
    ? commentsResult.comments
    : [];

  const userRatingResult = await getUserRating(params.id);
  const userRating = userRatingResult.rating;

  const isAuthor =
    session &&
    computerSet.author &&
    (session.user as any).id === computerSet.author._id;

  return (
    <div className="container mx-auto px-4 py-8">
      <Link
        href="/"
        className="text-blue-600 hover:underline mb-4 inline-block"
      >
        ← Powrót do listy
      </Link>

      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="flex justify-between items-start mb-4">
          <h1 className="text-4xl font-bold">{computerSet.title}</h1>

          {isAuthor && (
            <div className="flex gap-2">
              <EditForm
                computerSet={{
                  _id: computerSet._id,
                  title: computerSet.title,
                  description: computerSet.description,
                  processor: computerSet.processor,
                  motherboard: computerSet.motherboard,
                  ram: computerSet.ram,
                  gpu: computerSet.gpu,
                  storage: computerSet.storage,
                  powerSupply: computerSet.powerSupply,
                  pcCase: computerSet.pcCase,
                  cooling: computerSet.cooling,
                  category: computerSet.category,
                  totalPrice: computerSet.totalPrice,
                  images: computerSet.images,
                }}
              />
              <DeleteButton
                setId={computerSet._id}
                setTitle={computerSet.title}
              />
            </div>
          )}
        </div>

        <div className="flex items-center justify-between mb-6">
          <div>
            <div className="mb-2">
              <span className="inline-block bg-blue-100 text-blue-800 text-sm font-semibold px-3 py-1 rounded-full">
                {computerSet.category || 'Gaming'}
              </span>
            </div>
            <p className="text-gray-600">
              Autor:{' '}
              <span className="font-semibold">
                {computerSet.author
                  ? `${computerSet.author.firstName} ${computerSet.author.lastName}`
                  : 'Nieznany'}
              </span>
              {computerSet.author &&
                ` (@${computerSet.author.username})`}
            </p>
            <p className="text-sm text-gray-500">
              Dodano:{' '}
              {new Date(computerSet.createdAt).toLocaleDateString(
                'pl-PL'
              )}
            </p>
          </div>
          <div className="text-right">
            <p className="text-3xl font-bold text-blue-600">
              {computerSet.totalPrice.toFixed(2)} zł
            </p>
          </div>
        </div>

        {computerSet.images && computerSet.images.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {computerSet.images.map(
              (image: string, index: number) => (
                <div
                  key={index}
                  className="relative h-64 bg-gray-200 rounded-lg overflow-hidden"
                >
                  <Image
                    src={image}
                    alt={`${computerSet.title} - zdjęcie ${
                      index + 1
                    }`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              )
            )}
          </div>
        )}

        <div className="mb-6">
          <h2 className="text-2xl font-bold mb-3">Opis</h2>
          <p className="text-gray-700 whitespace-pre-wrap">
            {computerSet.description}
          </p>
        </div>

        <div className="mb-6">
          <h2 className="text-2xl font-bold mb-3">Specyfikacja</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="font-semibold text-gray-700">Procesor</p>
              <p className="text-gray-900">{computerSet.processor}</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="font-semibold text-gray-700">
                Płyta główna
              </p>
              <p className="text-gray-900">
                {computerSet.motherboard}
              </p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="font-semibold text-gray-700">RAM</p>
              <p className="text-gray-900">{computerSet.ram}</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="font-semibold text-gray-700">
                Karta graficzna
              </p>
              <p className="text-gray-900">{computerSet.gpu}</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="font-semibold text-gray-700">
                Pamięć masowa
              </p>
              <p className="text-gray-900">{computerSet.storage}</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="font-semibold text-gray-700">Zasilacz</p>
              <p className="text-gray-900">
                {computerSet.powerSupply}
              </p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="font-semibold text-gray-700">Obudowa</p>
              <p className="text-gray-900">{computerSet.pcCase}</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="font-semibold text-gray-700">
                Chłodzenie
              </p>
              <p className="text-gray-900">{computerSet.cooling}</p>
            </div>
          </div>
        </div>

        <RatingSystem
          computerSetId={params.id}
          initialRating={userRating}
          averageRating={computerSet.averageRating}
          ratingsCount={computerSet.ratingsCount}
          authorId={computerSet.author?._id || ''}
        />

        <CommentList
          computerSetId={params.id}
          initialComments={comments}
        />
      </div>
    </div>
  );
}
