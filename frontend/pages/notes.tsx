import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import { useAuthStore } from "../store/auth";
import axios from "../utils/axiosInstance";

export default function NotesPage() {
  const router = useRouter();
  const token = useAuthStore((state) => state.accessToken);

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    if (!token) {
      router.push("/signin");
    }
  }, [token, router]);

  const handleCreateNote = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "/notes/",
        {
          note_title: title,
          note_content: content,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      alert("Note created successfully!");
      setTitle("");
      setContent("");
    } catch (err: any) {
      alert(
        "Failed to create note: " +
          (err.response?.data?.detail || "Server error")
      );
    }
  };

  return (
    <div className="min-h-screen bg-[#fdf6e3] flex flex-col items-center justify-center">
      <div className="bg-white shadow-md p-6 rounded w-[90%] max-w-lg border border-gray-200">
        <h2 className="text-2xl font-bold mb-4 text-center text-gray-800">
          Create a New Note
        </h2>
        <form onSubmit={handleCreateNote} className="space-y-4">
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full p-2 border rounded"
            required
          />
          <textarea
            placeholder="Content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full p-2 border rounded h-32"
            required
          />
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 w-full"
          >
            Create Note
          </button>
        </form>
      </div>
    </div>
  );
}
