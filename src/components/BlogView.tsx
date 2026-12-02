import { useEffect, useState } from 'react';
import { ArrowRight, Heart, Search, X } from 'lucide-react';
import { BLOG_POSTS, BlogPost, PageId } from '../data/firmData';

interface BlogViewProps {
  onNavigate: (page: PageId, preselectedService?: string) => void;
}

export function BlogView({ onNavigate }: BlogViewProps) {
  const [query, setQuery] = useState('');
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  useEffect(() => {
    if (!selectedPost) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedPost(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedPost]);

  const filteredPosts = BLOG_POSTS.filter((post) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      post.title.toLowerCase().includes(q) ||
      post.excerpt.toLowerCase().includes(q) ||
      post.category.toLowerCase().includes(q) ||
      post.content.some((p) => p.toLowerCase().includes(q))
    );
  });

  const toggleLike = (id: string) => {
    setLikedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="bg-[#F8F7F4] min-h-[70vh]">
      {/* Header */}
      <section className="bg-[#0D131D] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-2xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF63]">
              Legal Insights &amp; Updates
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold leading-tight">
              All Posts
            </h1>
            <p className="text-base text-white/80 leading-relaxed">
              Commentary and legislative updates by Principal Lawyer Katrina Favre on Australian
              family law reforms, court procedures, and client safeguards.
            </p>
          </div>

          <div className="w-full md:w-80">
            <label htmlFor="blog-search" className="sr-only">
              Search legal articles
            </label>
            <div className="relative">
              <Search
                className="w-4 h-4 text-white/50 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="blog-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles..."
                className="w-full pl-10 pr-4 py-2.5 bg-white/10 border border-white/20 rounded-sm text-sm text-white placeholder:text-white/50 focus:outline-none focus:border-[#D4AF63]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Posts List */}
      <section className="py-16 lg:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredPosts.length === 0 ? (
            <div className="bg-white border border-black/10 rounded-sm p-10 text-center space-y-4">
              <p className="font-display text-2xl font-semibold text-[#0D131D]">
                No matching articles found
              </p>
              <p className="text-sm text-slate-600">
                Try clearing your search term or browse all published posts by Katrina Favre.
              </p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="px-4 py-2 bg-[#0D131D] text-white text-xs font-semibold rounded-sm cursor-pointer"
              >
                Reset Search
              </button>
            </div>
          ) : (
            <div className="space-y-8">
              {filteredPosts.map((post) => {
                const isLiked = Boolean(likedIds[post.id]);
                const likeCount = post.likes + (isLiked ? 1 : 0);

                return (
                  <article
                    key={post.id}
                    className="bg-white border border-black/10 rounded-sm p-6 sm:p-8 lg:p-10 space-y-5"
                  >
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-semibold text-[#9C7532]">{post.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>Writer: {post.author}</span>
                      <span aria-hidden="true">·</span>
                      <span>{post.date}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{post.readTime}</span>
                    </div>

                    <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0D131D] leading-snug text-balance">
                      <button
                        type="button"
                        onClick={() => setSelectedPost(post)}
                        className="text-left hover:text-[#9C7532] transition-colors cursor-pointer"
                      >
                        {post.title}
                      </button>
                    </h2>

                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-3xl">
                      {post.excerpt}
                    </p>

                    <div className="pt-4 border-t border-black/10 flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center gap-4 text-xs text-slate-500 tabular-nums">
                        <span>{post.views} views</span>
                        <span aria-hidden="true">·</span>
                        <span>{post.comments} comments</span>
                        <span aria-hidden="true">·</span>
                        <button
                          type="button"
                          onClick={() => toggleLike(post.id)}
                          aria-pressed={isLiked}
                          aria-label={isLiked ? 'Unlike post' : 'Like post'}
                          className={`inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                            isLiked ? 'text-rose-600 font-semibold' : 'text-slate-600 hover:text-rose-600'
                          }`}
                        >
                          <Heart
                            className={`w-3.5 h-3.5 ${isLiked ? 'fill-current' : ''}`}
                            aria-hidden="true"
                          />
                          <span>{likeCount}</span>
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedPost(post)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0D131D] hover:text-[#9C7532] transition-colors cursor-pointer"
                      >
                        <span>Read Full Article</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Full Article Reader Modal */}
      {selectedPost && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0D131D]/75 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
          onClick={() => setSelectedPost(null)}
        >
          <div
            className="w-full max-w-3xl max-h-[88vh] overflow-y-auto bg-[#F8F7F4] text-[#0D131D] border border-black/10 rounded-sm shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-[#0D131D] text-white px-6 py-5 flex items-start justify-between gap-4 border-b border-white/10">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2 text-xs text-white/70">
                  <span className="text-[#D4AF63] font-semibold">{selectedPost.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedPost.author}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedPost.date}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedPost.readTime}</span>
                </div>
                <h3
                  id="article-modal-title"
                  className="font-display text-2xl sm:text-3xl font-semibold leading-snug"
                >
                  {selectedPost.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPost(null)}
                aria-label="Close article"
                className="w-10 h-10 inline-flex items-center justify-center rounded-sm text-white/75 hover:text-white hover:bg-white/10 shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-10 space-y-5 text-base text-slate-700 leading-[1.75]">
              {selectedPost.content.map((para, i) => (
                <p key={i}>{para}</p>
              ))}

              <div className="mt-8 pt-6 border-t border-black/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-slate-500">
                  General legal information only. Contact KF Lawyers Australia for tailored advice.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedPost(null);
                    onNavigate('contact', 'Family Law');
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0D131D] hover:bg-[#161F2E] text-white text-xs font-semibold rounded-sm whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Discuss Your Matter</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
