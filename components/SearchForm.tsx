'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

export default function SearchForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [characterName, setCharacterName] = useState(searchParams.get('name') || '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (characterName.trim()) {
      router.push(`/?name=${encodeURIComponent(characterName.trim())}`);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-8 flex justify-center">
      <div className="relative flex w-full max-w-lg items-center">
        <input
          type="text"
          value={characterName}
          onChange={(e) => setCharacterName(e.target.value)}
          placeholder="캐릭터명을 입력하세요"
          className="w-full rounded-full border border-slate-700 bg-slate-900/80 px-6 py-3 text-white placeholder-slate-500 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
        />
        <button
          type="submit"
          className="absolute right-2 rounded-full bg-amber-600 p-2 text-white hover:bg-amber-500 transition-colors"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="h-5 w-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
            />
          </svg>
        </button>
      </div>
    </form>
  );
}
