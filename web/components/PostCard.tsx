import React from 'react';

export default function PostCard({ post }: any) {
  return (
    <article className="bg-white p-4 rounded shadow mb-4">
      <div className="flex items-start gap-3">
        <div className="h-10 w-10 rounded-full bg-gray-300" />
        <div className="flex-1">
          <div className="flex justify-between">
            <div>
              <div className="font-semibold">{post.author.name}</div>
              <div className="text-sm text-gray-500">{post.author.headline}</div>
            </div>
            <div className="text-sm text-gray-400">{new Date(post.createdAt).toLocaleString()}</div>
          </div>
          <p className="mt-2">{post.content}</p>
          <div className="mt-3 flex gap-3 text-sm text-gray-600">
            <button>Like</button>
            <button>Comment</button>
            <button>Share</button>
          </div>
        </div>
      </div>
    </article>
  );
}
