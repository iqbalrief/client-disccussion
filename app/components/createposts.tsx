'use client';

import { useState } from 'react';
import api from '../api/api';
import {jwtDecode } from 'jwt-decode';

interface StartPostProps {
  onCreated?: () => void;
}

interface TokenPayload {
  sub: number; // id user
  username?: string;
  iat?: number;
  exp?: number;
}

export default function StartPost({ onCreated }: StartPostProps) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title || !content) return alert('Title & Content required');

    // ambil token dari localStorage
    const token = localStorage.getItem('token');
    if (!token) return alert('You must be logged in to post');

    // decode token untuk dapat userId
    let userId: number;
    try {
      const decoded = jwtDecode<TokenPayload>(token);
      userId = decoded.sub;
    } catch (err) {
      return alert('Invalid token. Please login again.');
    }

    try {
      const res = await api.post('/posts', { title, content, userId }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      // sukses
      setTitle('');
      setContent('');
      onCreated?.();
      alert('Post created!');
    } catch (error: any) {
      alert('Failed to create post: ' + (error.response?.data?.message || error.message));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2 mb-6">
      <input
        className="border px-2 py-1"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        className="border px-2 py-1"
        placeholder="Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />
      <button className="bg-blue-500 text-white px-4 py-2" type="submit">
        Post
      </button>
    </form>
  );
}
