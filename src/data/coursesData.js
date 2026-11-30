const createCourse = ({
  id,
  title,
  category,
  tagline,
  duration,
  quizOnly = false,
  beginnerTopics,
  intermediateTopics,
}) => ({
  id,
  title,
  category,
  tagline,
  duration,
  quizOnly,
  beginnerTopics,
  intermediateTopics,
});

const buildTopic = (id, title, videoUrl, labUrl, sections, quiz) => ({
  id,
  title,
  videoUrl: videoUrl || "https://www.youtube.com/watch?v=rfscVS0vtbw",
  labUrl: labUrl || "https://codesandbox.io",
  sections,
  quiz,
});

export const INITIAL_COURSES = [
  createCourse({
    id: "python",
    title: "Python Programming",
    category: "Core Languages",
    tagline: "From clean syntax and data structures to decorators, concurrency, and systems automation.",
    duration: "14 Weeks",
    beginnerTopics: [
      buildTopic(
        "py-b1",
        "1. Memory Model, Variables & Core Data Structures",
        "https://www.youtube.com/watch?v=kqtD5dpn9C8",
        "https://replit.com/languages/python3",
        [
          {
            heading: "Dynamic Typing & Object References",
            explanation:
              "In Python, variables do not store raw values in fixed memory boxes; instead, every variable name is a reference bound to a heap-allocated PyObject carrying a type pointer, reference count, and value payload. Understanding mutability versus immutability prevents subtle side effects when passing lists or dictionaries across helper functions.",
            codeExample: `items = ["nginx", "postgres", "redis"]\nalias = items\nalias.append("celery")\n\nprint(items is alias)  # True\nprint(items)           # ['nginx', 'postgres', 'redis', 'celery']`,
            takeaway: "Use copy.deepcopy() or explicit slicing (items[:]) whenever isolating mutable state.",
          },
          {
            heading: "Comprehensions & Generator Expressions",
            explanation:
              "List, set, and dictionary comprehensions express data transformations declaratively at C-speed inside the interpreter loop. When processing multi-gigabyte log files, swap square brackets for parentheses to build lazy generators that yield one record at a time without exhausting RAM.",
            codeExample: `ports = [22, 80, 443, 8080, 5432]\nprivileged = [p for p in ports if p < 1024]\nlazy_stream = (p * 10 for p in ports)\nprint(privileged, next(lazy_stream))`,
            takeaway: "Prefer generator expressions over list comprehensions for large streaming datasets.",
          },
        ],
        [
          {
            question: "What does `a is b` evaluate in Python?",
            options: [
              "Structural value equality between two objects",
              "Whether both variables reference the exact same object in memory",
              "Whether both variables share the same data type",
              "Whether an object is iterable",
            ],
            answer: 1,
          },
          {
            question: "Which built-in collection guarantees O(1) average lookup and unique keys?",
            options: ["tuple", "list", "dict", "deque"],
            answer: 2,
          },
        ]
      ),
      buildTopic(
        "py-b2",
        "2. Functions, Closures & Error Handling",
        "https://www.youtube.com/watch?v=9Os0o3wzS_I",
        "https://replit.com/languages/python3",
        [
          {
            heading: "First-Class Functions & Lexical Closures",
            explanation:
              "Functions in Python are first-class objects that can be assigned to variables, stored in dispatch tables, and returned from factory functions. A closure captures free variables from its enclosing scope even after the outer function finishes executing.",
            codeExample: `def rate_limiter(max_calls):\n    count = 0\n    def attempt():\n        nonlocal count\n        count += 1\n        return count <= max_calls\n    return attempt\n\ncheck = rate_limiter(2)\nprint(check(), check(), check())  # True True False`,
            takeaway: "Use `nonlocal` inside nested functions when mutating an immutable binding from an enclosing scope.",
          },
        ],
        [
          {
            question: "Which keyword allows an inner function to rebind a variable in its enclosing function scope?",
            options: ["global", "nonlocal", "static", "outer"],
            answer: 1,
          },
        ]
      ),
    ],
    intermediateTopics: [
      buildTopic(
        "py-i1",
        "3. Decorators, Context Managers & AsyncIO",
        "https://www.youtube.com/watch?v=t5Bo1Je9EmE",
        "https://replit.com/languages/python3",
        [
          {
            heading: "Building Deterministic Resource Managers",
            explanation:
              "Context managers implement `__enter__` and `__exit__` (or use `@contextmanager`) to guarantee deterministic teardown of network sockets, database transactions, and file descriptors—even when exceptions propagate.",
            codeExample: `from contextlib import contextmanager\nimport time\n\n@contextmanager\ndef benchmark(label):\n    start = time.perf_counter()\n    try:\n        yield\n    finally:\n        elapsed = (time.perf_counter() - start) * 1000\n        print(f"[{label}] {elapsed:.2f} ms")`,
            takeaway: "Always wrap `yield` inside `try...finally` when writing custom `@contextmanager` helpers.",
          },
        ],
        [
          {
            question: "Which two dunder methods define the Context Manager protocol in Python?",
            options: [
              "__init__ and __del__",
              "__enter__ and __exit__",
              "__iter__ and __next__",
              "__call__ and __await__",
            ],
            answer: 1,
          },
        ]
      ),
    ],
  }),

  createCourse({
    id: "it-essentials",
    title: "IT Essentials (Assessment Track)",
    category: "IT & Infrastructure",
    tagline: "Hardware architecture, BIOS/UEFI, OS troubleshooting, and CompTIA-aligned diagnostic exams.",
    duration: "8 Weeks",
    quizOnly: true,
    beginnerTopics: [
      buildTopic(
        "ite-b1",
        "1. PC Hardware, Motherboard Buses & Power Diagnostics",
        "",
        "",
        [],
        [
          {
            question: "Which component stores firmware settings and maintains the system real-time clock when AC power is disconnected?",
            options: ["NVMe Controller", "CMOS Battery (CR2032)", "Northbridge Heatsink", "TPM 2.0 Module"],
            answer: 1,
          },
          {
            question: "A workstation powers on with fans spinning, no display output, and emits repeating POST beeps. What is the first diagnostic step?",
            options: [
              "Reinstall Windows from USB",
              "Consult the motherboard beep-code table and reseat RAM/GPU modules",
              "Replace the SSD immediately",
              "Reset the router",
            ],
            answer: 1,
          },
        ]
      ),
    ],
    intermediateTopics: [
      buildTopic(
        "ite-i1",
        "2. Enterprise OS Recovery, Active Directory & Endpoint Security",
        "",
        "",
        [],
        [
          {
            question: "Which Windows command repairs corrupted system files using the local component store?",
            options: ["ipconfig /flushdns", "sfc /scannow", "chkdsk /r", "netstat -ano"],
            answer: 1,
          },
          {
            question: "Which partition style is required to boot modern UEFI systems on drives larger than 2 TB?",
            options: ["MBR", "FAT32", "GPT", "exFAT"],
            answer: 2,
          },
        ]
      ),
    ],
  }),

  createCourse({
    id: "linux",
    title: "Linux Systems & Shell",
    category: "IT & Infrastructure",
    tagline: "Filesystem hierarchy, permissions, systemd services, process control, and Bash scripting.",
    duration: "10 Weeks",
    beginnerTopics: [
      buildTopic(
        "lnx-b1",
        "1. Filesystem Hierarchy, Permissions & Standard Streams",
        "https://www.youtube.com/watch?v=sWbUDq4S6Y8",
        "https://bellard.org/jslinux/",
        [
          {
            heading: "POSIX Permissions & Octal Modes",
            explanation:
              "Every file and directory in Linux tracks owner, group, and other permissions across read (4), write (2), and execute (1). Directories require the execute (`+x`) bit for a user to traverse into them and access their inodes.",
            codeExample: `chmod 750 /opt/deploy/run.sh\nchown root:devops /opt/deploy/run.sh\nls -la /opt/deploy/run.sh`,
            takeaway: "750 grants full control to the owner, read/execute to the group, and zero access to everyone else.",
          },
        ],
        [
          {
            question: "What octal permission grants rwx to owner, r-x to group, and --- to others?",
            options: ["644", "755", "750", "700"],
            answer: 2,
          },
        ]
      ),
    ],
    intermediateTopics: [
      buildTopic(
        "lnx-i1",
        "2. systemd Unit Files, Journalctl & Network Socket Auditing",
        "https://www.youtube.com/watch?v=AtDQ8-4847I",
        "https://bellard.org/jslinux/",
        [
          {
            heading: "Writing Self-Healing systemd Services",
            explanation:
              "Production daemons run under systemd unit files in `/etc/systemd/system/`. Configuring `Restart=always` and `RestartSec=3` ensures crashed services automatically recover without human intervention.",
            codeExample: `[Unit]\nDescription=MastersHub Worker Service\nAfter=network.target\n\n[Service]\nExecStart=/usr/bin/python3 /srv/worker.py\nRestart=always\nRestartSec=3\n\n[Install]\nWantedBy=multi-user.target`,
            takeaway: "Run `systemctl daemon-reload` after editing any unit file before restarting the service.",
          },
        ],
        [
          {
            question: "Which command inspects live logs for a specific systemd unit named `nginx`?",
            options: [
              "journalctl -u nginx -f",
              "systemctl status --purge nginx",
              "dmesg -k nginx",
              "tail -f /etc/nginx/nginx.conf",
            ],
            answer: 0,
          },
        ]
      ),
    ],
  }),

  createCourse({
    id: "fullstack",
    title: "Full-Stack Web Engineering",
    category: "Web & Cloud",
    tagline: "React component architecture, REST APIs, JWT authentication, and relational persistence.",
    duration: "16 Weeks",
    beginnerTopics: [
      buildTopic(
        "fs-b1",
        "1. Component State, Unidirectional Data Flow & Hooks",
        "https://www.youtube.com/watch?v=SqcY0GlETPk",
        "https://codesandbox.io",
        [
          {
            heading: "Predictable UI Rendering from State",
            explanation:
              "Modern React applications treat UI as a pure function of state (`UI = f(state)`). Lifting shared state to the lowest common ancestor avoids duplicated sources of truth across sibling widgets.",
            codeExample: `function Counter() {\n  const [count, setCount] = React.useState(0);\n  return <button onClick={() => setCount(c => c + 1)}>Clicks: {count}</button>;\n}`,
            takeaway: "Always use functional state updates (`prev => prev + 1`) when the next state depends on the previous value.",
          },
        ],
        [
          {
            question: "Why should you pass an updater function to `setState` when incrementing a counter?",
            options: [
              "It skips re-rendering",
              "It guarantees access to the latest batched state snapshot",
              "It persists state to localStorage",
              "It mutates the state object directly",
            ],
            answer: 1,
          },
        ]
      ),
    ],
    intermediateTopics: [
      buildTopic(
        "fs-i1",
        "2. REST API Design, Idempotency & Role-Based Access Control",
        "https://www.youtube.com/watch?v=7nafaH9SddU",
        "https://codesandbox.io",
        [
          {
            heading: "Designing Predictable HTTP Contracts",
            explanation:
              "RESTful services map domain resources to nouns and use HTTP verbs (`GET`, `POST`, `PUT`, `DELETE`) with accurate status codes (`201 Created`, `401 Unauthorized`, `403 Forbidden`, `422 Unprocessable Entity`).",
            codeExample: `app.delete("/api/users/:id", requireAdmin, async (req, res) => {\n  await db.users.delete({ where: { id: req.params.id } });\n  res.status(204).send();\n});`,
            takeaway: "Distinguish 401 (unauthenticated) from 403 (authenticated, but lacking admin privileges).",
          },
        ],
        [
          {
            question: "Which HTTP status code indicates a user is authenticated but lacks permission for the resource?",
            options: ["400", "401", "403", "404"],
            answer: 2,
          },
        ]
      ),
    ],
  }),
];

