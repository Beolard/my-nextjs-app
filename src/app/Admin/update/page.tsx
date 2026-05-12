"use client";
import { useState } from "react";

export default function UpdateProductPage() {
  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [price, setPrice] = useState<number | "">("");
  const [category, setCategory] = useState("");
  const [subcategory, setSubcategory] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // ✅ Fetch product details when user enters an ID
  const handleFetchProduct = async () => {
    if (!id) return alert("Please enter a Product ID");

    setLoading(true);
    try {
      const res = await fetch(`http://localhost:5000/api/admin/${id}`);
      const data = await res.json();

      if (res.ok && data.product) {
        setName(data.product.name);
        setPrice(data.product.price);
        setCategory(data.product.category);
        setSubcategory(data.product.subcategory);
        setDescription(data.product.description);
        setImage(data.product.image);
        setMessage("Product details loaded ✅");
      } else {
        setMessage("❌ Product not found");
        setName("");
        setPrice("");
        setCategory("");
        setSubcategory("");
        setDescription("");
        setImage("");
      }
    } catch (err) {
      console.error("Error fetching product:", err);
      setMessage("Error fetching product");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Update product
  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id || !name || !price || !category ||!description || !image) return alert("Fill all fields");

    try {
      const res = await fetch(`http://localhost:5000/api/admin/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, price, category, image }),
      });

      if (res.ok) setMessage("✅ Product updated successfully!");
      else setMessage("❌ Failed to update product");
    } catch (err) {
      console.error(err);
      setMessage("Error updating product");
    }
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Update Product</h1>

      {/* Fetch product section */}
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="Enter Product ID"
          value={id}
          onChange={(e) => setId(e.target.value)}
          className="border p-2 rounded w-full"
        />
        <button
          type="button"
          onClick={handleFetchProduct}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          {loading ? "Loading..." : "Fetch"}
        </button>
      </div>

      {/* Form to edit product */}
      <form onSubmit={handleUpdate} className="flex flex-col gap-2 max-w-sm">
        <input
          type="text"
          placeholder="Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2 rounded"
        />
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(Number(e.target.value))}
          className="border p-2 rounded"
        />
        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border p-2 rounded"
        />
        <input
          type="text"
          placeholder="Sub-Category"
          value={subcategory}
          onChange={(e) => setSubcategory(e.target.value)}
          className="border p-2 rounded"
        />
        <input
          type="text"
          placeholder="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="border p-2 rounded max-h-full"
        />
        <input
          type="text"
          placeholder="Image URL"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          className="border p-2 rounded"
        />

        <button
          type="submit"
          className="bg-yellow-500 text-white px-4 py-2 rounded mt-2"
        >
          Update
        </button>
      </form>

      {message && <p className="mt-3 text-green-700 font-medium">{message}</p>}

      {/* Optional: preview image */}
      {image && (
        <div className="mt-4">
          <p className="font-semibold mb-1">Image Preview:</p>
          <img
            src={image}
            alt="Product preview"
            className="w-48 h-48 object-cover rounded border"
          />
        </div>
      )}
    </div>
  );
}
