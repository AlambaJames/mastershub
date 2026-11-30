import React, { useState } from "react";
import { Lock, Unlock, BookOpen, CheckCircle2, Search } from "lucide-react";
import { useApp } from "../../context/AppContext";

export default function CatalogView({ onSelectCourse, onRequestUnlock, onRequireAuth }) {
  const { courses, currentUser, siteNotice } = useApp();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = ["All", "Core Languages", "Web & Cloud", "IT & Infrastructure", "Data & AI"];

  const filtered = courses.filter((c) => {
    const matchesCat = category === "All" || c.category === category;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      c.title.toLowerCase().includes(q) ||
      c.tagline.toLowerCase().includes(q) ||
      c.category.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  const isIntermediateUnlocked = (courseId) => {
    if (!currentUser || currentUser.role !== "student") return false;
    return (currentUser.unlockedCourses || []).includes(courseId);
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="mb-8 border-b border-ash-200 pb-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-ash-700">
          Structured Curriculum • 18 Tracks
        </p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-ash-900 sm:text-4xl">
          MastersHub Course Catalog
        </h1>
        <p className="mt-2 max-w-2xl text-base text-ash-700">{siteNotice}</p>
      </div>

      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded border px-3 py-1.5 text-sm transition ${
                category === cat
                  ? "border-ash-900 bg-ash-900 text-white"
                  : "border-ash-200 bg-white text-ash-800 hover:bg-ash-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-ash-700" />
          <input
            type="text"
            placeholder="Search courses..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded border border-ash-300 bg-white py-1.5 pl-9 pr-3 text-sm text-ash-900 focus:border-ash-900 focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((course) => {
          const unlocked = isIntermediateUnlocked(course.id);
          const beginnerCount = course.beginnerTopics?.length || 0;
          const interCount = course.intermediateTopics?.length || 0;

          return (
            <div
              key={course.id}
              className="flex flex-col justify-between rounded-lg border border-ash-200 bg-white p-5 shadow-xs transition hover:border-ash-900"
            >
              <div>
                <div className="mb-2 flex items-center justify-between gap-2 text-xs">
                  <span className="rounded bg-ash-100 px-2.5 py-0.5 font-medium text-ash-800">
                    {course.category}
                  </span>
                  <span className="text-ash-700">{course.duration}</span>
                </div>

                <h2 className="text-xl font-bold text-ash-900">{course.title}</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-ash-700">{course.tagline}</p>

                <div className="mt-4 space-y-2 border-t border-ash-100 pt-3 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-ash-900">
                      Beginner ({beginnerCount} {course.quizOnly ? "Exam Module" : "Topic"})
                    </span>
                    <span className="inline-flex items-center gap-1 rounded bg-emerald-50 px-2 py-0.5 font-medium text-emerald-800">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Free for Registered Accounts
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="font-medium text-ash-900">
                      Intermediate ({interCount} {course.quizOnly ? "Exam Module" : "Topic"})
                    </span>
                    {unlocked ? (
                      <span className="inline-flex items-center gap-1 rounded bg-emerald-50 px-2 py-0.5 font-medium text-emerald-800">
                        <Unlock className="h-3.5 w-3.5" />
                        Unlocked
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded bg-amber-50 px-2 py-0.5 font-medium text-amber-800">
                        <Lock className="h-3.5 w-3.5" />
                        ₦5,000 Locked
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-center gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    if (!currentUser) {
                      onRequireAuth();
                      return;
                    }
                    onSelectCourse(course, "beginner");
                  }}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded border border-ash-900 bg-ash-900 px-3 py-2 text-sm font-medium text-white transition hover:bg-ash-800"
                >
                  <BookOpen className="h-4 w-4" />
                  <span>{course.quizOnly ? "Start Beginner Exam" : "Study Beginner"}</span>
                </button>

                {unlocked ? (
                  <button
                    type="button"
                    onClick={() => onSelectCourse(course, "intermediate")}
                    className="rounded border border-ash-300 bg-ash-50 px-3 py-2 text-sm font-medium text-ash-900 hover:bg-ash-100"
                  >
                    Intermediate
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      if (!currentUser) {
                        onRequireAuth();
                        return;
                      }
                      onRequestUnlock(course);
                    }}
                    className="rounded border border-ash-300 bg-white px-3 py-2 text-sm font-medium text-ash-900 hover:bg-ash-100"
                  >
                    Unlock ₦5k
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
}