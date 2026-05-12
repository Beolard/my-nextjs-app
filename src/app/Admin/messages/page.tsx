"use client";

import { useEffect, useState } from "react";

interface ContactMessage {
  _id: string;
  name: string;
  email: string;
  subject?: string;
  message: string;
  reply?: string;
  createdAt: string;
}

export default function AdminMessages() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [replyText, setReplyText] = useState<{ [key: string]: string }>({});
  const [sending, setSending] = useState<{ [key: string]: boolean }>({});
  const [deleting, setDeleting] = useState<{ [key: string]: boolean }>({});

  // Fetch messages
  const fetchMessages = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/messages");
      const data = await res.json();
      setMessages(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  // Send reply
  const handleReply = async (id: string) => {
    if (!replyText[id]) return alert("Enter a reply message");
    setSending((prev) => ({ ...prev, [id]: true }));

    try {
      const res = await fetch(`http://localhost:5000/api/messages/${id}/reply`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reply: replyText[id] }),
      });

      if (!res.ok) throw new Error("Failed to send reply");

      // Update the message locally
      setMessages((prev) =>
        prev.map((msg) => (msg._id === id ? { ...msg, reply: replyText[id] } : msg))
      );

      setReplyText((prev) => ({ ...prev, [id]: "" }));
      alert("Reply sent successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to send reply");
    } finally {
      setSending((prev) => ({ ...prev, [id]: false }));
    }
  };

  // Delete message
  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this message?")) return;
    setDeleting((prev) => ({ ...prev, [id]: true }));

    try {
      const res = await fetch(`http://localhost:5000/api/messages/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) throw new Error("Failed to delete message");

      // Remove deleted message from state
      setMessages((prev) => prev.filter((msg) => msg._id !== id));
      alert("Message deleted successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to delete message");
    } finally {
      setDeleting((prev) => ({ ...prev, [id]: false }));
    }
  };

  if (loading) return <p className="text-center mt-10">Loading messages...</p>;

  return (
    <div className="max-w-6xl mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold mb-6">Contact Messages</h1>

      {messages.length === 0 && <p>No messages yet.</p>}

      {messages.map((msg) => (
        <div key={msg._id} className="border rounded-lg p-4 mb-4 shadow-sm bg-white">
          <p><strong>Name:</strong> {msg.name}</p>
          <p><strong>Email:</strong> {msg.email}</p>
          <p><strong>Subject:</strong> {msg.subject || "No subject"}</p>
          <p className="my-2"><strong>Message:</strong> {msg.message}</p>

          {msg.reply ? (
            <p className="text-green-700 font-medium">
              <strong>Reply:</strong> {msg.reply}
            </p>
          ) : (
            <div className="mt-2">
              <textarea
                rows={3}
                placeholder="Type your reply..."
                className="w-full border rounded-lg p-2 mb-2"
                value={replyText[msg._id] || ""}
                onChange={(e) => setReplyText((prev) => ({ ...prev, [msg._id]: e.target.value }))}
              />
              <button
                onClick={() => handleReply(msg._id)}
                disabled={sending[msg._id]}
                className="bg-yellow-200 hover:bg-yellow-300 text-black px-4 py-2 rounded-lg mr-2"
              >
                {sending[msg._id] ? "Sending..." : "Send Reply"}
              </button>
            </div>
          )}

          <button
            onClick={() => handleDelete(msg._id)}
            disabled={deleting[msg._id]}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg mt-2"
          >
            {deleting[msg._id] ? "Deleting..." : "Delete"}
          </button>
        </div>
      ))}
    </div>
  );
}
