import React, { useEffect, useState } from "react";
import Sidebar from "./commonfile/Sidebar";
import CardGrid from "./components/CardGrid";
import Pagination from "./commonfile/Pagination";
import FeedbackModal from "./components/FeedbackModal";
import { PostsUIProvider } from "./context/PostsUIContext";
import { useGetPostsQuery } from "./redux/posts/postApi";

export default function App() {
 
  const { data: posts = [], isFetching } = useGetPostsQuery();
  const [showLoading, setShowLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setShowLoading(false), 5000);
    return () => clearTimeout(t);
  }, []);

  const [feedbackOpen, setFeedbackOpen] = useState(false);

  if (showLoading || isFetching) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-2xl font-semibold">Loading...</div>
      </div>
    );
  }

  return (
    <PostsUIProvider posts={posts}>
      <div className="min-h-screen p-8">
        <div className="max-w-7xl mx-auto bg-white/80 rounded-2xl shadow-xl p-6">
          <div className="flex gap-6">
            <Sidebar onOpenFeedback={() => setFeedbackOpen(true)} />
            <div className="flex-1">
             
              <CardGrid />
              <div className="mt-6 flex justify-center">
                <Pagination />
              </div>
            </div>
          </div>
        </div>
      </div>

      <FeedbackModal open={feedbackOpen} onClose={() => setFeedbackOpen(false)} />
    </PostsUIProvider>
  );
}


