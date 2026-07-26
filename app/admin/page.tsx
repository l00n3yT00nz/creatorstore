"use client";

import { useState } from "react";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function AdminPage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [paypalLink, setPaypalLink] = useState("");
  const [image, setImage] = useState("");
  const [fileUrl, setFileUrl] = useState("");
  const [status, setStatus] = useState<string | null>(null);

  function slugify(text: string) {
    return text
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
  }

  async function handleSave() {
    setStatus("Saving...");

    if (!title || !price || !paypalLink) {
      setStatus("Title, price, and PayPal link are required.");
      return;
    }

    const { error } = await supabase.from("products").insert([
      {
        title,
        description,
        price: parseFloat(price),
        image,
        paypal_link: paypalLink,
        file_url: fileUrl,
        slug: slugify(title),
      },
    ]);

    if (error) {
      setStatus(`Error: ${error.message}`);
      return;
    }

    setStatus("Saved!");
    setTitle("");
    setDescription("");
    setPrice("");
    setPaypalLink("");
    setImage("");
    setFileUrl("");
  }

  return (
    <main className="min-h-screen bg-gray-100 p-10">
      <div className="mx-auto max-w-5xl">
        <h1 className="mb-8 text-4xl font-bold">CreatorStore Admin</h1>

        <div className="rounded-xl bg-white p-8 shadow">
          <h2 className="mb-6 text-2xl font-bold">Add Product</h2>

          <div className="space-y-4">
            <input
              type="text"
              placeholder="Product Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded border p-3"
            />

            <textarea
              placeholder="Description"
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full rounded border p-3"
            />

            <input
              type="text"
              placeholder="Price (e.g. 19.99)"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full rounded border p-3"
            />

            <input
              type="text"
              placeholder="PayPal Payment Link"
              value={paypalLink}
              onChange={(e) => setPaypalLink(e.target.value)}
              className="w-full rounded border p-3"
            />

            <input
              type="text"
              placeholder="Image URL"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              className="w-full rounded border p-3"
            />

            <input
              type="text"
              placeholder="File URL (Google Drive / Dropbox link to the downloadable file)"
              value={fileUrl}
              onChange={(e) => setFileUrl(e.target.value)}
              className="w-full rounded border p-3"
            />

            <button
              onClick={handleSave}
              className="rounded-lg bg-indigo-600 px-6 py-3 text-white hover:bg-indigo-700"
            >
              Save Product
            </button>

            {status && <p className="text-sm text-gray-600">{status}</p>}
          </div>
        </div>
      </div>
    </main>
  );
}