import { createClient } from "@supabase/supabase-js";
import ProductCard from "./components/ProductCard";

console.log("URL =", process.env.NEXT_PUBLIC_SUPABASE_URL);
console.log("KEY =", process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || "",
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ""
);

export default async function Home() {
  const { data: products, error } = await supabase
    .from("products")
    .select("*");

  console.log("PRODUCTS:", products);
  console.log("ERROR:", error);

  return (
    <main className="min-h-screen bg-white text-[#111111]">

      <header className="border-b border-gray-200">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <h1 className="text-xl font-bold">CreatorStore</h1>

          <div className="flex gap-6 text-sm">
            <a href="#">Products</a>
            <a href="#">Membership</a>
            <a href="#">About</a>
            <a href="#">Login</a>
          </div>
        </nav>
      </header>

      <section className="mx-auto max-w-5xl px-6 py-24">
        <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-indigo-600">
          Premium Digital Products
        </p>

        <h2 className="mb-6 text-6xl font-bold">
          Sell Your Knowledge.
          <br />
          Download Instantly.
        </h2>

        <p className="mb-10 max-w-2xl text-lg text-gray-600">
          Courses, guides, templates, playbooks, and digital resources.
        </p>

        <button className="bg-indigo-600 px-6 py-3 text-white">
          Browse Products
        </button>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24">
        <h3 className="mb-10 text-3xl font-bold">
          Featured Products
        </h3>

        <div className="grid gap-6 md:grid-cols-3">
          {products?.map((product) => (
            <ProductCard
              key={product.slug}
              category="Digital Product"
              title={product.title}
              description={product.description}
              price={`$${product.price}`}
            />
          ))}
        </div>
      </section>

    </main>
  );
}