export const PROFILE = {
  name: "Andrian-Maksym Balaichuk",
  role: "Senior C++ Software Engineer",
  location: "Bratislava, Slovakia",
  email: "adiukraine211@gmail.com",
  phone: "+421 908 433 795",
  github: "github.com/andrian-maksym-balaichuk-dev",
  githubUrl: "https://github.com/andrian-maksym-balaichuk-dev",
  linkedin: "linkedin.com/in/andrian-maksym-balaichuk",
  linkedinUrl: "https://www.linkedin.com/in/andrian-maksym-balaichuk/",
  website: "",
  summary:
    "I’m a Senior C++ Software Engineer specializing in performance-critical software. I work on routing algorithms, cross-platform SDKs and backend services, with a background in embedded systems. I own lane guidance in Sygic’s C++ navigation SDK, from architecture through integration and regression testing.",
  about: [
    "At Sygic, part of Eurowag, my work spans map data processing, graph search, API design and Android integration through JNI. I investigate where the routing engine spends time and how changes affect the routes drivers get. For trucks, that means testing how the engine handles vehicle dimensions, access restrictions and live traffic.",
    "I own features from architecture through implementation, integration and regression testing. One example is the lane guidance module, where I designed how the SDK turns map and route data into lane recommendations at complex junctions.",
    "At BSH Drives and Pumps, I developed embedded software for home appliances, built Conan-based tooling for hardware support packages and mentored junior engineers.",
    "Outside work, I build C++ tools and libraries. My public projects include anpcx for builds and dependency management, function_wrapper for multi-signature callables and AsmStudio for exploring how programs are optimized and executed.",
    "In those projects I also set up AI coding agents with written rules for code, tests and verification, and I keep learning agent automation.",
  ],
};

export const EXPERIENCE = [
  {
    company: "Sygic / Eurowag",
    location: "Bratislava, Slovakia",
    blurb: "Global navigation software company.",
    positions: [
      {
        role: "Senior C++ Developer (Sygic)",
        period: "08/2026 — Present",
        current: true,
        bullets: [
          "Own the lane guidance module in Sygic’s C++ SDK, from architecture and interface design through implementation, integration and regression testing.",
          "Designed the pipeline that turns route and map data into lane recommendations and 3D guidance at exits, forks and merges. Define how it handles incomplete lane connections and when guidance changes.",
          "Profile graph traversal and evaluate routing changes for cars and trucks. Compare calculation time, road selection and restriction compliance on repeatable routes with traffic and vehicle constraints.",
          "Maintain JNI bindings for Java and Kotlin apps. Diagnose native memory and object lifetime issues at the C++ boundary.",
        ],
        stack: ["C++", "Lane guidance", "Routing", "JNI", "Java / Kotlin"],
      },
      {
        role: "Middle C++ Developer (Sygic)",
        period: "07/2025 — 08/2026",
        bullets: [
          "Developed and profiled C++ graph traversal and route reconstruction algorithms.",
          "Extended routing APIs and investigated failures across the core engine and backend services.",
          "Transformed geographic datasets into indexed routing data and automated map processing and delivery through CI/CD pipelines.",
        ],
        stack: ["C++", "Graph algorithms", "Routing APIs", "CI/CD"],
      },
    ],
  },
  {
    company: "BSH Drives and Pumps",
    location: "Košice, Slovakia",
    blurb:
      "Subsidiary of BSH Bosch und Siemens Hausgeräte — embedded C++ for one of the world's largest home-appliance manufacturers. Worked across BSP / HAL, appliance UX/UI, and internal C++ tooling. Promoted from Junior to Middle over three years.",
    positions: [
      {
        role: "Middle C++ Software Developer",
        period: "06/2024 — 07/2025",
        bullets: [
          "Owned critical embedded C++ components end-to-end — design, implementation, performance, and long-term maintainability.",
          "Designed and maintained a BSP / HAL layer: C++ abstractions over GPIO, I²C/SPI, timers and non-volatile storage, keeping product code portable across SoC revisions.",
          "Built a custom BSP / HAL package manager on top of Conan that sets up, versions and packs hardware-support modules into downstream projects.",
          "Contributed to appliance UX / UI for kitchen devices — coffee machines, fridges — running on constrained hardware.",
          "Mentored junior developers, drove code-review standards, and resolved production-grade bugs across assigned modules.",
        ],
        stack: ["C++17", "Embedded", "BSP / HAL", "Conan", "CMake", "Google Test"],
      },
      {
        role: "Junior C++ Software Developer",
        period: "06/2022 — 06/2024",
        bullets: [
          "Implemented embedded C++ features in production firmware under mentorship — following engineering best practices and BSH internal standards.",
          "Diagnosed and fixed bugs across assigned modules; contributed to module maintenance and platform stability.",
          "Built strong foundations in modern C++, OOP, and embedded software engineering on real product code.",
        ],
        stack: ["C++14 / 17", "Embedded", "Drivers", "Git", "Scrum"],
      },
    ],
  },
];

