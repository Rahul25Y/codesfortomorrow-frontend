import React from "react";
import { usePostsUI } from "../context/PostsUIContext";

export default function Pagination() {
  const { visiblePosts, perPage, currentPage, setCurrentPage } = usePostsUI();
  const totalPages = Math.max(1, Math.ceil(visiblePosts.length / perPage));
  const goto = (p) => {
    if (p < 1) p = 1;
    if (p > totalPages) p = totalPages;
    setCurrentPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  let startPage = Math.max(1, currentPage - 1);
  let endPage = Math.min(totalPages, startPage + 2);
  startPage = Math.max(1, endPage - 2);
  const pageNumbers = [];
  for (let i = startPage; i <= endPage; i++) {
    pageNumbers.push(i);
  }

  return (
    <div className="flex items-center gap-4">
     
      <button
        onClick={() => goto(currentPage - 1)}
        disabled={currentPage === 1}
        className="px-3 py-1 rounded-full border disabled:opacity-50"
      >
        ‹
      </button>
      
      <div className="flex items-center gap-2">
        {pageNumbers.map((n) => (
          <button
            key={n}
            onClick={() => goto(n)}
            className={`w-8 h-8 rounded-full flex items-center justify-center ${
              n === currentPage
                ? "bg-white border font-semibold"
                : "bg-transparent text-gray-500"
            }`}
          >
            {n}
          </button>
        ))}
      </div>
      <button
        onClick={() => goto(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="px-3 py-1 rounded-full border disabled:opacity-50"
      >
        ›
      </button>
    </div>
  );
}
