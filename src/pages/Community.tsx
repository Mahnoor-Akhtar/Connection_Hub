import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  MessageSquare, Heart, Search, ThumbsUp, ChevronDown, ChevronUp,
  Users, TrendingUp, HelpCircle, Star, Megaphone, Lightbulb,
  Calendar, MapPin, Tag, Filter, Plus, ArrowRight, Bookmark,
  MessageCircle, Share2, Pin
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { communityPosts, categoryLabels, type PostCategory, type CommunityPost } from "@/data/community";

const categoryConfig: Record<PostCategory, { icon: typeof HelpCircle; color: string }> = {
  question: { icon: HelpCircle, color: "bg-blue-100 text-blue-700 border-blue-200" },
  experience: { icon: Star, color: "bg-emerald-100 text-emerald-700 border-emerald-200" },
  review: { icon: MessageSquare, color: "bg-purple-100 text-purple-700 border-purple-200" },
  advice: { icon: Lightbulb, color: "bg-amber-100 text-amber-700 border-amber-200" },
  news: { icon: Megaphone, color: "bg-red-100 text-red-700 border-red-200" },
};

const sortOptions = [
  { key: "popular", label: "Most Popular" },
  { key: "recent", label: "Most Recent" },
  { key: "comments", label: "Most Discussed" },
] as const;

type SortKey = typeof sortOptions[number]["key"];

function timeAgo(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const days = Math.floor(diff / 86400000);
  if (days > 365) return `${Math.floor(days / 365)}y ago`;
  if (days > 30) return `${Math.floor(days / 30)}mo ago`;
  if (days > 0) return `${days}d ago`;
  return "Today";
}

