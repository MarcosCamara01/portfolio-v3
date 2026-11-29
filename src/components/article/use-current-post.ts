import { usePathname } from 'next/navigation';
import type { Post } from '@/lib/posts';

// Posts live at /{year}/{slug}; the header and footer find theirs from the URL.
// `posts` is newest first, so the newer neighbour sits one index before.
export function useCurrentPost(posts: Post[]) {
  const [, year, slug] = usePathname().split('/');
  const index = posts.findIndex((item) => item.year === year && item.id === slug);
  if (index === -1) return { post: null, newer: null, older: null };
  return {
    post: posts[index],
    newer: index > 0 ? posts[index - 1] : null,
    older: posts[index + 1] ?? null,
  };
}
