'use client';

import { useState, useTransition } from 'react';

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  content: string;
  readingTime: string;
  category?: string;
}

interface BlogSectionProps {
  posts: BlogPost[];
}

export function BlogSection({ posts }: BlogSectionProps) {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [isPending, startTransition] = useTransition();

  const handlePostClick = (post: BlogPost) => {
    startTransition(() => {
      setSelectedPost(post);
    });
  };

  const handleClose = () => {
    startTransition(() => {
      setSelectedPost(null);
    });
  };

  if (posts.length === 0) {
    return (
      <div className="text-center py-12 surface-alt">
        <p className="text-[var(--color-text-muted)]">
          No posts yet. Add MDX files to the content/posts directory.
        </p>
      </div>
    );
  }

  return (
    <div className="relative">
      {/* Loading overlay */}
      {isPending && (
        <div className="absolute inset-0 bg-[var(--color-bg)]/50 backdrop-blur-sm z-10 flex items-center justify-center rounded-lg">
          <div className="flex items-center gap-3 text-[var(--color-text-muted)]">
            <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span>Loading...</span>
          </div>
        </div>
      )}

      {/* Expanded post view */}
      {selectedPost && !isPending && (
        <div className="animate-fadeIn">
          <button
            onClick={handleClose}
            className="inline-flex items-center text-sm text-[var(--color-link)] hover:text-[var(--color-link-hover)] mb-6 transition-colors"
          >
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to all posts
          </button>

          <article className="surface p-6 md:p-8">
            <header className="mb-8">
              <h3 className="text-3xl font-bold text-[var(--color-text)] mb-4">
                {selectedPost.title}
              </h3>
              <div className="flex items-center gap-4 text-sm text-[var(--color-text-subtle)]">
                <time>{selectedPost.date}</time>
                <span>&middot;</span>
                <span>{selectedPost.readingTime}</span>
                {selectedPost.category && (
                  <>
                    <span>&middot;</span>
                    <span className="px-2 py-0.5 bg-[var(--color-bg-alt)] rounded text-[var(--color-text-muted)]">
                      {selectedPost.category}
                    </span>
                  </>
                )}
              </div>
            </header>

            <div className="prose max-w-none">
              <div dangerouslySetInnerHTML={{ __html: selectedPost.content }} />
            </div>
          </article>
        </div>
      )}

      {/* Posts list */}
      {!selectedPost && !isPending && (
        <div className="space-y-6 animate-fadeIn">
          {posts.map((post) => (
            <article key={post.slug} className="group">
              <button
                onClick={() => handlePostClick(post)}
                className="w-full text-left p-6 surface hover:border-[var(--color-link)] transition-colors"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-semibold text-[var(--color-text)] group-hover:text-[var(--color-link-hover)] transition-colors mb-2">
                      {post.title}
                    </h3>
                    <p className="text-[var(--color-text-muted)] line-clamp-2">
                      {post.excerpt}
                    </p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <time className="text-sm text-[var(--color-text-subtle)]">
                      {post.date}
                    </time>
                    <p className="text-xs text-[var(--color-text-subtle)] mt-1">
                      {post.readingTime}
                    </p>
                  </div>
                </div>
                {post.category && (
                  <div className="mt-4">
                    <span className="text-xs px-2 py-1 bg-[var(--color-bg-alt)] rounded text-[var(--color-text-subtle)]">
                      {post.category}
                    </span>
                  </div>
                )}
              </button>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
