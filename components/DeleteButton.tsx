'use client';

import { deleteComputerSet } from '@/actions/computerSets';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

interface DeleteButtonProps {
  setId: string;
  setTitle: string;
}

export default function DeleteButton({
  setId,
  setTitle,
}: DeleteButtonProps) {
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (
      !confirm(
        `Czy na pewno chcesz usunąć zestaw "${setTitle}"? Tej operacji nie można cofnąć.`
      )
    ) {
      return;
    }

    setIsDeleting(true);
    const result = await deleteComputerSet(setId);

    if (result.error) {
      alert(result.error);
      setIsDeleting(false);
    } else {
      router.push('/profil');
      router.refresh();
    }
  };

  return (
    <button
      onClick={handleDelete}
      disabled={isDeleting}
      className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition"
    >
      {isDeleting ? 'Usuwanie...' : 'Usuń zestaw'}
    </button>
  );
}
