export default function HomePage() {
  return (
    <section className="w-full bg-white py-20">
      <div className="max-w-3xl mx-auto text-center px-4 space-y-6">
        <h1 className="text-4xl font-bold text-gray-900">
          Discover Your Next Event
        </h1>
        <p className="text-gray-600 text-lg">
          Explore concerts, workshops, and more. Find events that match your interests and join the fun.
        </p>
        <div className="flex justify-center gap-4 mt-6 flex-wrap">
          <a
            href="/events"
            className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
          >
            Explore Events
          </a>
          <a
            href="/auth/login"
            className="border border-blue-600 text-blue-600 px-6 py-2 rounded hover:bg-blue-50 transition"
          >
            Login
          </a>
        </div>
      </div>
    </section>
  );
}