import React, { useState } from "react";
import {
  LayoutDashboard,
  Users,
  BookOpen,
  CreditCard,
  ShieldPlus,
  FileText,
  Trash2,
  Plus,
  X,
} from "lucide-react";
import { useApp } from "../../context/AppContext";

export default function AdminWorkspace() {
  const {
    currentUser,
    users,
    admins,
    courses,
    payments,
    auditLogs,
    toggleUserStatus,
    toggleUserCourseUnlock,
    deleteUserAccount,
    resolvePayment,
    saveCourse,
    addAdminUser,
  } = useApp();

  const [tab, setTab] = useState("dashboard");
  const [userSearch, setUserSearch] = useState("");
  const [selectedCourseId, setSelectedCourseId] = useState(courses[0]?.id || "python");
  const [editingTopicTier, setEditingTopicTier] = useState("beginner");
  const [editingTopicIdx, setEditingTopicIdx] = useState(0);
  const [showAddAdminModal, setShowAddAdminModal] = useState(false);

  const [adminName, setAdminName] = useState("");
  const [adminEmail, setAdminEmail] = useState("");
  const [adminPassword, setAdminPassword] = useState("");
  const [adminRole, setAdminRole] = useState("System Admin");

  const activeCourse = courses.find((c) => c.id === selectedCourseId) || courses[0];
  const topicList =
    editingTopicTier === "intermediate"
      ? activeCourse?.intermediateTopics || []
      : activeCourse?.beginnerTopics || [];
  const activeTopic = topicList[editingTopicIdx] || topicList[0];

  const filteredUsers = users.filter((u) => {
    const q = userSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      u.name?.toLowerCase().includes(q) ||
      u.email?.toLowerCase().includes(q) ||
      u.studentId?.toLowerCase().includes(q)
    );
  });

  const handleAppendSection = async () => {
    if (!activeCourse || !activeTopic) return;
    const nextSections = [
      ...(activeTopic.sections || []),
      {
        heading: `New Section ${(activeTopic.sections?.length || 0) + 1}`,
        explanation: "Write detailed technical explanation here.",
        codeExample: "// Add worked example here",
        takeaway: "Key takeaway for this section.",
      },
    ];
    const updatedTopics = topicList.map((t, idx) =>
      idx === editingTopicIdx ? { ...t, sections: nextSections } : t
    );
    await saveCourse({
      ...activeCourse,
      [editingTopicTier === "intermediate" ? "intermediateTopics" : "beginnerTopics"]:
        updatedTopics,
    });
  };

  const handleSectionChange = async (secIdx, field, value) => {
    if (!activeCourse || !activeTopic) return;
    const nextSections = (activeTopic.sections || []).map((sec, idx) =>
      idx === secIdx ? { ...sec, [field]: value } : sec
    );
    const updatedTopics = topicList.map((t, idx) =>
      idx === editingTopicIdx ? { ...t, sections: nextSections } : t
    );
    await saveCourse({
      ...activeCourse,
      [editingTopicTier === "intermediate" ? "intermediateTopics" : "beginnerTopics"]:
        updatedTopics,
    });
  };

  const handleCreateAdmin = async (e) => {
    e.preventDefault();
    await addAdminUser({
      name: adminName,
      email: adminEmail,
      password: adminPassword,
      adminRole,
    });
    setAdminName("");
    setAdminEmail("");
    setAdminPassword("");
    setShowAddAdminModal(false);
  };

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "users", label: "User Management", icon: Users },
    { id: "courses", label: "Course & Notes", icon: BookOpen },
    { id: "payments", label: "₦5,000 Payments", icon: CreditCard },
    { id: "admins", label: "Admin Team", icon: ShieldPlus },
    { id: "logs", label: "Audit Logs", icon: FileText },
  ];

  return (
    <div className="mx-auto flex min-h-[calc(100vh-65px)] max-w-7xl flex-col lg:flex-row">
      <aside className="flex w-full flex-col justify-between border-b border-ash-200 bg-white p-4 lg:w-64 lg:border-b-0 lg:border-r">
        <div className="space-y-1">
          <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-ash-700">
            Admin Console
          </p>
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`flex w-full items-center gap-2.5 rounded px-3 py-2 text-left text-sm font-medium transition ${
                  tab === item.id
                    ? "bg-ash-900 text-white"
                    : "text-ash-800 hover:bg-ash-100"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-6 rounded border border-ash-200 bg-ash-50 p-3 text-xs">
          <p className="font-bold text-ash-900">{currentUser?.name || "Administrator"}</p>
          <p className="truncate text-ash-700">{currentUser?.email}</p>
          <p className="mt-1 font-medium text-ash-800">{currentUser?.role || "Admin"}</p>
        </div>
      </aside>

      <section className="flex-1 p-6">
        {tab === "dashboard" && (
          <div className="space-y-6">
            <h1 className="text-2xl font-bold text-ash-900">Platform Overview</h1>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <div className="rounded-lg border border-ash-200 bg-white p-5">
                <p className="text-xs uppercase text-ash-700">Registered Students</p>
                <p className="mt-1 text-3xl font-bold text-ash-900">{users.length}</p>
              </div>
              <div className="rounded-lg border border-ash-200 bg-white p-5">
                <p className="text-xs uppercase text-ash-700">Standalone Courses</p>
                <p className="mt-1 text-3xl font-bold text-ash-900">{courses.length}</p>
              </div>
              <div className="rounded-lg border border-ash-200 bg-white p-5">
                <p className="text-xs uppercase text-ash-700">Pending ₦5,000 Payments</p>
                <p className="mt-1 text-3xl font-bold text-ash-900">
                  {payments.filter((p) => p.status === "Pending").length}
                </p>
              </div>
              <div className="rounded-lg border border-ash-200 bg-white p-5">
                <p className="text-xs uppercase text-ash-700">Active Admins</p>
                <p className="mt-1 text-3xl font-bold text-ash-900">{admins.length}</p>
              </div>
            </div>
          </div>
        )}

        {tab === "users" && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h1 className="text-2xl font-bold text-ash-900">User Management (Live DB)</h1>
              <input
                type="text"
                placeholder="Filter by name, email, or ID..."
                value={userSearch}
                onChange={(e) => setUserSearch(e.target.value)}
                className="w-full rounded border border-ash-300 bg-white px-3 py-1.5 text-sm sm:w-72"
              />
            </div>

            <div className="overflow-x-auto rounded-lg border border-ash-200 bg-white">
              <table className="w-full border-collapse text-left text-sm">
                <thead className="border-b border-ash-200 bg-ash-50 text-xs uppercase text-ash-700">
                  <tr>
                    <th className="px-4 py-3">Student</th>
                    <th className="px-4 py-3">Beginner</th>
                    <th className="px-4 py-3">Unlocked Intermediate</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ash-100">
                  {filteredUsers.map((u) => (
                    <tr key={u.id}>
                      <td className="px-4 py-3">
                        <div className="font-semibold text-ash-900">{u.name}</div>
                        <div className="text-xs text-ash-700">
                          {u.email} • {u.studentId}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-xs font-medium text-emerald-800">Active</td>
                      <td className="px-4 py-3">
                        <div className="flex flex-wrap gap-1">
                          {(u.unlockedCourses || []).length === 0 ? (
                            <span className="text-xs text-ash-700">None (Locked)</span>
                          ) : (
                            (u.unlockedCourses || []).map((cid) => (
                              <button
                                key={cid}
                                type="button"
                                onClick={() => toggleUserCourseUnlock(u, cid)}
                                title="Click to lock"
                                className="rounded bg-ash-100 px-2 py-0.5 text-xs text-ash-900 hover:bg-red-100"
                              >
                                {cid} ×
                              </button>
                            ))
                          )}
                          <button
                            type="button"
                            onClick={() => toggleUserCourseUnlock(u, activeCourse?.id || "python")}
                            className="rounded border border-ash-300 px-2 py-0.5 text-xs text-ash-900 hover:bg-ash-100"
                          >
                            + Toggle {activeCourse?.id || "python"}
                          </button>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`rounded px-2 py-0.5 text-xs font-medium ${
                            u.status === "Active"
                              ? "bg-emerald-50 text-emerald-800"
                              : "bg-red-50 text-red-800"
                          }`}
                        >
                          {u.status}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => toggleUserStatus(u)}
                            className="rounded border border-ash-300 px-2.5 py-1 text-xs hover:bg-ash-100"
                          >
                            {u.status === "Active" ? "Disable" : "Enable"}
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteUserAccount(u)}
                            className="rounded border border-red-200 p-1 text-red-700 hover:bg-red-50"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filteredUsers.length === 0 && (
                    <tr>
                      <td colSpan={5} className="px-4 py-6 text-center text-ash-700">
                        No registered student accounts in Firestore yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === "courses" && activeCourse && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h1 className="text-2xl font-bold text-ash-900">Course &amp; Document Authoring</h1>
              <button
                type="button"
                onClick={handleAppendSection}
                className="inline-flex items-center gap-1.5 rounded bg-ash-900 px-4 py-2 text-sm font-medium text-white hover:bg-ash-800"
              >
                <Plus className="h-4 w-4" />
                <span>Append Section Block</span>
              </button>
            </div>

            <div className="flex flex-wrap gap-3">
              <select
                value={selectedCourseId}
                onChange={(e) => {
                  setSelectedCourseId(e.target.value);
                  setEditingTopicIdx(0);
                }}
                className="rounded border border-ash-300 bg-white px-3 py-2 text-sm"
              >
                {courses.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title}
                  </option>
                ))}
              </select>

              <select
                value={editingTopicTier}
                onChange={(e) => {
                  setEditingTopicTier(e.target.value);
                  setEditingTopicIdx(0);
                }}
                className="rounded border border-ash-300 bg-white px-3 py-2 text-sm"
              >
                <option value="beginner">Beginner Topics</option>
                <option value="intermediate">Intermediate Topics</option>
              </select>

              <select
                value={editingTopicIdx}
                onChange={(e) => setEditingTopicIdx(Number(e.target.value))}
                className="rounded border border-ash-300 bg-white px-3 py-2 text-sm"
              >
                {topicList.map((t, idx) => (
                  <option key={t.id} value={idx}>
                    {t.title}
                  </option>
                ))}
              </select>
            </div>

            {activeTopic && (
              <div className="space-y-4">
                {(activeTopic.sections || []).map((sec, sIdx) => (
                  <div
                    key={sIdx}
                    className="space-y-3 rounded-lg border border-ash-200 bg-white p-5"
                  >
                    <input
                      type="text"
                      value={sec.heading}
                      onChange={(e) => handleSectionChange(sIdx, "heading", e.target.value)}
                      className="w-full rounded border border-ash-300 px-3 py-2 text-base font-bold text-ash-900"
                    />
                    <textarea
                      rows={4}
                      value={sec.explanation}
                      onChange={(e) => handleSectionChange(sIdx, "explanation", e.target.value)}
                      className="w-full rounded border border-ash-300 px-3 py-2 text-sm text-ash-900"
                    />
                    <textarea
                      rows={3}
                      value={sec.codeExample || ""}
                      onChange={(e) => handleSectionChange(sIdx, "codeExample", e.target.value)}
                      className="w-full rounded border border-ash-300 bg-ash-50 px-3 py-2 font-mono text-xs text-ash-900"
                    />
                    <input
                      type="text"
                      value={sec.takeaway || ""}
                      onChange={(e) => handleSectionChange(sIdx, "takeaway", e.target.value)}
                      className="w-full rounded border border-ash-300 px-3 py-2 text-sm italic text-ash-900"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === "payments" && (
          <div className="space-y-4">
            <h1 className="text-2xl font-bold text-ash-900">₦5,000 GTBank Payment Submissions</h1>
            <div className="overflow-x-auto rounded-lg border border-ash-200 bg-white">
              <table className="w-full border-collapse text-left text-sm">
                <thead className="border-b border-ash-200 bg-ash-50 text-xs uppercase text-ash-700">
                  <tr>
                    <th className="px-4 py-3">Student</th>
                    <th className="px-4 py-3">Course</th>
                    <th className="px-4 py-3">Sender &amp; Ref</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Decision</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ash-100">
                  {payments.map((p) => (
                    <tr key={p.id}>
                      <td className="px-4 py-3">
                        <div className="font-semibold text-ash-900">{p.studentName}</div>
                        <div className="text-xs text-ash-700">{p.studentEmail}</div>
                      </td>
                      <td className="px-4 py-3">{p.courseTitle}</td>
                      <td className="px-4 py-3 text-xs">
                        <div>{p.senderName}</div>
                        <div className="text-ash-700">Ref: {p.reference}</div>
                      </td>
                      <td className="px-4 py-3">{p.status}</td>
                      <td className="px-4 py-3">
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => resolvePayment(p, "Approved")}
                            className="rounded bg-emerald-700 px-2.5 py-1 text-xs text-white"
                          >
                            Approve
                          </button>
                          <button
                            type="button"
                            onClick={() => resolvePayment(p, "Rejected")}
                            className="rounded bg-red-700 px-2.5 py-1 text-xs text-white"
                          >
                            Reject
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === "admins" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold text-ash-900">Administrator Accounts</h1>
              <button
                type="button"
                onClick={() => setShowAddAdminModal(true)}
                className="inline-flex items-center gap-1.5 rounded bg-ash-900 px-4 py-2 text-sm font-medium text-white"
              >
                <Plus className="h-4 w-4" />
                <span>Add Admin User</span>
              </button>
            </div>

            <div className="overflow-x-auto rounded-lg border border-ash-200 bg-white">
              <table className="w-full border-collapse text-left text-sm">
                <thead className="border-b border-ash-200 bg-ash-50 text-xs uppercase text-ash-700">
                  <tr>
                    <th className="px-4 py-3">Name</th>
                    <th className="px-4 py-3">Email</th>
                    <th className="px-4 py-3">Role</th>
                    <th className="px-4 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ash-100">
                  {admins.map((a) => (
                    <tr key={a.id}>
                      <td className="px-4 py-3 font-medium text-ash-900">{a.name}</td>
                      <td className="px-4 py-3 text-ash-800">{a.email}</td>
                      <td className="px-4 py-3 text-ash-800">{a.role}</td>
                      <td className="px-4 py-3 text-emerald-800">{a.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === "logs" && (
          <div className="space-y-4">
            <h1 className="text-2xl font-bold text-ash-900">Audit Logs</h1>
            <div className="space-y-2 rounded-lg border border-ash-200 bg-white p-4 text-sm">
              {auditLogs.map((log) => (
                <div
                  key={log.id}
                  className="flex flex-wrap items-center justify-between gap-2 border-b border-ash-100 py-2 last:border-b-0"
                >
                  <div>
                    <span className="font-semibold text-ash-900">{log.action}</span> —{" "}
                    <span className="text-ash-800">{log.target}</span>
                  </div>
                  <div className="text-xs text-ash-700">
                    {log.actor} • {log.timestamp}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {showAddAdminModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-lg border border-ash-200 bg-white p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between border-b border-ash-200 pb-3">
              <h2 className="text-lg font-bold text-ash-900">Add Admin User</h2>
              <button type="button" onClick={() => setShowAddAdminModal(false)}>
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleCreateAdmin} autoComplete="off" className="space-y-3">
              <div>
                <label className="mb-1 block text-xs font-semibold">Admin Role</label>
                <div className="flex gap-3 text-xs">
                  {["System Admin", "Content Admin", "Finance Admin"].map((r) => (
                    <label key={r} className="flex items-center gap-1">
                      <input
                        type="radio"
                        name="adminRole"
                        checked={adminRole === r}
                        onChange={() => setAdminRole(r)}
                      />
                      <span>{r}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold">Full Name</label>
                <input
                  type="text"
                  required
                  value={adminName}
                  onChange={(e) => setAdminName(e.target.value)}
                  className="w-full rounded border border-ash-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold">Email</label>
                <input
                  type="email"
                  required
                  value={adminEmail}
                  onChange={(e) => setAdminEmail(e.target.value)}
                  className="w-full rounded border border-ash-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold">Password</label>
                <input
                  type="password"
                  required
                  autoComplete="new-password"
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  className="w-full rounded border border-ash-300 px-3 py-2 text-sm"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddAdminModal(false)}
                  className="rounded border border-ash-300 px-4 py-2 text-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded bg-ash-900 px-4 py-2 text-sm font-medium text-white"
                >
                  Add Admin User
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}