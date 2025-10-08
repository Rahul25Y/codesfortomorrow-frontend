
import React, { createContext, useContext, useMemo, useState } from "react";
const PostsUIContext = createContext(null);

export function PostsUIProvider({ children, posts }) {
  const [removedIds, setRemovedIds] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const perPage = 6;
  const [view, setView] = useState("grid");

  const removePost = (id) => {
    setRemovedIds((prev) => {
      if (prev.includes(id)) return prev;
      return [...prev, id];
    });
  };

  const resetRemoved = () => {
    setRemovedIds([]);
    setCurrentPage(1);
  };
  const toggleView = () => setView((v) => (v === "grid" ? "list" : "grid"));
  const visiblePosts = useMemo(
    () => posts.filter((p) => !removedIds.includes(p.id)),
    [posts, removedIds]
  );

  const adjustPageInRange = () => {
    const totalPages = Math.max(1, Math.ceil(visiblePosts.length / perPage));
    if (currentPage > totalPages) setCurrentPage(totalPages);
  };

  const value = {
    removedIds,
    currentPage,
    setCurrentPage,
    perPage,
    view,
    removePost,
    resetRemoved,
    toggleView,
    visiblePosts,
    adjustPageInRange,
  };

  return (
    <PostsUIContext.Provider value={value}>{children}</PostsUIContext.Provider>
  );
}

export function usePostsUI() {
  const ctx = useContext(PostsUIContext);
  if (!ctx) throw new Error("usePostsUI must be used within PostsUIProvider");
  return ctx;
}
