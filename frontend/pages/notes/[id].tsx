import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import axios from "../../utils/axiosInstance";
import { useAuthStore } from "../../store/auth";

export default function NoteDetailPage() {
  const { query, push } = useRouter();
  const token = useAuthStore((state) => state.accessToken);

  const [noteTitle, setNoteTitle] = useState("");
  const [noteContent, setNoteContent] = useState("");
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const noteId = query.id as string;

  useEffect(() => {
    if (!token) {
      push("/signin");
      return;
    }

    if (noteId) {
      axios
        .get(`/notes/${noteId}`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then((res) => {
          setNoteTitle(res.data.note_title);
          setNoteContent(res.data.note_content);
        })
        .catch((err) => {
          alert("Note not found");
          push("/");
        })
        .finally(() => setLoading(false));
    }
  }, [noteId, token]);

  const handleUpdate = async () => {
    setIsSubmitting(true);
    try {
      await axios.put(
        `/notes/${noteId}`,
        {
          note_title: noteTitle,
          note_content: noteContent,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      alert("Note updated successfully");
      push("/");
    } catch {
      alert("Failed to update note");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to permanently delete this note?"))
      return;
    try {
      await axios.delete(`/notes/${noteId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("Note deleted successfully");
      push("/");
    } catch {
      alert("Failed to delete note");
    }
  };

  if (loading)
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your note...</p>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 md:p-8">
      <div className="max-w-3xl mx-auto">
        <div className="backdrop-blur-lg bg-white/80 border border-white/10 shadow-sm rounded-2xl overflow-hidden hover:shadow-md transition-all duration-300">
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6">
            <h2 className="text-2xl font-bold text-white">Edit Note</h2>
            <p className="text-indigo-100 text-sm mt-1">
              Last updated: {new Date().toLocaleDateString()}
            </p>
          </div>

          <div className="p-6 space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Title
              </label>
              <input
                type="text"
                value={noteTitle}
                onChange={(e) => setNoteTitle(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all duration-200"
                placeholder="Note title"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Content
              </label>
              <textarea
                value={noteContent}
                onChange={(e) => setNoteContent(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all duration-200 min-h-[200px]"
                placeholder="Write your note content here..."
              />
            </div>
            <div className="flex flex-col sm:flex-row justify-between gap-4 pt-4 border-t border-gray-100">
              <button
                onClick={handleDelete}
                className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-red-100 bg-red-50 text-red-600 hover:bg-red-100 transition-all duration-200 hover:shadow-sm"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
                    clipRule="evenodd"
                  />
                </svg>
                Delete Note
              </button>

              <button
                onClick={handleUpdate}
                disabled={isSubmitting}
                className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:shadow-md transition-all duration-200 hover:scale-[1.02] active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <svg
                      className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    Saving...
                  </>
                ) : (
                  <>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Save Changes
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
