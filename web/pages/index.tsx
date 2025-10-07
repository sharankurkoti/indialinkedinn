import React, { useEffect, useState } from 'react';
import axios from 'axios';
import PostCard from '../components/PostCard';
import Header from '../components/Header';

type Post = {
  id: string;
  content: string;
  author: { id: string; name: string; headline?: string; avatarUrl?: string };
  createdAt: string;
};

// inside component where a textarea exists
const createPost = async () => {
  try {
    await axios.post('/api/proxy/posts', { authorId: loggedInUser.id, content: newPost });
    // refresh feed
  } catch(e) { console.error(e) }
};

export default function Home() {
  const [posts, setPosts] = useState<Post[]>([]);
  useEffect(() => {
    axios.get('/api/proxy/posts') // you can proxy to backend in dev
      .then(r => setPosts(r.data))
      .catch(e => console.error(e));
  }, []);
  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <main className="max-w-5xl mx-auto p-4 grid md:grid-cols-3 gap-6">
        <aside className="hidden md:block"> {/* sidebar */} </aside>
        <section className="md:col-span-2">
          <div className="mb-4">
            <textarea className="w-full p-3 rounded border" placeholder="Share an article, photo, or thought..." />
            <button className="mt-2 px-4 py-2 bg-blue-600 text-white rounded">Post</button>
          </div>
          {posts.map(p => <PostCard key={p.id} post={p} />)}
        </section>
      </main>
    </div>
  );
}
