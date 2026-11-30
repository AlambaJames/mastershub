import React, { useState } from "react";
import { X, Terminal as TerminalIcon, Copy, Check } from "lucide-react";

const ENVIRONMENTS = [
  {
    id: "python",
    label: "Python 3",
    cmd: 'python3 -c "print(\\"MastersHub Python Runtime Ready\\")"',
    note: "Run local scripts or verify virtual environments.",
  },
  {
    id: "node",
    label: "Node.js",
    cmd: 'node -e "console.log(\\"MastersHub Node Runtime Ready\\")"',
    note: "Execute JavaScript/TypeScript tooling or API checks.",
  },
  {
    id: "linux",
    label: "Linux / Bash",
    cmd: "uname -a && df -h",
    note: "Inspect kernel version, filesystem mounts, and running services.",
  },
  {
    id: "docker",
    label: "Docker",
    cmd: "docker ps -a && docker images",
    note: "Check active containers, exposed ports, and local images.",
  },
  {
    id: "git",
    label: "Git",
    cmd: "git status && git log -n 5 --oneline",
    note: "Review repository state and recent commits.",
  },
  {
    id: "network",
    label: "Network Diag",
    cmd: "ping -c 3 8.8.8.8",
    note: "Verify DNS/ICMP reachability and baseline round-trip latency.",
  },
];

export default function TerminalLauncher({ isOpen, onClose }) {
  const [selectedId, setSelectedId] = useState("python");
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const current = ENVIRONMENTS.find((e) => e.id === selectedId) || ENVIRONMENTS[0];

  const handleCopy = () => {
    navigator.clipboard.writeText(current.cmd);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-2xl rounded-lg border border-ash-200 bg-white p-6 shadow-xl">
        <div className="mb-4 flex items-center justify-between border-b border-ash-200 pb-3">
          <div className="flex items-center gap-2">
            <TerminalIcon className="h-5 w-5 text-ash-900" />
            <h2 className="text-xl font-bold text-ash-900">Environment Terminal Launcher</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded p-1 text-ash-700 hover:bg-ash-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mb-4 flex flex-wrap gap-2">
          {ENVIRONMENTS.map((env) => (
            <button
              key={env.id}
              type="button"
              onClick={() => setSelectedId(env.id)}
              className={`rounded border px-3 py-1.5 text-sm ${
                env.id === selectedId
                  ? "border-ash-900 bg-ash-900 text-white"
                  : "border-ash-200 bg-ash-50 text-ash-900 hover:bg-ash-100"
              }`}
            >
              {env.label}
            </button>
          ))}
        </div>

        <p className="mb-3 text-sm text-ash-700">{current.note}</p>

        <div className="relative rounded border border-ash-800 bg-ash-900 p-4">
          <button
            type="button"
            onClick={handleCopy}
            className="absolute right-3 top-3 inline-flex items-center gap-1 rounded border border-ash-700 bg-ash-800 px-2.5 py-1 text-xs text-ash-50 hover:bg-ash-700"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copied ? "Copied" : "Copy"}</span>
          </button>
          <pre className="overflow-x-auto pr-20 text-sm text-emerald-300">
            <code>$ {current.cmd}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}