const EXTRA_TRACKS = [
  ["java", "Java Enterprise", "Core Languages", "JVM internals, OOP architecture, Streams API, and Spring Boot microservices.", "14 Weeks"],
  ["go", "Go (Golang)", "Core Languages", "Goroutines, channels, interfaces, and high-throughput cloud network services.", "12 Weeks"],
  ["csharp", "C# & .NET", "Core Languages", "LINQ, async/await task scheduling, Entity Framework, and ASP.NET Core APIs.", "14 Weeks"],
  ["rust", "Rust Systems", "Core Languages", "Ownership, borrowing, lifetimes, fearless concurrency, and zero-cost abstractions.", "16 Weeks"],
  ["typescript", "TypeScript", "Core Languages", "Structural typing, generics, discriminated unions, and type-safe full-stack contracts.", "10 Weeks"],
  ["docker", "Docker & Containers", "Web & Cloud", "Multi-stage Dockerfiles, image layers, overlay networks, and Compose orchestration.", "8 Weeks"],
  ["kubernetes", "Kubernetes", "Web & Cloud", "Pods, Deployments, Services, Ingress controllers, ConfigMaps, and cluster scheduling.", "12 Weeks"],
  ["aws", "AWS Cloud Architecture", "Web & Cloud", "IAM least-privilege policies, VPC subnets, EC2, S3, RDS, and serverless Lambdas.", "14 Weeks"],
  ["devops", "DevOps & CI/CD", "Web & Cloud", "Automated test pipelines, GitHub Actions, Terraform IaC, and Prometheus observability.", "12 Weeks"],
  ["sql", "SQL & Database Design", "Data & AI", "Normalization, B-Tree indexing, query execution plans, transactions, and ACID isolation.", "10 Weeks"],
  ["applied-ai", "Applied AI & LLMs", "Data & AI", "Embeddings, vector search, Retrieval-Augmented Generation (RAG), and prompt evaluation.", "12 Weeks"],
  ["cybersecurity", "Cybersecurity", "IT & Infrastructure", "Threat modeling, OWASP Top 10 mitigation, cryptography, and packet inspection.", "14 Weeks"],
  ["networking", "Computer Networking", "IT & Infrastructure", "OSI/TCP-IP stack, IPv4/IPv6 subnetting, VLANs, BGP routing, and DNS resolution.", "12 Weeks"],
  ["cpp", "C & C++ Programming", "Core Languages", "Manual memory management, pointers, RAII, STL containers, and low-level performance.", "16 Weeks"],
];

