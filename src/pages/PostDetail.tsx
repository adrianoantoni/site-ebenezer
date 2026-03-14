import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useApp } from '../hooks/useApp';
import { User, Calendar, ArrowLeft, Heart, ThumbsUp, Share2 } from 'lucide-react';
import { CommentSection } from '../components/common/CommentSection';
import { OptimizedImage } from '../components/ui/OptimizedImage';

// Simple Markdown Renderer Component
const MarkdownRenderer: React.FC<{ content: string }> = ({ content }) => {
  if (!content) return null;

  // Split by double newline to create paragraphs
  const paragraphs = content.split(/\n\n+/);

  return (
    <div className="space-y-4">
      {paragraphs.map((paragraph, index) => {
        // Basic parsing for headers
        if (paragraph.startsWith('### ')) {
          return <h3 key={index} className="text-2xl font-bold text-slate-800 mt-6 mb-2">{paragraph.replace('### ', '')}</h3>
        }

        // Basic parsing for lists
        if (paragraph.trim().startsWith('- ')) {
          const items = paragraph.split('\n').filter(line => line.trim().startsWith('- '));
          return (
            <ul key={index} className="list-disc pl-5 space-y-1 text-slate-700">
              {items.map((item, i) => (
                <li key={i}>{parseInline(item.replace('- ', ''))}</li>
              ))}
            </ul>
          );
        }

        return <p key={index} className="text-xl leading-relaxed text-slate-700">{parseInline(paragraph)}</p>;
      })}
    </div>
  );
};

// Helper to parse inline styles (Bold, Italic, Link)
const parseInline = (text: string): React.ReactNode => {
  const parts = text.split(/(\*\*.*?\*\*|\*.*?\*|\[.*?\]\(.*?\))/g);

  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i} className="font-bold text-slate-900">{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('*') && part.endsWith('*')) {
      return <em key={i} className="italic">{part.slice(1, -1)}</em>;
    }
    // Simple link parser [Text](Url)
    const linkMatch = part.match(/\[(.*?)\]\((.*?)\)/);
    if (linkMatch) {
      return <a key={i} href={linkMatch[2]} target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:underline">{linkMatch[1]}</a>
    }
    return part;
  });
};

export const PostDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { posts, comments, addComment, togglePostReaction, toggleCommentReaction } = useApp();

  const post = posts.find(p => p.id === id);
  const postComments = comments.filter(c => c.postId === id);

  // Dynamic Title Effect
  useEffect(() => {
    if (post) {
      document.title = `${post.title} - Ecclesia`;
    }
    return () => {
      document.title = 'Ecclesia - Igreja Moderna';
    };
  }, [post]);

  if (!post) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center flex-col gap-4">
        <h2 className="text-2xl font-bold text-slate-900">Publicação não encontrada</h2>
        <Link to="/blog" className="text-primary-600 hover:underline">Voltar para o blog</Link>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen pb-20 pt-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        <Link to="/blog" className="inline-flex items-center text-slate-500 hover:text-primary-600 mb-8 transition-colors">
          <ArrowLeft size={20} className="mr-2" /> Voltar para o Blog
        </Link>

        {/* Article Header */}
        <div className="mb-8">
          <div className="flex gap-2 mb-4">
            {post.tags.map(tag => (
              <span key={tag} className="text-sm font-bold text-primary-600 bg-primary-50 px-3 py-1 rounded-full uppercase tracking-wide">
                {tag}
              </span>
            ))}
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6 leading-tight tracking-tight">{post.title}</h1>
          <div className="flex items-center gap-6 text-slate-500">
            <div className="flex items-center gap-2">
              <User size={18} /> <span className="font-medium">{post.author}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar size={18} /> <span>{new Date(post.date).toLocaleDateString()}</span>
            </div>
          </div>
        </div>

        {/* Featured Image */}
        <div className="rounded-2xl overflow-hidden shadow-xl mb-12 h-[600px]">
          <OptimizedImage src={post.imageUrl} alt={post.title} className="w-full h-full object-cover" priority={true} />
        </div>

        {/* Content using Markdown Renderer */}
        <div className="mb-12">
          <p className="text-2xl leading-relaxed text-slate-600 font-medium mb-10 pl-6 border-l-4 border-primary-500 italic">
            {post.excerpt}
          </p>
          <MarkdownRenderer content={post.content} />
        </div>

        {/* Reactions Bar */}
        <div className="border-t border-b border-slate-100 py-6 mb-12 flex items-center justify-between">
          <div className="flex gap-4">
            <button
              onClick={() => togglePostReaction(post.id, 'like')}
              className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all border hover:bg-slate-50`}
            >
              <ThumbsUp size={20} className={post.likes > 0 ? 'text-blue-600' : ''} />
              <span className="font-bold">{post.likes}</span>
              <span className="hidden sm:inline">Curtidas</span>
            </button>

            <button
              onClick={() => togglePostReaction(post.id, 'love')}
              className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all border hover:bg-slate-50`}
            >
              <Heart size={20} className={post.loves > 0 ? 'text-red-500' : ''} />
              <span className="font-bold">{post.loves}</span>
              <span className="hidden sm:inline">Amei</span>
            </button>
          </div>
          <button
            onClick={() => {
              const url = window.location.href;
              const title = post.title;
              if (navigator.share) {
                navigator.share({ title, url }).catch(console.error);
              } else {
                navigator.clipboard.writeText(url);
                // Ideally show a toast here, but simple alert for now if no toast context in scope easily
                alert('Link copiado para a área de transferência!');
              }
            }}
            className="text-slate-500 hover:text-primary-600 flex items-center gap-2"
          >
            <Share2 size={20} /> <span className="hidden sm:inline">Compartilhar</span>
          </button>
        </div>

        {/* Comments Section */}
        <CommentSection
          targetId={post.id}
          comments={postComments}
          onAddComment={addComment}
          onReact={toggleCommentReaction}
        />
      </div>
    </div>
  );
};