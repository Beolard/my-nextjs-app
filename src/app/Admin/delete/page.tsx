"use client";
import { useState } from "react";

export default function DeleteProductPage() {
  const [id, setId] = useState("");
  const [message, setMessage] = useState("");

  const handleDelete = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id) return alert("Enter product ID to delete");

    if (!confirm("Are you sure you want to delete this product?")) return;

    try {
      const res = await fetch(`http://localhost:5000/api/admin/${id}`, {
        method: "DELETE",
      });
      if (res.ok) setMessage("✅ Product deleted successfully!");
      else setMessage("❌ Failed to delete product");
    } catch (err) {
      console.error(err);
      setMessage("Error deleting product");
    }
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Delete Product</h1>
      <form onSubmit={handleDelete} className="flex flex-col gap-2 max-w-sm">
        <input
          type="text"
          placeholder="Enter Product ID"
          value={id}
          onChange={(e) => setId(e.target.value)}
          className="border p-2 rounded"
        />
        <button type="submit" className="bg-red-600 text-white px-4 py-2 rounded mt-2">
          Delete
        </button>
      </form>
      {message && <p className="mt-2 text-green-600">{message}</p>}
    </div>
  );
}