export const SKILLS = [
  { area: "Android integration", icon: "Smartphone", evidence: "JNI bindings and native object lifetime" },
  { area: "Lane guidance",       icon: "Route", evidence: "architecture, interfaces and regression testing of a C++ SDK module" },
  { area: "Routing performance", icon: "Gauge", evidence: "graph traversal profiling and route comparison for cars and trucks" },
  { area: "Map data",            icon: "Map", evidence: "geographic datasets indexed for routing, delivered through CI/CD" },
  { area: "Embedded tooling",    icon: "Package", evidence: "Conan packaging for board support modules" },
  { area: "Hardware interfaces", icon: "Cpu", evidence: "C++ layer over GPIO, I²C/SPI, timers and non-volatile storage" },
  { area: "Library design",      icon: "Boxes", evidence: "multi-signature type erasure in function_wrapper" },
  { area: "AI coding agents",    icon: "Bot", evidence: "repository rules and task skills for C++ style, tests, commits and verification" },
  { area: "Mentoring",           icon: "Users", evidence: "code reviews and junior developer support at BSH" },
];

export const TOOLBOX = "C++17 / 20 / 23 · STL · Boost · CMake · Conan · Google Test · Git · Linux · Python · SQL · Kubernetes · Helm · Azure";

// Examples follow each repository's README; the AsmStudio IR and result are real output.
export const PROJECTS = [
  {
    name: "anpcx",
    span: "lg:col-span-3",
    files: ["terminal"],
    url: "https://github.com/andrian-maksym-balaichuk-dev/anpcx",
    status: "In development · unreleased",
    problem: "Aiming to be for C++ what uv is for Python: one tool to create, add dependencies, build, run and test.",
    detail: "Drives CMake or Meson, Ninja or Make, Conan or vcpkg, and ccache or sccache, with no changes to an existing repository. When nothing changed, it skips configure and Conan.",
    examples: [
`anpcx init hello
cd hello
anpcx add fmt    # install and lock
anpcx run        # build and run
anpcx test`,
    ],
  },
  {
    name: "function_wrapper",
    span: "lg:col-span-3",
    files: ["add.cpp"],
    url: "https://github.com/andrian-maksym-balaichuk-dev/function_wrapper",
    status: "Header-only · C++17",
    problem: "One stored callable, multiple declared signatures.",
    detail: "The signature is picked at compile time: exact match ranks first, then reference and cv binding, then conversions. A noexcept signature accepts only nothrow-invocable targets. Copyable, move-only and non-owning (function_ref) variants cover ownership.",
    examples: [
`fw::function_wrapper<
    int(int, int),
    float(float, float)>
add = [](auto a, auto b) {
    return a + b;
};

int   r1 = add(1, 2);
float r2 = add(1.f, 2.f);`,
    ],
  },
  {
    name: "AsmStudio",
    span: "lg:col-span-4",
    files: ["sum.cpp", "sum.ir"],
    url: "https://github.com/andrian-maksym-balaichuk-dev/asm_studio",
    status: "Compiler playground",
    problem: "Makes the path from source to control flow and execution visible.",
    detail: "Programs lower to a shared IR. The simulator steps through its basic blocks; this loop takes 99 steps and returns 45.",
    examples: [
`// sum 0..9
sum.whileLoop(i < int64_t(10), [&] {
  sum.assign(total,
    add(expr(total), expr(i)));
  sum.assign(i,
    add(expr(i), expr(int64_t(1))));
});`,
`; loop blocks of its IR
.blk_1: ; while_cond_0
  v4 = const 10
  v5 = cmp.lt v1 v4
  brtrue v5 .blk_2 else .blk_3
.blk_2: ; while_body_0
  v6 = add v3 v1
  v3 = copy v6
  v7 = const 1
  v8 = add v1 v7
  v1 = copy v8
  jmp .blk_1`,
    ],
  },
  {
    name: "cpp-cmake-conan",
    span: "lg:col-span-2",
    files: ["terminal"],
    url: "https://github.com/andrian-maksym-balaichuk-dev/cpp-cmake-conan",
    status: "Project template · C++23",
    problem: "A starting point for C++ projects, from small tools to large codebases.",
    detail: "Library, app, tests and benchmarks with sanitizer and clang-tidy presets, CI on Linux, macOS and Windows, and Conan packaging. AGENTS.md and six skills tell coding agents how to write, test and verify changes.",
    examples: [
`cmake --workflow --preset debug
cmake --workflow --preset asan
cmake --workflow --preset tidy
cmake --workflow --preset release`,
    ],
  },
];

