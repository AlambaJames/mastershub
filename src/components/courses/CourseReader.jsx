import React, { useState } from "react";
import { ArrowLeft, Lock, PlayCircle, ExternalLink, CheckCircle } from "lucide-react";
import { useApp } from "../../context/AppContext";

export default function CourseReader({
  course,
  initialTier = "beginner",
  onBack,
  onRequestUnlock,
}) {
  const { currentUser } = useApp();
  const [tier, setTier] = useState(initialTier);
  const isUnlocked =
    currentUser?.role === "student" && (currentUser.unlockedCourses || []).includes(course.id);

  const topics =
    tier === "intermediate" ? course.intermediateTopics || [] : course.beginnerTopics || [];
  const [activeTopicIdx, setActiveTopicIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [submittedQuiz, setSubmittedQuiz] = useState(false);

  const currentTopic = topics[activeTopicIdx] || topics[0];

  const handleSelectTier = (nextTier) => {
    setTier(nextTier);
    setActiveTopicIdx(0);
    setSelectedAnswers({});
    setSubmittedQuiz(false);
  };

  const score =
    currentTopic?.quiz?.reduce((acc, q, idx) => (selectedAnswers[idx] === q.answer ? acc + 1 : acc), 0) ||
    0;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <button
        type="button"
        onClick={onBack}
        className="mb-6 inline-flex items-center gap-1.5 rounded border border-ash-200 bg-white px-3 py-1.5 text-sm text-ash-900 hover:bg-ash-100"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Catalog</span>
      </button>

      <div className="mb-6 flex flex-col justify-between gap-4 border-b border-ash-200 pb-5 sm:flex-row sm:items-center">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-ash-700">
            {course.category} • {course.duration}
          </span>
          <h1 className="mt-1 text-3xl font-bold text-ash-900">{course.title}</h1>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => handleSelectTier("beginner")}
            className={`rounded border px-4 py-2 text-sm font-medium ${
              tier === "beginner"
                ? "border-ash-900 bg-ash-900 text-white"
                : "border-ash-200 bg-white text-ash-900"
            }`}
          >
            Beginner (Free)
          </button>
          <button
            type="button"
            onClick={() => handleSelectTier("intermediate")}
            className={`inline-flex items-center gap-1.5 rounded border px-4 py-2 text-sm font-medium ${
              tier === "intermediate"
                ? "border-ash-900 bg-ash-900 text-white"
                : "border-ash-200 bg-white text-ash-900"
            }`}
          >
            {!isUnlocked && <Lock className="h-3.5 w-3.5" />}
            <span>Intermediate (₦5,000)</span>
          </button>
        </div>
      </div>

      {tier === "intermediate" && !isUnlocked ? (
        <div className="rounded-lg border border-ash-200 bg-white p-8 text-center">
          <Lock className="mx-auto mb-3 h-10 w-10 text-ash-800" />
          <h2 className="text-2xl font-bold text-ash-900">Intermediate Track Locked</h2>
          <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-ash-700">
            Unlock Intermediate modules and assessments for <strong>{course.title}</strong> with a
            one-time <strong>₦5,000</strong> GTBank transfer verification.
          </p>
          <button
            type="button"
            onClick={() => onRequestUnlock(course)}
            className="mt-5 rounded bg-ash-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-ash-800"
          >
            Unlock Intermediate for ₦5,000
          </button>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-4">
          <aside className="space-y-2 lg:col-span-1">
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-ash-700">
              {course.quizOnly ? "Assessment Modules" : "Curriculum Topics"}
            </h3>
            {topics.map((t, i) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setActiveTopicIdx(i);
                  setSelectedAnswers({});
                  setSubmittedQuiz(false);
                }}
                className={`w-full rounded border px-3 py-2.5 text-left text-sm transition ${
                  i === activeTopicIdx
                    ? "border-ash-900 bg-ash-900 text-white"
                    : "border-ash-200 bg-white text-ash-900 hover:bg-ash-50"
                }`}
              >
                {t.title}
              </button>
            ))}
          </aside>

          <article className="space-y-6 rounded-lg border border-ash-200 bg-white p-6 lg:col-span-3">
            {currentTopic && (
              <>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ash-100 pb-4">
                  <h2 className="text-2xl font-bold text-ash-900">{currentTopic.title}</h2>
                  {!course.quizOnly && (
                    <div className="flex flex-wrap gap-2">
                      {currentTopic.videoUrl && (
                        <a
                          href={currentTopic.videoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 rounded border border-ash-300 px-3 py-1.5 text-xs font-medium text-ash-900 hover:bg-ash-100"
                        >
                          <PlayCircle className="h-4 w-4" />
                          <span>Lesson Video</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                      {currentTopic.labUrl && (
                        <a
                          href={currentTopic.labUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 rounded border border-ash-300 px-3 py-1.5 text-xs font-medium text-ash-900 hover:bg-ash-100"
                        >
                          <span>Practice Lab</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  )}
                </div>

                {course.quizOnly ? (
                  <div className="rounded border border-ash-200 bg-ash-50 p-4 text-sm text-ash-800">
                    <strong>IT Essentials Assessment Mode:</strong> This track is structured strictly
                    around diagnostic and exam-style questions below.
                  </div>
                ) : (
                  <div className="space-y-6">
                    {(currentTopic.sections || []).map((sec, idx) => (
                      <section key={idx} className="space-y-3 border-b border-ash-100 pb-5">
                        <h3 className="text-lg font-bold text-ash-900">{sec.heading}</h3>
                        <p className="text-base leading-relaxed text-ash-800">{sec.explanation}</p>
                        {sec.codeExample && (
                          <pre className="overflow-x-auto rounded border border-ash-200 bg-ash-900 p-4 text-xs leading-relaxed text-ash-50">
                            <code>{sec.codeExample}</code>
                          </pre>
                        )}
                        {sec.takeaway && (
                          <p className="rounded border-l-4 border-ash-900 bg-ash-50 px-3.5 py-2 text-sm italic text-ash-900">
                            Key Takeaway: {sec.takeaway}
                          </p>
                        )}
                      </section>
                    ))}
                  </div>
                )}

                {currentTopic.quiz && currentTopic.quiz.length > 0 && (
                  <div className="space-y-4 pt-2">
                    <h3 className="text-xl font-bold text-ash-900">
                      {course.quizOnly ? "Assessment Exam" : "Topic Knowledge Check"}
                    </h3>
                    {currentTopic.quiz.map((q, qIdx) => (
                      <div key={qIdx} className="rounded border border-ash-200 bg-ash-50 p-4">
                        <p className="mb-3 font-medium text-ash-900">
                          {qIdx + 1}. {q.question}
                        </p>
                        <div className="space-y-2">
                          {q.options.map((opt, oIdx) => {
                            const chosen = selectedAnswers[qIdx] === oIdx;
                            const isCorrect = submittedQuiz && q.answer === oIdx;
                            return (
                              <label
                                key={oIdx}
                                className={`flex cursor-pointer items-center gap-2.5 rounded border px-3 py-2 text-sm ${
                                  isCorrect
                                    ? "border-emerald-600 bg-emerald-50 text-emerald-950"
                                    : chosen
                                    ? "border-ash-900 bg-white text-ash-900"
                                    : "border-ash-200 bg-white text-ash-800"
                                }`}
                              >
                                <input
                                  type="radio"
                                  name={`q-${qIdx}`}
                                  checked={chosen}
                                  onChange={() =>
                                    setSelectedAnswers((prev) => ({ ...prev, [qIdx]: oIdx }))
                                  }
                                />
                                <span>{opt}</span>
                              </label>
                            );
                          })}
                        </div>
                      </div>
                    ))}

                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => setSubmittedQuiz(true)}
                        className="rounded bg-ash-900 px-5 py-2 text-sm font-medium text-white hover:bg-ash-800"
                      >
                        Submit Answers
                      </button>

                      {submittedQuiz && (
                        <div className="inline-flex items-center gap-2 rounded bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-900">
                          <CheckCircle className="h-4 w-4" />
                          <span>
                            Score: {score} / {currentTopic.quiz.length}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </>
            )}
          </article>
        </div>
      )}
    </div>
  );
}