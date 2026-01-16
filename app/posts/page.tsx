// app/post/page.tsx
'use client';

import { useState } from 'react';
import CreatePost from '../components/createposts';
import ReplyPosts from '../components/replyposts';

export default function PostPage() {
  const [refresh, setRefresh] = useState(false);

  const handleCreated = () => setRefresh(!refresh);

  const isLoggedIn = typeof window !== 'undefined' && !!localStorage.getItem('token');

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 p-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-center text-gray-900 dark:text-gray-50">
          Forum Discussion
        </h1>

        {isLoggedIn && <CreatePost onCreated={handleCreated} />}

        <div className="bg-white dark:bg-gray-800 rounded shadow p-4">
          <ReplyPosts refresh={refresh} />
        </div>
      </div>
    </div>
  );
}
