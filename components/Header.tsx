'use client';

import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';

export default function Header() {
  const { data: session } = useSession();

  return (
    <header className="bg-gray-900 text-white shadow-lg">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link
            href="/"
            className="text-2xl font-bold hover:text-blue-400 transition"
          >
            ComputerSets
          </Link>

          <div className="flex items-center gap-6">
            <Link href="/" className="hover:text-blue-400 transition">
              Strona główna
            </Link>
            <Link
              href="/ranking"
              className="hover:text-blue-400 transition"
            >
              Ranking
            </Link>

            {session ? (
              <>
                <Link
                  href="/utworz-zestaw"
                  className="hover:text-blue-400 transition"
                >
                  Dodaj zestaw
                </Link>
                <Link
                  href="/profil"
                  className="hover:text-blue-400 transition"
                >
                  Profil
                </Link>
                <button
                  onClick={() => signOut()}
                  className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded transition"
                >
                  Wyloguj
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded transition"
                >
                  Zaloguj
                </Link>
                <Link
                  href="/register"
                  className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded transition"
                >
                  Zarejestruj
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}