const Community = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<PostCategory | "all">("all");
  const [sortBy, setSortBy] = useState<SortKey>("popular");
  const [expandedPost, setExpandedPost] = useState<string | null>(null);
  const [likedPosts, setLikedPosts] = useState<Set<string>>(new Set());
  const [bookmarkedPosts, setBookmarkedPosts] = useState<Set<string>>(new Set());

  const filteredPosts = useMemo(() => {
    let posts = [...communityPosts];
    const q = search.toLowerCase();
    if (q) {
      posts = posts.filter(
        (p) => p.title.toLowerCase().includes(q) || p.content.toLowerCase().includes(q) || p.university.toLowerCase().includes(q) || p.tags.some((t) => t.toLowerCase().includes(q))
      );
    }
    if (categoryFilter !== "all") {
      posts = posts.filter((p) => p.category === categoryFilter);
    }
    // Pinned first, then sort
    const pinned = posts.filter((p) => p.pinned);
    const rest = posts.filter((p) => !p.pinned);
    rest.sort((a, b) => {
      if (sortBy === "popular") return b.likes - a.likes;
      if (sortBy === "recent") return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      return b.comments.length - a.comments.length;
    });
    return [...pinned, ...rest];
  }, [search, categoryFilter, sortBy]);

  const toggleLike = (postId: string) => {
    setLikedPosts((prev) => {
      const next = new Set(prev);
      if (next.has(postId)) next.delete(postId);
      else next.add(postId);
      return next;
    });
  };

  const toggleBookmark = (postId: string) => {
    setBookmarkedPosts((prev) => {
      const next = new Set(prev);
      if (next.has(postId)) next.delete(postId);
      else next.add(postId);
      return next;
    });
  };

  const stats = {
    posts: communityPosts.length,
    members: "12.5K",
    answers: communityPosts.reduce((acc, p) => acc + p.comments.length, 0),
    universities: new Set(communityPosts.map((p) => p.university)).size,
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-28 pb-12 hero-gradient relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-20 w-64 h-64 rounded-full bg-primary-foreground/20 blur-3xl animate-float" />
          <div className="absolute bottom-10 right-10 w-80 h-80 rounded-full bg-primary-foreground/10 blur-3xl animate-float-delayed" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-foreground/10 text-primary-foreground text-sm font-medium mb-4">
              <Users className="w-4 h-4" /> Student Community
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-primary-foreground mb-3">
              Student Community
            </h1>
            <p className="text-primary-foreground/70 text-lg mb-8">
              Ask questions, share experiences, read honest reviews, and connect with students across Pakistan
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <div className="px-5 py-3 rounded-2xl bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/10">
                <p className="text-2xl font-bold text-primary-foreground">{stats.posts}</p>
                <p className="text-xs text-primary-foreground/60">Posts</p>
              </div>
              <div className="px-5 py-3 rounded-2xl bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/10">
                <p className="text-2xl font-bold text-primary-foreground">{stats.members}</p>
                <p className="text-xs text-primary-foreground/60">Members</p>
              </div>
              <div className="px-5 py-3 rounded-2xl bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/10">
                <p className="text-2xl font-bold text-primary-foreground">{stats.answers}</p>
                <p className="text-xs text-primary-foreground/60">Replies</p>
              </div>
              <div className="px-5 py-3 rounded-2xl bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/10">
                <p className="text-2xl font-bold text-primary-foreground">{stats.universities}</p>
                <p className="text-xs text-primary-foreground/60">Universities</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Main feed */}
            <div className="flex-1 min-w-0">
              {/* Search + filters */}
              <div className="flex flex-wrap gap-3 mb-6">
                <div className="relative flex-1 min-w-[240px]">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search posts, universities, tags..."
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                  />
                </div>
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value as PostCategory | "all")}
                  className="px-4 py-2.5 rounded-xl border border-border bg-card text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
                >
                  <option value="all">All Categories</option>
                  <option value="question">Questions</option>
                  <option value="experience">Experiences</option>
                  <option value="review">Reviews</option>
                  <option value="advice">Advice</option>
                  <option value="news">News</option>
                </select>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortKey)}
                  className="px-4 py-2.5 rounded-xl border border-border bg-card text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
                >
                  {sortOptions.map((s) => (
                    <option key={s.key} value={s.key}>{s.label}</option>
                  ))}
                </select>
              </div>

              {/* Posts */}
              <div className="space-y-4">
                {filteredPosts.length === 0 ? (
                  <div className="text-center py-16 text-muted-foreground">
                    <MessageSquare className="w-12 h-12 mx-auto mb-3 opacity-30" />
                    <p>No posts found matching your search</p>
                  </div>
                ) : (
                  filteredPosts.map((post, i) => (
                    <PostCard
                      key={post.id}
                      post={post}
                      index={i}
                      expanded={expandedPost === post.id}
                      onToggle={() => setExpandedPost(expandedPost === post.id ? null : post.id)}
                      liked={likedPosts.has(post.id)}
                      onLike={() => toggleLike(post.id)}
                      bookmarked={bookmarkedPosts.has(post.id)}
                      onBookmark={() => toggleBookmark(post.id)}
                      onNavigate={(id) => navigate(`/university/${id}`)}
                    />
                  ))
                )}
              </div>
            </div>

            {/* Sidebar */}
            <aside className="w-full lg:w-80 shrink-0 space-y-6">
              {/* Write post CTA */}
              <div className="p-5 rounded-2xl bg-card border border-border">
                <h3 className="font-bold text-foreground mb-2">Share Your Story</h3>
                <p className="text-sm text-muted-foreground mb-4">Help other students by sharing your university experience, asking questions, or posting reviews.</p>
                <button className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium hero-gradient text-primary-foreground hover:opacity-90 transition-all">
                  <Plus className="w-4 h-4" /> Create Post
                </button>
                <p className="text-xs text-muted-foreground mt-2 text-center">Sign in required to post</p>
              </div>

              {/* Trending Tags */}
              <div className="p-5 rounded-2xl bg-card border border-border">
                <h3 className="font-bold text-foreground mb-3 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-primary" /> Trending Topics
                </h3>
                <div className="flex flex-wrap gap-2">
                  {["NUST", "LUMS", "Entry Test", "FAST", "CS", "MBBS", "Scholarships", "Hostel Life", "ECAT", "NOP", "IBA", "Engineering", "Medical", "GIKI"].map((tag) => (
                    <button
                      key={tag}
                      onClick={() => setSearch(tag)}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium bg-accent text-accent-foreground hover:bg-primary/10 hover:text-primary transition-colors border border-border"
                    >
                      #{tag}
                    </button>
                  ))}
                </div>
              </div>

              {/* Top Contributors */}
              <div className="p-5 rounded-2xl bg-card border border-border">
                <h3 className="font-bold text-foreground mb-3 flex items-center gap-2">
                  <Star className="w-4 h-4 text-secondary" /> Top Contributors
                </h3>
                <div className="space-y-3">
                  {[
                    { name: "Hammad Sheikh", uni: "IBA Karachi", posts: 15, avatar: "HS" },
                    { name: "Ahmed Raza", uni: "NUST", posts: 12, avatar: "AR" },
                    { name: "Aisha Malik", uni: "AKU", posts: 10, avatar: "AM" },
                    { name: "Sara Ahmed", uni: "LUMS", posts: 9, avatar: "SA" },
                    { name: "Rehan Chaudhry", uni: "UET Lahore", posts: 8, avatar: "RC" },
                  ].map((c, i) => (
                    <div key={c.name} className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full hero-gradient flex items-center justify-center text-xs font-bold text-primary-foreground shrink-0">
                        {c.avatar}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">{c.name}</p>
                        <p className="text-xs text-muted-foreground">{c.uni} · {c.posts} posts</p>
                      </div>
                      <span className="text-xs font-bold text-primary">#{i + 1}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Community Guidelines */}
              <div className="p-5 rounded-2xl bg-accent/30 border border-border">
                <h3 className="font-bold text-foreground mb-2 text-sm">Community Guidelines</h3>
                <ul className="space-y-1.5 text-xs text-muted-foreground">
                  <li>✅ Be respectful and constructive</li>
                  <li>✅ Share honest, personal experiences</li>
                  <li>✅ Help others with genuine advice</li>
                  <li>❌ No spam or promotional content</li>
                  <li>❌ No offensive or discriminatory language</li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

function PostCard({
  post,
  index,
  expanded,
  onToggle,
  liked,
  onLike,
  bookmarked,
  onBookmark,
  onNavigate,
}: {
  post: CommunityPost;
  index: number;
  expanded: boolean;
  onToggle: () => void;
  liked: boolean;
  onLike: () => void;
  bookmarked: boolean;
  onBookmark: () => void;
  onNavigate: (id: string) => void;
}) {
  const cfg = categoryConfig[post.category];
  const CategoryIcon = cfg.icon;
  const likeCount = liked ? post.likes + 1 : post.likes;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04 }}
      className="rounded-2xl bg-card border border-border hover:border-primary/20 hover:shadow-md transition-all duration-300 overflow-hidden"
    >
      <div className="p-5">
        {/* Header */}
        <div className="flex items-start gap-3 mb-3">
          <div className="w-10 h-10 rounded-full hero-gradient flex items-center justify-center text-sm font-bold text-primary-foreground shrink-0">
            {post.avatar}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-semibold text-sm text-foreground">{post.author}</span>
              {post.pinned && (
                <span className="flex items-center gap-0.5 text-xs text-primary font-medium">
                  <Pin className="w-3 h-3" /> Pinned
                </span>
              )}
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <button
                onClick={() => post.universityId && onNavigate(post.universityId)}
                className={`hover:text-primary transition-colors ${post.universityId ? "cursor-pointer" : "cursor-default"}`}
              >
                {post.university}
              </button>
              <span>·</span>
              <span>{timeAgo(post.createdAt)}</span>
            </div>
          </div>
          <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border shrink-0 ${cfg.color}`}>
            <CategoryIcon className="w-3 h-3" /> {categoryLabels[post.category]}
          </span>
        </div>

        {/* Title & Content */}
        <h3 className="font-bold text-foreground text-base mb-2 cursor-pointer hover:text-primary transition-colors" onClick={onToggle}>
          {post.title}
        </h3>
        <p className={`text-sm text-muted-foreground leading-relaxed whitespace-pre-line ${!expanded ? "line-clamp-3" : ""}`}>
          {post.content}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mt-3">
          {post.tags.map((tag) => (
            <span key={tag} className="px-2 py-0.5 rounded-lg text-xs bg-muted text-muted-foreground">
              #{tag}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4 mt-4 pt-3 border-t border-border">
          <button
            onClick={onLike}
            className={`flex items-center gap-1.5 text-sm transition-colors ${liked ? "text-primary font-medium" : "text-muted-foreground hover:text-primary"}`}
          >
            <ThumbsUp className={`w-4 h-4 ${liked ? "fill-current" : ""}`} />
            {likeCount}
          </button>
          <button onClick={onToggle} className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors">
            <MessageCircle className="w-4 h-4" />
            {post.comments.length} {post.comments.length === 1 ? "reply" : "replies"}
          </button>
          <button
            onClick={onBookmark}
            className={`flex items-center gap-1.5 text-sm transition-colors ${bookmarked ? "text-secondary font-medium" : "text-muted-foreground hover:text-secondary"}`}
          >
            <Bookmark className={`w-4 h-4 ${bookmarked ? "fill-current" : ""}`} />
          </button>
          <button className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors ml-auto">
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Comments */}
      <AnimatePresence>
        {expanded && post.comments.length > 0 && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-t border-border bg-muted/30 overflow-hidden"
          >
            <div className="p-5 space-y-4">
              {post.comments.map((comment) => (
                <div key={comment.id} className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-xs font-bold text-accent-foreground shrink-0">
                    {comment.avatar}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-medium text-foreground">{comment.author}</span>
                      <span className="text-xs text-muted-foreground">{timeAgo(comment.createdAt)}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{comment.content}</p>
                    <button className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary mt-1 transition-colors">
                      <ThumbsUp className="w-3 h-3" /> {comment.likes}
                    </button>
                  </div>
                </div>
              ))}

              {/* Reply input placeholder */}
              <div className="flex gap-3 pt-2">
                <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-xs font-bold text-muted-foreground shrink-0">?</div>
                <input
                  type="text"
                  placeholder="Sign in to reply..."
                  className="flex-1 px-3 py-2 rounded-xl border border-border bg-card text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
                  readOnly
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default Community;
