'use client';

import { useEffect, useState } from 'react';
import api from '../api/api';

type PostNode = {
  id: number;
  title?: string;
  content: string;
  userId: number;
  userName: string;
  parentId: number | null;
  createdAt: string;
  avatar?: string;
  children: PostNode[];
};

interface PostTreeProps {
  refresh?: boolean;
}

interface ReplyProps {
  parentId: number;
  onReplied: () => void;
}

function ReplyPost({ parentId, onReplied }: ReplyProps) {
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!content.trim()) return;
    setLoading(true);

    try {
      const token = localStorage.getItem('token');
      if (!token) throw new Error('Belum login');

      await api.post(
        '/posts/reply',
        { content, parentId },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      onReplied();
      setContent('');
    } catch (err: any) {
      console.error(err);
      if (err.response?.status === 401) {
        alert('Anda harus login untuk membalas');
      } else {
        alert('Gagal mengirim reply');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-2 ml-6 flex flex-col gap-2">
  <textarea
  value={content}
  onChange={(e) => setContent(e.target.value)}
  rows={2}
   className="w-full p-2 border rounded text-black focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"
  placeholder="Reply..."
/>

      <button
        onClick={handleSubmit}
        disabled={loading}
        className="self-start px-4 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
      >
        {loading ? 'Mengirim...' : 'Reply'}
      </button>
    </div>
  );
}

export default function Posts({ refresh }: PostTreeProps) {
  const [posts, setPosts] = useState<PostNode[]>([]);
  const [replyingTo, setReplyingTo] = useState<number | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const fetchPosts = async () => {
    try {
      const res = await api.get('/posts');

      const mapPosts = (nodes: any[]): PostNode[] =>
        nodes.map((node) => ({
          id: node.id,
          title: node.title,
          content: node.content,
          userId: node.userId,
          userName: node.User?.username || 'Unknown',
          avatar: node.User?.avatar || '',
          parentId: node.parentId,
          createdAt: node.createdAt,
          children: mapPosts(node.children || []),
        }));

      setPosts(mapPosts(res.data));
    } catch (err) {
      console.error('Failed to fetch posts:', err);
    }
  };

  useEffect(() => {
    fetchPosts();
    setIsLoggedIn(typeof window !== 'undefined' && !!localStorage.getItem('token'));
  }, [refresh]);

  const renderPosts = (nodes: PostNode[]) => (
    <ul className="pl-0">
      {nodes.map((node) => (
        <li key={node.id} className="mb-4">
          <div className="p-3 border rounded-md bg-gray-50 flex gap-3">
            <img
              src={node.avatar || '/default-avatar.png'}
              className="w-10 h-10 rounded-full object-cover"
            />

            <div className="flex-1 flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <p className="font-semibold text-gray-800">{node.userName}</p>
                <span className="text-sm text-gray-500">
                  {new Date(node.createdAt).toLocaleString()}
                </span>
              </div>

              <p className="text-gray-700">{node.content}</p>

              {isLoggedIn && (
                <button
                  onClick={() =>
                    setReplyingTo(replyingTo === node.id ? null : node.id)
                  }
                  className="text-sm text-blue-500 hover:underline self-start"
                >
                  Reply
                </button>
              )}

              {replyingTo === node.id && isLoggedIn && (
                <ReplyPost
                  parentId={node.id}
                  onReplied={() => {
                    fetchPosts();
                    setReplyingTo(null);
                  }}
                />
              )}
            </div>
          </div>

          {node.children.length > 0 && (
            <div className="pl-6 mt-2 border-l-2 border-gray-300">
              {renderPosts(node.children)}
            </div>
          )}
        </li>
      ))}
    </ul>
  );

  return <div>{renderPosts(posts)}</div>;
}
