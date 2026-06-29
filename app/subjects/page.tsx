import Link from 'next/link';
import React from 'react';
import { fetchSubjects } from '../../lib/api/content';
import type { Subject } from '../../types/content';

export default async function SubjectsPage() {
  let subjects: Subject[] = [];
  let error: string | null = null;

  try {
    subjects = await fetchSubjects();
  } catch (err) {
    if (err instanceof Error) error = err.message;
    else error = String(err);
  }

  return (
    <div className="container py-8">
      <h1 className="text-2xl font-semibold">Explore subjects</h1>
      <p className="text-muted max-w-2xl mt-2">Browse subjects and their chapters. Select a subject to view chapters and topics.</p>

      {error ? (
        <div className="mt-6 p-4 border rounded bg-red-50 text-red-800">Unable to load subjects: {error}</div>
      ) : subjects.length === 0 ? (
        <div className="mt-6 p-6 border rounded text-muted">No subjects available.</div>
      ) : (
        <div className="mt-6 grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
          {subjects.map((s) => (
            <Link key={s.id} href={`/subjects/${s.slug ?? s.id}`} className="block p-4 border rounded-lg hover:shadow-sm transition bg-white dark:bg-gray-800 dark:border-gray-700">
              <div className="flex items-start gap-4">
                <div className="flex-1">
                  <h2 className="text-lg font-medium">{s.title ?? s.slug ?? `Subject ${s.id}`}</h2>
                  {s.description ? <p className="mt-1 text-sm text-muted">{s.description}</p> : null}
                </div>
                {s.thumbnail ? (
                  // small thumbnail if provided
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={s.thumbnail} alt={s.title ?? s.slug} className="w-16 h-16 object-cover rounded" />
                ) : null}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