// A real session recorded from anpcx. Paths are shortened and most lines trimmed; do not invent new ones.
export const DEMO = {
  note: "Replay of a session recorded on 21 December 2026 on an Apple M4. Output is trimmed and playback speed is not real time.",
  stages: ["Conan", "Configure", "Compile and link"],
  steps: [
    {
      label: "1 · add fmt", command: "anpcx add fmt", time: "4.37 s", stages: ["ran", "not needed", "not needed"],
      output: [
        "fmt/12.2.1: Downloaded recipe revision",
        "fmt/12.2.1: Building from source",
        "Install finished successfully",
        "updated hello/anpcx.toml",
      ],
    },
    {
      label: "2 · first run", command: "anpcx run", time: "1.31 s", stages: ["skipped", "ran", "ran"],
      output: [
        "-- Configuring done (1.0s)",
        "[1/2] Building CXX object main.cpp.o",
        "[2/2] Linking CXX executable hello",
        "anpcx: built in 1.15s (configure 0.98s, 2 steps, ccache 0 hit / 1 miss)",
        "Hello from hello",
      ],
    },
    {
      label: "3 · build again", command: "anpcx build", time: "11 ms", stages: ["skipped", "skipped", "skipped"],
      output: [
        "ninja: no work to do.",
        "anpcx: built in 0.00s (configure skipped, 0 steps)",
      ],
    },
  ],
};

// From anpcx docs/ARCHITECTURE.md and docs/performance/BENCHMARKS.md. Update both together.
export const CASE_STUDY = {
  title: "Case study: skipping work safely in anpcx",
  problem: "Unchanged dependencies should cost almost nothing, yet asking Conan to install them again takes a noticeable pause on every run.",
  decisions: [
    "Record the inputs of each step. If they are unchanged, do not start Conan or configure at all.",
    "Coordinate separate anpcx processes with advisory file locks, taken in a fixed order.",
    "Compose components at compile time and select them at run time. A test enforces which module may include which.",
  ],
  tradeoff: "The gain comes from not starting Conan, not from a faster Conan: it re-checks things on each run that anpcx takes from its record. A no-op build is also slower than calling Ninja directly.",
  results: [
    ["Unchanged dependencies: conan install", "229.4 ms"],
    ["Unchanged dependencies: anpcx sync",    "3.3 ms"],
    ["No-op build: ninja",                    "4.4 ms"],
    ["No-op build: anpcx build",              "7.3 ms"],
    ["No-op build: cmake --build",            "10.0 ms"],
  ],
  method: "Medians of 30 runs with fmt and warm caches, Apple M4, 13 December 2026, with other applications running.",
  source: "https://github.com/andrian-maksym-balaichuk-dev/anpcx/blob/main/docs/performance/BENCHMARKS.md",
};

export const OTHER_PROJECTS = [
  { name: "string_math", url: "https://github.com/andrian-maksym-balaichuk-dev/string_math" },
];

