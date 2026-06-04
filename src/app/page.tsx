export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="h-screen flex flex-col justify-center items-center text-center px-6">
        <h1 className="text-7xl font-bold">
          Vikram Thakur
        </h1>

        <p className="text-2xl text-cyan-400 mt-4">
          AI & Data Science Engineer
        </p>

        <p className="max-w-2xl mt-6 text-slate-300">
          Final-year Computer Science Engineering student specializing
          in Data Science. Passionate about AI, Machine Learning,
          Analytics, and building real-world intelligent systems.
        </p>

        <div className="flex gap-4 mt-8">
          <button className="bg-cyan-500 px-6 py-3 rounded-lg">
            View Projects
          </button>

          <button className="border border-cyan-500 px-6 py-3 rounded-lg">
            Resume
          </button>
        </div>
      </section>
    </main>
  );
}