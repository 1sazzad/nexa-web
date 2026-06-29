// lib/api/content.ts

import { contentUrl } from './config';
import type { Subject, Chapter, Topic, LessonBlock } from '../../types/content';

async function safeFetch<T>(url: string): Promise<T> {
  try {
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) {
      const text = await res.text().catch(() => '');
      throw new Error(`Request failed ${res.status} ${res.statusText}${text ? `: ${text}` : ''}`);
    }

    // Some endpoints may return empty body; handle that safely
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      // try to parse as text and return as any
      const text = await res.text();
      return (text as unknown) as T;
    }

    const data = await res.json();
    return data as T;
  } catch (err) {
    // Re-throw with more context
    if (err instanceof Error) throw new Error(`Failed to fetch ${url}: ${err.message}`);
    throw err;
  }
}

// Subjects
export async function fetchSubjects(): Promise<Subject[]> {
  const url = contentUrl('/api/v1/content/subjects');
  return safeFetch<Subject[]>(url);
}

export async function fetchSubjectById(subjectId: number | string): Promise<Subject> {
  const url = contentUrl(`/api/v1/content/subjects/${subjectId}`);
  return safeFetch<Subject>(url);
}

export async function fetchSubjectBySlug(slug: string): Promise<Subject> {
  const url = contentUrl(`/api/v1/content/subjects/by-slug/${encodeURIComponent(slug)}`);
  return safeFetch<Subject>(url);
}

export async function fetchChaptersForSubject(subjectId: number | string): Promise<Chapter[]> {
  const url = contentUrl(`/api/v1/content/subjects/${subjectId}/chapters`);
  return safeFetch<Chapter[]>(url);
}

// Chapters
export async function fetchChapterById(chapterId: number | string): Promise<Chapter> {
  const url = contentUrl(`/api/v1/content/chapters/${chapterId}`);
  return safeFetch<Chapter>(url);
}

export async function fetchTopicsForChapter(chapterId: number | string): Promise<Topic[]> {
  const url = contentUrl(`/api/v1/content/chapters/${chapterId}/topics`);
  return safeFetch<Topic[]>(url);
}

// Topics
export async function fetchTopicById(topicId: number | string): Promise<Topic> {
  const url = contentUrl(`/api/v1/content/topics/${topicId}`);
  return safeFetch<Topic>(url);
}

export async function fetchLessonBlocksForTopic(topicId: number | string): Promise<LessonBlock[]> {
  const url = contentUrl(`/api/v1/content/topics/${topicId}/lesson-blocks`);
  return safeFetch<LessonBlock[]>(url);
}

// Lesson blocks
export async function fetchLessonBlockById(blockId: number | string): Promise<LessonBlock> {
  const url = contentUrl(`/api/v1/content/lesson-blocks/${blockId}`);
  return safeFetch<LessonBlock>(url);
}

// Simple exported helper to build full path if callers need it
export const apiPaths = {
  subjects: () => contentUrl('/api/v1/content/subjects'),
};