EXTRA_TRACKS.forEach(([id, title, category, tagline, duration]) => {
  INITIAL_COURSES.push(
    createCourse({
      id,
      title,
      category,
      tagline,
      duration,
      beginnerTopics: [
        buildTopic(
          `${id}-b1`,
          `1. ${title} Foundations & Core Syntax`,
          "https://www.youtube.com/watch?v=zOjov-2OZ0E",
          "https://replit.com",
          [
            {
              heading: `Core Architectural Principles of ${title}`,
              explanation: `Every production system built with ${title} relies on predictable abstractions, clear separation of concerns, and deterministic error handling. Mastering the core toolchain early prevents architectural bottlenecks as codebase complexity grows.`,
              codeExample: `// ${title} — Beginner Verification Checkpoint\nconsole.log("Environment initialized for ${title}");`,
              takeaway: `Establish clean project layout and automated verification tests from day one in ${title}.`,
            },
          ],
          [
            {
              question: `What is the primary goal of modularizing code in ${title}?`,
              options: [
                "Increasing binary file size",
                "Isolating responsibilities for easier testing and maintenance",
                "Eliminating all runtime memory allocation",
                "Bypassing compiler or runtime checks",
              ],
              answer: 1,
            },
          ]
        ),
      ],
      intermediateTopics: [
        buildTopic(
          `${id}-i1`,
          `2. ${title} Production Patterns & Optimization`,
          "https://www.youtube.com/watch?v=zOjov-2OZ0E",
          "https://replit.com",
          [
            {
              heading: `Scaling & Profiling ${title} Workloads`,
              explanation: `At intermediate and production scale, engineers measure latency percentiles, memory footprint, and concurrency bottlenecks before optimizing critical paths in ${title}.`,
              codeExample: `// ${title} — Intermediate Diagnostics\n// Measure throughput & latency under load`,
              takeaway: `Always benchmark before and after refactoring performance-critical modules in ${title}.`,
            },
          ],
          [
            {
              question: `Before optimizing a production ${title} service, what should an engineer do first?`,
              options: [
                "Rewrite the entire application from scratch",
                "Profile and measure actual latency or memory bottlenecks",
                "Disable error logging",
                "Remove automated tests",
              ],
              answer: 1,
            },
          ]
        ),
      ],
    })
  );
});