export const EDUCATION = [
  {
    school: "Slovak University of Technology",
    degree: "Master's, Computer Science",
    period: "Sep 2025 — Jun 2027",
  },
  {
    school: "Technical University of Košice",
    degree: "Bachelor's, Computer Science",
    period: "Sep 2022 — May 2025",
  },
  {
    school: "Ivano-Frankivsk Nat. Technical University of Oil & Gas",
    degree: "Junior Specialist, Computer Software Engineering",
    period: "Sep 2019 — May 2023",
  },
];

export const TOP_CERTS = [
  { name: "C++ 20 Mastery — Pure and Unfiltered",             issuer: "Packt"    },
  { name: "Structural Design Patterns in Modern C++",          issuer: "Packt"    },
  { name: "Modern C++: Advanced Techniques & Features",        issuer: "LinkedIn" },
  { name: "C++ Best Practices for Developers",                 issuer: "LinkedIn" },
  { name: "C++ Standard Template Library",                     issuer: "LinkedIn" },
  { name: "Web Servers and APIs using C++",                    issuer: "LinkedIn" },
];

export const CERTIFICATIONS = [
  { name: "C++ 20 Mastery — Pure and Unfiltered",                          issuer: "Packt"        },
  { name: "Structural Design Patterns in Modern C++",                       issuer: "Packt"        },
  { name: "Modern C++: Advanced Techniques & Features",                    issuer: "LinkedIn"     },
  { name: "Mastering C++: Exception Handling",                              issuer: "LinkedIn"     },
  { name: "C++ Development: Advanced Concepts, Lambdas, Best Practices",   issuer: "LinkedIn"     },
  { name: "C++ Best Practices for Developers",                              issuer: "LinkedIn"     },
  { name: "C++ Design Patterns: Creational",                                issuer: "LinkedIn"     },
  { name: "C++ Standard Template Library",                                  issuer: "LinkedIn"     },
  { name: "C++ Essential Training",                                         issuer: "LinkedIn"     },
  { name: "Object-Oriented Programming with C++",                           issuer: "LinkedIn"     },
  { name: "Web Servers and APIs using C++",                                 issuer: "LinkedIn"     },
  { name: "Code Clinic: C++",                                               issuer: "LinkedIn"     },
  { name: "Complete Guide to C++ Programming Foundations",                  issuer: "LinkedIn"     },
  { name: "Level Up: C++",                                                  issuer: "LinkedIn"     },
  { name: "Learning C++",                                                   issuer: "LinkedIn"     },
  { name: "Programming in C++: A Hands-on Introduction",                    issuer: "Codio"        },
  { name: "C++ Object Basics: Functions, Recursion & Objects",              issuer: "Codio"        },
  { name: "C++ Basic Structures: Vectors, Pointers, Strings",               issuer: "Codio"        },
  { name: "C++ Basics: Selection and Iteration",                            issuer: "Codio"        },
  { name: "Object-Oriented C++: Inheritance & Encapsulation",               issuer: "Codio"        },
  { name: "C for Everyone: Programming Fundamentals",                       issuer: "UC Santa Cruz"},
  { name: "C Programming Basics: Flow Control, Variables & Pointers",      issuer: "LinkedIn"     },
  { name: "Eurowag Expert",                                                 issuer: "EUROWAG"      },
  { name: "Career Essentials in Software Development",                      issuer: "Microsoft"    },
  { name: "Career Essentials in GitHub — Professional Certificate",         issuer: "GitHub"       },
  { name: "Practical GitHub Project Management & Collaboration",            issuer: "LinkedIn"     },
  { name: "Practical GitHub Actions",                                       issuer: "LinkedIn"     },
  { name: "Practical GitHub Copilot",                                       issuer: "LinkedIn"     },
  { name: "Practical GitHub Code Search",                                   issuer: "LinkedIn"     },
  { name: "CCNA: Introduction to Networks",                                 issuer: "Cisco"        },
  { name: "Introduction to Cybersecurity",                                  issuer: "Cisco"        },
  { name: "Programming Foundations: Fundamentals",                          issuer: "LinkedIn"     },
  { name: "Programming Foundations: Beyond the Fundamentals",               issuer: "LinkedIn"     },
  { name: "Introduction to Career Skills in Software Development",          issuer: "LinkedIn"     },
];
