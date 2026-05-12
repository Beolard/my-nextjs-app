"use client";
import { useState } from "react";

export default function CreateProduct() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState<number | "">("");
  const [category, setCategory] = useState("");
  const [subcategory, setSubcategory] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [description, setDescription] = useState(""); // ✅ New description field
  const [isFeatured, setIsFeatured] = useState(false);
  const [isBestsellers, setIsBestsellers] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !price || !category || !image || !description) {
      alert("Please fill in all fields");
      return;
    }

    const formData = new FormData();
    formData.append("name", name);
    formData.append("price", price.toString());
    formData.append("category", category);
    formData.append("subcategory", subcategory);
    formData.append("description", description); // ✅ Append description
    formData.append("image", image);
    formData.append("isFeatured", isFeatured.toString());
    formData.append("isBestsellers", isBestsellers.toString());

    try {
      const res = await fetch("http://localhost:5000/api/admin", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      alert(data.message || "Product created!");

      // Clear the form
      setName("");
      setPrice("");
      setCategory("");
      setSubcategory("");
      setDescription(""); // ✅ Clear description
      setImage(null);
      setIsFeatured(false);
      setIsBestsellers(false);
    } catch (error) {
      console.error(error);
      alert("Error creating product");
    }
  };

  return (
    <div className="p-4">
      <h1 className="text-xl font-semibold mb-3">Create Product</h1>
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-3 w-[400px] border p-4 rounded-lg shadow-sm"
      >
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

        {/* ✅ Description Input */}
        <textarea
          placeholder="Product Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="border p-2 rounded h-24"
        />

        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImage(e.target.files?.[0] || null)}
          className="border p-2 rounded"
        />

        <div className="flex gap-4 mt-2">
          <label className="flex items-center gap-1">
            <input
              type="checkbox"
              checked={isFeatured}
              onChange={(e) => setIsFeatured(e.target.checked)}
            />
            Featured
          </label>

          <label className="flex items-center gap-1">
            <input
              type="checkbox"
              checked={isBestsellers}
              onChange={(e) => setIsBestsellers(e.target.checked)}
            />
            Bestsellers
          </label>
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white py-2 rounded mt-2 hover:bg-blue-700"
        >
          Create Product
        </button>
      </form>
    </div>
  );
}
