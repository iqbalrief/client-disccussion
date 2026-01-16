'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import CreatePost from './components/createposts';
import ReplyPosts from './components/replyposts';

export default function Home() {
  const [refresh, setRefresh] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // cek token saat mount
  useEffect(() => {
    const token = localStorage.getItem('token');
    setIsLoggedIn(!!token);

    // optional: listen ke event storage (misal login di tab lain)
    const handleStorage = () => setIsLoggedIn(!!localStorage.getItem('token'));
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const handleCreated = () => setRefresh(!refresh);

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 p-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-50 mb-6 text-center">
          Forum Diskusi
        </h1>

        {!isLoggedIn && (
          <div className="flex justify-center gap-4 mb-8">
            <Link href="/login">Login</Link>
            <Link href="/register">Register</Link>
          </div>
        )}

        {isLoggedIn && (
          <div className="mb-8">
            <CreatePost onCreated={handleCreated} />
          </div>
        )}

        <div className="bg-white dark:bg-gray-800 rounded shadow p-4">
          <ReplyPosts refresh={refresh} />
        </div>
      </div>
    </div>
  );
}
