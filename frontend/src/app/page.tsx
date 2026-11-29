"use client";

import { useState } from "react";

interface SearchResult {
  id: number;
  title: string;
  description: string;
}

interface SearchResponse {
  data: SearchResult[];
  durationMs: number;
  total: number;
}

interface SearchEngine {
  name: string;
  key: "normal" | "fulltext" | "elastic";
  description: string;
  color: string;
  result?: SearchResponse;
}

const initialEngines: SearchEngine[] = [
  {
    name: "Normal SQL Query",
    key: "normal",
    description: "Traditional database searching using LIKE / ILIKE",
    color: "blue",
  },
  {
    name: "PostgreSQL Full-Text",
    key: "fulltext",
    description: "PostgreSQL built-in full-text search",
    color: "purple",
  },
  {
    name: "Elasticsearch",
    key: "elastic",
    description: "Distributed search and indexing engine",
    color: "emerald",
  },
];

export default function Home() {
  const [query, setQuery] = useState("");
  const [engines, setEngines] = useState(initialEngines);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState("");

  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  const handleSearch = async () => {
    if (!query.trim()) return;

    setLoading(true);
    setError("");
    setSearched(false);

    setEngines(initialEngines);

    try {
      const searchPromises = initialEngines.map(async (engine) => {
        const response = await fetch(
          `${API_URL}/search/${engine.key}?q=${encodeURIComponent(query)}`
        );

        if (!response.ok) {
          throw new Error(`${engine.name} search failed`);
        }

        const result: SearchResponse = await response.json();

        return {
          ...engine,
          result,
        };
      });

      const results = await Promise.all(searchPromises);

      setEngines(results);
      setSearched(true);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  const fastestEngine = searched
    ? [...engines].sort(
        (a, b) =>
          (a.result?.durationMs ?? Infinity) -
          (b.result?.durationMs ?? Infinity)
      )[0]
    : null;

  const maxTime = Math.max(
    ...engines.map((engine) => engine.result?.durationMs ?? 0),
    1
  );

  return (
    <main className="min-h-screen bg-slate-950 text-white">

      {/* Navbar */}

      <nav className="border-b border-slate-800 px-8 py-5">
        <div className="mx-auto flex max-w-7xl items-center justify-between">

          <h1 className="text-xl font-bold">
            Search<span className="text-emerald-400">Bench</span>
          </h1>

          <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1 text-xs text-emerald-400">
            Performance Benchmark
          </span>

        </div>
      </nav>

      <div className="mx-auto max-w-7xl px-6 py-12">

        {/* Header */}

        <div className="mb-10 text-center">

          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-emerald-400">
            Search Performance Analyzer
          </p>

          <h2 className="text-4xl font-bold tracking-tight">
            Which Search Method is Faster?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-slate-400">
            Compare traditional SQL queries, PostgreSQL Full-Text Search,
            and Elasticsearch based on their search performance and
            response time.
          </p>

        </div>

        {/* Search Box */}

        <div className="mx-auto mb-12 max-w-3xl">

          <div className="flex gap-3 rounded-xl border border-slate-700 bg-slate-900 p-2">

            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSearch();
              }}
              placeholder="Search something... e.g. Computer Engineering"
              className="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm outline-none placeholder:text-slate-500"
            />

            <button
              onClick={handleSearch}
              disabled={loading || !query.trim()}
              className="rounded-lg bg-emerald-500 px-7 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? "Searching..." : "Compare Search"}
            </button>

          </div>

          {error && (
            <p className="mt-3 text-sm text-red-400">{error}</p>
          )}

        </div>

        {/* Performance Cards */}

        <div className="grid gap-5 md:grid-cols-3">

          {engines.map((engine) => (

            <div
              key={engine.key}
              className="rounded-xl border border-slate-800 bg-slate-900 p-6"
            >

              <div className="mb-5 flex items-center justify-between">

                <h3 className="font-semibold">
                  {engine.name}
                </h3>

                <span className="rounded-md bg-slate-800 px-2 py-1 text-xs text-slate-400">
                  {engine.key}
                </span>

              </div>

              <p className="mb-6 text-sm text-slate-400">
                {engine.description}
              </p>

              <p className="text-sm text-slate-500">
                Response Time
              </p>

              <h2 className="mt-2 text-3xl font-bold">

                {engine.result
                  ? `${engine.result.durationMs.toFixed(2)} ms`
                  : "--"}

              </h2>

              <div className="mt-5 border-t border-slate-800 pt-4">

                <p className="text-xs text-slate-500">
                  Records Retrieved
                </p>

                <p className="mt-1 text-lg font-semibold">

                  {engine.result?.total ?? "--"}

                </p>

              </div>

              {fastestEngine?.key === engine.key && (

                <div className="mt-4 rounded-lg bg-emerald-500/10 px-3 py-2 text-center text-sm font-medium text-emerald-400">
                  ⚡ Fastest Search
                </div>

              )}

            </div>

          ))}

        </div>

        {/* Performance Comparison */}

        <section className="mt-12 rounded-xl border border-slate-800 bg-slate-900 p-7">

          <h3 className="mb-2 text-xl font-bold">
            Response Time Comparison
          </h3>

          <p className="mb-8 text-sm text-slate-400">
            Lower response time indicates faster search execution.
          </p>

          {engines.map((engine) => {

            const time = engine.result?.durationMs;

            const percentage = time
              ? (time / maxTime) * 100
              : 0;

            return (

              <div key={engine.key} className="mb-7">

                <div className="mb-2 flex justify-between text-sm">

                  <span className="text-slate-300">
                    {engine.name}
                  </span>

                  <span className="font-semibold">
                    {time !== undefined
                      ? `${time.toFixed(2)} ms`
                      : "--"}
                  </span>

                </div>

                <div className="h-3 overflow-hidden rounded-full bg-slate-800">

                  <div
                    className="h-full rounded-full bg-emerald-400 transition-all duration-700"
                    style={{ width: `${percentage}%` }}
                  />

                </div>

              </div>

            );

          })}

        </section>

        {/* Search Results */}

        <section className="mt-12">

          <div className="mb-6 flex items-center justify-between">

            <h3 className="text-xl font-bold">
              Search Results
            </h3>

            {searched && (
              <span className="text-sm text-slate-400">
                Query: "{query}"
              </span>
            )}

          </div>

          <div className="grid gap-6 lg:grid-cols-3">

            {engines.map((engine) => (

              <div
                key={engine.key}
                className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900"
              >

                <div className="border-b border-slate-800 p-5">

                  <h4 className="font-semibold">
                    {engine.name}
                  </h4>

                  <p className="mt-1 text-xs text-slate-500">
                    {engine.result?.total ?? 0} results
                  </p>

                </div>

                <div className="max-h-96 overflow-y-auto p-5">

                  {!engine.result && (
                    <p className="text-sm text-slate-500">
                      Search to see results.
                    </p>
                  )}

                  {engine.result?.data.map((item) => (

                    <div
                      key={item.id}
                      className="mb-4 border-b border-slate-800 pb-4 last:border-0"
                    >

                      <h5 className="mb-2 font-medium text-emerald-400">
                        {item.title}
                      </h5>

                      <p className="text-sm leading-relaxed text-slate-400">
                        {item.description}
                      </p>

                    </div>

                  ))}

                  {engine.result?.data.length === 0 && (
                    <p className="text-sm text-slate-500">
                      No results found.
                    </p>
                  )}

                </div>

              </div>

            ))}

          </div>

        </section>

        {/* Footer */}

        <footer className="mt-16 border-t border-slate-800 py-8 text-center text-sm text-slate-500">

          SearchBench — Database Search Performance Comparison

        </footer>

      </div>

    </main>
  );
}