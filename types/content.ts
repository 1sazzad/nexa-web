// types/content.ts

export type Nullable<T> = T | null | undefined;

export type Subject = {
  id: number;
  slug?: string;
  title?: string;
  description?: string;
  thumbnail?: string | null;
  // sequence, ordering, or other fields may exist
  sequence?: number;
  // allow extra fields from backend without breaking
  [key: string]: any;
};

export type Chapter = {
  id: number;
  subject_id?: number;
  title?: string;
  slug?: string;
  description?: string | null;
  sequence?: number;
  [key: string]: any;
};

export type Topic = {
  id: number;
  chapter_id?: number;
  title?: string;
  slug?: string;
  description?: string | null;
  sequence?: number;
  [key: string]: any;
};

export type LessonBlock = {
  id: number;
  topic_id?: number;
  type?: string; // e.g. "text", "video", "exercise"
  content?: any; // flexible: could be string, structured JSON, etc.
  sequence?: number;
  [key: string]: any;
};
