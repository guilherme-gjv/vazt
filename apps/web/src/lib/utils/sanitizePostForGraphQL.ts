import { sanitizeStringField } from '@/lib/utils/sanitizeStringField';

export function sanitizeSlug(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, ''); // whitelist: only safe slug chars
}

export function sanitizePostForGraphQL(raw: {
  title: string;
  slug: string;
  content: string;
  status: string;
}) {
  const title = sanitizeStringField(raw.title);
  const slug = sanitizeSlug(raw.slug);
  const content = sanitizeStringField(raw.content);

  if (!title)
    throw new Error('Title is required or contains only invalid characters');
  if (!slug)
    throw new Error('Slug is required or contains only invalid characters');
  if (title.length > 200) throw new Error('Title is too long');

  return { title, slug, content, status: raw.status };
}
