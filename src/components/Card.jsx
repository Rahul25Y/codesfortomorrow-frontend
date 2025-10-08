import React from "react";
import { usePostsUI } from "../context/PostsUIContext";

export default function Card({ post, onImageClick, view }) {
  const { removePost, visiblePosts, perPage, currentPage, setCurrentPage } =
    usePostsUI();

  const handleRemove = (id) => {
    removePost(id);

    setTimeout(() => {
      const visible = visiblePosts.filter((p) => p.id !== id);
      const totalPages = Math.max(1, Math.ceil(visible.length / perPage));
      if (currentPage > totalPages) setCurrentPage(totalPages);
    }, 0);
  };

  const trimmedBody =
    post.body.length > 110 ? post.body.slice(0, 110) + "..." : post.body;

  return (
    <div
      className={`relative bg-white rounded-lg p-4 shadow-md transition-transform duration-300 ${
        view === "list" ? "flex gap-4 items-start" : ""
      }`}
    >
      <button
        onClick={() => handleRemove(post.id)}
        className="absolute top-3 right-3 text-red-500 bg-red-50 rounded-full w-7 h-7 flex items-center justify-center text-xs"
        title="Remove"
      >
        ✕
      </button>

      <img
        src={`https://picsum.photos/320/200?random=${post.id}`}
        alt="thumb"
        onClick={onImageClick}
        className={`rounded-md ${
          view === "list"
            ? "w-28 h-28 object-cover flex-shrink-0"
            : "w-full h-36 object-cover mb-3"
        }`}
      />

      <div className="flex-1 flex flex-col justify-between">
        <div>
          <div className="text-xs text-gray-400 uppercase tracking-wide">
            {post.title.slice(0, 30)}
          </div>
          <div className="mt-2 text-sm font-semibold text-gray-700">
            {post.title.slice(0, 60)}
          </div>
          <div className="mt-2 text-xs text-gray-500">{trimmedBody}</div>
        </div>
        <div className="mt-3 text-xs text-gray-400">
          Mon, 21 Dec 2020 14:57 GMT
        </div>
      </div>
    </div>
  );
}
