import { MdGridView, MdViewList } from "react-icons/md";
import { usePostsUI } from "../context/PostsUIContext";

export default function Sidebar({ onOpenFeedback }) {
  const { view, toggleView, resetRemoved } = usePostsUI();

  return (
    <aside className="w-64 bg-[#f3f8fb] p-4 rounded-2xl flex flex-col gap-4 shadow-inner">
      <div className="bg-white rounded-xl p-4 shadow-sm">
        <div className="flex items-center gap-3">
          <img
            src="https://i.pravatar.cc/40"
            alt="user"
            className="w-10 h-10 rounded-full"
          />
          <div>
            <div className="text-sm text-gray-600">Hi Reader,</div>
            <div className="text-xs text-gray-400">Here's your News!</div>
          </div>
        </div>

        <div className="mt-4">
          <div className="text-xs text-gray-500 mb-2">View Toggle</div>
          <div className="flex gap-2">
            <button
              onClick={() => view !== "grid" && toggleView()}
              className={`flex-1 flex items-center justify-center gap-1 p-2 rounded-md border text-xs ${
                view === "grid" ? "bg-green-100" : "bg-white hover:bg-gray-50"
              } transition`}
            >
              <MdGridView className="w-4 h-4" />
              Grid
            </button>

            <button
              onClick={() => view !== "list" && toggleView()}
              className={`flex-1 flex items-center justify-center gap-1 p-2 rounded-md border text-xs ${
                view === "list" ? "bg-green-100" : "bg-white hover:bg-gray-50"
              } transition`}
            >
              <MdViewList className="w-4 h-4" />
              List
            </button>
          </div>
        </div>

        <div className="mt-4">
          <div className="text-xs text-gray-500 mb-2">Have a Feedback?</div>
          <button
            onClick={onOpenFeedback}
            className="bg-emerald-300 text-emerald-900 px-3 py-2 rounded-md font-semibold"
          >
            We're Listening!
          </button>
        </div>

        <div className="mt-4">
          <button
            onClick={resetRemoved}
            className="text-xs text-gray-500 underline"
          >
            Reset removed
          </button>
        </div>
      </div>
    </aside>
  );
}

