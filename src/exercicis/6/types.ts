export type Post = { id: number; title: string; body: string; userId: number };

export type SearchResponse = { posts: Post[]; total: number };

export type SearchState = { posts: Post[]; error: string };

export type CreateState = { createdPost: Post | null; error: string };
