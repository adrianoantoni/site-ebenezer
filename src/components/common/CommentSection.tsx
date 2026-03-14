import React, { useState } from 'react';
import { MessageCircle, ThumbsUp, Heart, Send } from 'lucide-react';
import { Comment } from '../../types';

interface CommentProps {
  comment: Comment;
  onAddComment: (targetId: string, content: string, parentId?: string) => void;
  onReact: (id: string, type: 'like' | 'love') => void;
  targetId: string; // Needed for the inline reply form
}

const CommentItem: React.FC<CommentProps> = ({ comment, onAddComment, onReact, targetId }) => {
  const [isReplying, setIsReplying] = useState(false);
  const [replyText, setReplyText] = useState('');

  const handleInlineSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (replyText.trim()) {
      onAddComment(targetId, replyText, comment.id);
      setReplyText('');
      setIsReplying(false);
    }
  };

  return (
    <div className="flex gap-4 mb-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="w-12 h-12 rounded-full bg-slate-200 flex-shrink-0 flex items-center justify-center text-slate-500 font-bold uppercase shadow-sm">
        {comment.author.substring(0, 2)}
      </div>
      <div className="flex-1">
        <div className="bg-white p-4 rounded-xl rounded-tl-none border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start mb-1">
            <h4 className="font-bold text-slate-900 text-base">{comment.author}</h4>
            <span className="text-xs text-slate-400">{new Date(comment.date).toLocaleDateString()}</span>
          </div>
          <p className="text-slate-700 text-base md:text-lg whitespace-pre-wrap">{comment.content}</p>
        </div>

        <div className="mt-2 ml-2 flex gap-4 text-xs font-medium text-slate-500 items-center">
          <button
            onClick={() => onReact(comment.id, 'like')}
            className={`flex items-center gap-1 transition-all hover:text-blue-600 hover:scale-110 active:scale-95`}
          >
            <ThumbsUp size={14} className={comment.likes > 0 ? 'text-blue-600' : ''} />
            {comment.likes > 0 && <span className="text-blue-600">{comment.likes}</span>} Curtir
          </button>

          <button
            onClick={() => onReact(comment.id, 'love')}
            className={`flex items-center gap-1 transition-all hover:text-red-500 hover:scale-110 active:scale-95`}
          >
            <Heart size={14} className={comment.loves > 0 ? 'text-red-500' : ''} />
            {comment.loves > 0 && <span className="text-red-500">{comment.loves}</span>} Adoro
          </button>

          <button
            onClick={() => setIsReplying(!isReplying)}
            className="hover:text-primary-600 transition-colors font-semibold"
          >
            Responder
          </button>
        </div>

        {/* Inline Reply Form */}
        {isReplying && (
          <form onSubmit={handleInlineSubmit} className="mt-3 ml-2 flex gap-2 animate-in fade-in slide-in-from-top-1">
            <input
              type="text"
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              placeholder="Escreva sua resposta..."
              className="flex-1 border-slate-200 rounded-lg text-sm px-3 py-2 focus:ring-2 focus:ring-primary-500 outline-none"
              autoFocus
            />
            <button
              type="submit"
              className="bg-primary-600 text-white text-xs px-3 py-2 rounded-lg font-bold hover:bg-primary-700 transition"
            >
              Enviar
            </button>
            <button
              type="button"
              onClick={() => setIsReplying(false)}
              className="text-slate-400 text-xs px-2 hover:text-slate-600"
            >
              Cancelar
            </button>
          </form>
        )}

        {/* Nested Replies */}
        {comment.replies && comment.replies.length > 0 && (
          <div className="mt-4 pl-4 border-l-2 border-slate-100">
            {comment.replies.map(reply => (
              <CommentItem
                key={reply.id}
                comment={reply}
                onAddComment={onAddComment}
                onReact={onReact}
                targetId={targetId}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

interface CommentSectionProps {
  targetId: string;
  comments: Comment[];
  onAddComment: (targetId: string, content: string, parentId?: string) => void;
  onReact: (commentId: string, type: 'like' | 'love') => void;
}

export const CommentSection: React.FC<CommentSectionProps> = ({ targetId, comments, onAddComment, onReact }) => {
  const [mainCommentText, setMainCommentText] = useState('');

  const handleMainSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mainCommentText.trim()) {
      onAddComment(targetId, mainCommentText);
      setMainCommentText('');
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-10">
      <h3 className="text-2xl font-bold text-slate-900 mb-8 flex items-center gap-3">
        <MessageCircle className="text-primary-600" />
        Comentários ({comments.length + comments.reduce((acc, c) => acc + (c.replies?.length || 0), 0)})
      </h3>

      <form onSubmit={handleMainSubmit} className="mb-12 bg-white p-6 rounded-xl border border-slate-200 shadow-lg relative overflow-hidden group transition-all hover:shadow-xl">
        <div className="absolute top-0 left-0 w-1 h-full bg-primary-500" />
        <textarea
          value={mainCommentText}
          onChange={(e) => setMainCommentText(e.target.value)}
          placeholder="Compartilhe seus pensamentos, testemunhos ou dúvidas..."
          className="w-full border-slate-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent min-h-[150px] mb-4 p-5 resize-y text-lg text-slate-700 leading-relaxed bg-slate-50 focus:bg-white transition-colors"
          required
        />
        <div className="flex justify-end absolute bottom-4 right-4 animate-in fade-in zoom-in duration-300">
          <button
            type="submit"
            title="Enviar comentário"
            className="bg-blue-600/90 hover:bg-blue-700 text-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 hover:scale-105 backdrop-blur-sm"
          >
            <Send size={20} className="ml-0.5" />
          </button>
        </div>
      </form>

      <div className="space-y-6">
        {comments.length === 0 ? (
          <div className="text-center py-12 bg-slate-50 rounded-xl border border-dashed border-slate-200">
            <MessageCircle className="mx-auto h-12 w-12 text-slate-300 mb-3" />
            <p className="text-slate-500 italic">Nenhum comentário ainda. Seja o primeiro a participar!</p>
          </div>
        ) : (
          comments.map(comment => (
            <CommentItem
              key={comment.id}
              comment={comment}
              onAddComment={onAddComment}
              onReact={onReact}
              targetId={targetId}
            />
          ))
        )}
      </div>
    </div>
  );
};