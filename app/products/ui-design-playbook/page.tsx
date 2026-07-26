export default function ProductPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-20">
      <h1 className="text-5xl font-bold">
        UI Design Playbook
      </h1>

      <p className="mt-6 text-xl text-gray-600">
        Learn modern interface design systems from scratch.
      </p>

      <div className="mt-12 h-80 rounded-xl bg-gradient-to-br from-indigo-100 to-purple-100"></div>

      <p className="mt-10 text-3xl font-bold">
        $29
      </p>

      <button className="mt-8 rounded-lg bg-indigo-600 px-8 py-4 text-white hover:bg-indigo-700">
        Buy Now
      </button>
    </main>
  );
}