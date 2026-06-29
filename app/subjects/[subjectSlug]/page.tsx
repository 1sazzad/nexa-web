import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { fetchSubjectBySlug, fetchChaptersForSubject } from '../../../lib/api/content';
import type { Subject, Chapter } from '../../../types/content';

type Props = {
  params: { subjectSlug: string };
};

export default async function SubjectSlugPage({ params }: Props) {
  const { subjectSlug } = params;
  let subject: Subject | null = null;
  let chapters: Chapter[] = [];
  let error: string | null = null;

  try {
    subject = await fetchSubjectBySlug(subjectSlug);
    if (!subject) {
      // backend returned null/undefined
      notFound();
    }

    chapters = await fetchChaptersForSubject(subject.id);
  } catch (err) {
    if (err && typeof err === 'object' && 'message' in err) error = (err as Error).message;
    else error = String(err);

    // If subject fetch explicitly indicates not found, call notFound()
    // Otherwise show an error message below
  }

  if (!subject) {
    // If no subject after fetch and no explicit error, treat as not found
    if (!error) notFound();
    // otherwise fall through to render an error state
  }

  const chapterCount = chapters ? chapters.length : 0;

  // try to derive topic count: if subject or chapters provide counts
  let topicCount: number | '—' = '—';
  if (typeof (subject as any)?.topic_count === 'number') topicCount = (subject as any).topic_count;
  else if (chapters && chapters.length > 0) {
    // sum chapter.topic_count if present
    const sums = chapters.map((c) => typeof (c as any).topic_count === 'number' ? (c as any).topic_count : 0).reduce((a, b) => a + b, 0);
    topicCount = sums > 0 ? sums : '—';
  }

  return (
    <div className="container py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold">{subject ? (subject.title ?? subject.slug) : 'Subject'}</h1>
        {subject?.description ? <p className="text-muted mt-1 max-w-2xl">{subject.description}</p> : null}
        <div className="mt-3 text-sm text-muted">{chapterCount} chapter{chapterCount === 1 ? '' : 's'} · {topicCount} topics</div>
      </div>

      {error ? (
        <div className="p-4 border rounded bg-red-50 text-red-800">Unable to load subject data: {error}</div>
      ) : chapters.length === 0 ? (
        <div className="p-6 border rounded text-muted">No chapters found for this subject.</div>
      ) : (
        <div className="grid gap-3">
          {chapters.map((ch) => (
            <Link key={ch.id} href={`/subjects/${subject?.slug ?? subject?.id}/${ch.slug ?? ch.id}`} className="block p-4 border rounded-lg bg-white dark:bg-gray-800 dark:border-gray-700 hover:shadow-sm transition">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-medium">{ch.title ?? ch.slug ?? `Chapter ${ch.id}`}</h3>
                  {ch.description ? <p className="text-sm text-muted mt-1">{ch.description}</p> : null}
                </div>
                <div className="text-sm text-muted">{typeof (ch as any).topic_count === 'number' ? (ch as any).topic_count : '—'} topics</div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

