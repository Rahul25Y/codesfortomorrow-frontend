import React, { useEffect, useState } from "react";
import { usePostsUI } from "../context/PostsUIContext";
import Card from "./Card";
import PostModal from "./PostModal";

export default function CardGrid() {
  const { visiblePosts, currentPage, perPage, adjustPageInRange, view } =
    usePostsUI();
  const [selectedPost, setSelectedPost] = useState(null);

  useEffect(() => {
    adjustPageInRange();
  }, [visiblePosts.length]);

  const start = (currentPage - 1) * perPage;
  const pagePosts = visiblePosts.slice(start, start + perPage);

  return (
    <div className="p-4 bg-[#f6fbff] rounded-xl shadow-sm flex-1">
      <div
        className={`${
          view === "list"
            ? "flex flex-col gap-4"
            : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        }`}
      >
        {pagePosts.map((post) => (
          <Card
            key={post.id}
            post={post}
            view={view}
            onImageClick={() => setSelectedPost(post)}
          />
        ))}

        {pagePosts.length < perPage &&
          Array.from({ length: perPage - pagePosts.length }).map((_, idx) => (
            <div
              key={idx}
              className="bg-white rounded-lg p-4 h-44 shadow flex items-center justify-center text-gray-300"
            />
          ))}
      </div>

      {selectedPost && (
        <PostModal post={selectedPost} onClose={() => setSelectedPost(null)} />
      )}
    </div>
  );
}


