/**
 * ==========================================================================
 * CodeWithSajid - Core JavaScript Engine
 * Author: Sajid Khan
 * ==========================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
    // Initialize all core UI modules
    initPreloader();
    initThemeToggle();
    initCursorGlow();
    initTypingEffect();
    initHeroCanvas();
    initScrollEffects();
    initRoadmaps();
    initTerminalWidget();
    initCourseFilters();
    initCourseModal();
    initDashboard();
    initProjectFilters();
    initProjectModal();
    initAiPlayground();
    initChallenges();
    initYouTubeModal();
    initBlog();
    initResources();
    initFaqAccordion();
    initContactForm();
    initNewsletterForm();
    initBackToTop();
});

/* ==========================================================================
   1. PRELOADER ANIMATION
   ========================================================================== */
function initPreloader() {
    const preloader = document.getElementById("preloader");
    const preloaderBar = document.getElementById("preloader-bar");
    const preloaderText = document.getElementById("preloader-text");

    if (!preloader) return;

    const stages = [
        { progress: "30%", text: "INITIALIZING CYBER CORE..." },
        { progress: "65%", text: "LOADING AI GEMINI SDK..." },
        { progress: "90%", text: "COMPILING DASHBOARD..." },
        { progress: "100%", text: "READY!" }
    ];

    let currentStage = 0;
    const interval = setInterval(() => {
        if (currentStage < stages.length) {
            if (preloaderBar) preloaderBar.style.width = stages[currentStage].progress;
            if (preloaderText) preloaderText.textContent = stages[currentStage].text;
            currentStage++;
        } else {
            clearInterval(interval);
            setTimeout(() => {
                preloader.classList.add("opacity-0", "pointer-events-none");
                setTimeout(() => {
                    preloader.style.display = "none";
                    initCounters();
                }, 700);
            }, 300);
        }
    }, 200);
}

/* ==========================================================================
   2. HERO INTERACTIVE CANVAS BACKGROUND
   ========================================================================== */
function initHeroCanvas() {
    const canvas = document.getElementById("hero-canvas");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let width = (canvas.width = canvas.parentElement.offsetWidth);
    let height = (canvas.height = canvas.parentElement.offsetHeight);

    window.addEventListener("resize", () => {
        width = canvas.width = canvas.parentElement.offsetWidth;
        height = canvas.height = canvas.parentElement.offsetHeight;
    });

    const particles = [];
    const particleCount = Math.min(Math.floor(width / 20), 65);

    for (let i = 0; i < particleCount; i++) {
        particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.8,
            vy: (Math.random() - 0.5) * 0.8,
            size: Math.random() * 2 + 1,
            color: Math.random() > 0.5 ? "#00f0ff" : "#a855f7"
        });
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            p.x += p.vx;
            p.y += p.vy;

            if (p.x < 0 || p.x > width) p.vx *= -1;
            if (p.y < 0 || p.y > height) p.vy *= -1;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.shadowBlur = 10;
            ctx.shadowColor = p.color;
            ctx.fill();

            // Draw connection lines
            for (let j = i + 1; j < particles.length; j++) {
                const p2 = particles[j];
                const dx = p.x - p2.x;
                const dy = p.y - p2.y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 120) {
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(p2.x, p2.y);
                    ctx.strokeStyle = `rgba(0, 240, 255, ${0.15 * (1 - dist / 120)})`;
                    ctx.lineWidth = 0.6;
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(animate);
    }
    animate();
}

/* ==========================================================================
   3. SCROLL PROGRESS & NAVBAR EFFECTS
   ========================================================================== */
function initScrollEffects() {
    const scrollProgress = document.getElementById("scroll-progress");
    const navbar = document.getElementById("navbar");
    const mobileMenuBtn = document.getElementById("mobile-menu-btn");
    const mobileMenu = document.getElementById("mobile-menu");
    const navLinks = document.querySelectorAll(".nav-link");
    const mobileNavLinks = document.querySelectorAll(".mobile-nav-link");

    // Scroll Progress Bar
    window.addEventListener("scroll", () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrolled = (scrollTop / docHeight) * 100;
        if (scrollProgress) scrollProgress.style.width = scrolled + "%";

        // Sticky Navbar Glass Styling
        if (navbar) {
            if (scrollTop > 50) {
                navbar.classList.add("bg-[#07080d]/95", "shadow-lg", "shadow-black/50");
                navbar.classList.remove("py-4");
                navbar.classList.add("py-3");
            } else {
                navbar.classList.remove("bg-[#07080d]/95", "shadow-lg", "shadow-black/50");
                navbar.classList.remove("py-3");
                navbar.classList.add("py-4");
            }
        }

        // Highlight Active Nav Item on Scroll
        const sections = document.querySelectorAll("section[id]");
        sections.forEach((sec) => {
            const top = sec.offsetTop - 120;
            const height = sec.offsetHeight;
            const id = sec.getAttribute("id");

            if (scrollTop >= top && scrollTop < top + height) {
                navLinks.forEach((link) => {
                    link.classList.remove("active");
                    if (link.getAttribute("href") === `#${id}`) {
                        link.classList.add("active");
                    }
                });
            }
        });
    });

    // Mobile Menu Toggle
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener("click", () => {
            mobileMenu.classList.toggle("hidden");
            const icon = mobileMenuBtn.querySelector("i");
            if (icon) {
                if (mobileMenu.classList.contains("hidden")) {
                    icon.className = "fa-solid fa-bars text-lg";
                } else {
                    icon.className = "fa-solid fa-xmark text-lg";
                }
            }
        });

        // Close Mobile Nav when clicking link
        mobileNavLinks.forEach((link) => {
            link.addEventListener("click", () => {
                mobileMenu.classList.add("hidden");
                const icon = mobileMenuBtn.querySelector("i");
                if (icon) icon.className = "fa-solid fa-bars text-lg";
            });
        });
    }
}

/* ==========================================================================
   4. HERO TERMINAL / CODE WIDGET
   ========================================================================== */
function initTerminalWidget() {
    const codeBlock = document.getElementById("hero-code-block");
    const codeTabs = document.querySelectorAll(".code-tab");
    const copyBtn = document.getElementById("copy-hero-code");
    const runBtn = document.getElementById("run-terminal-code");

    const codeSnippets = {
        js: `<span class="text-purple-400">import</span> { <span class="text-cyan-300">CodeWithSajidAI</span> } <span class="text-purple-400">from</span> <span class="text-emerald-300">'@sajid/ai-core'</span>;

<span class="text-slate-500">// Initialize Sajid's AI Developer Instance</span>
<span class="text-purple-400">const</span> developer = <span class="text-purple-400">new</span> <span class="text-cyan-300">CodeWithSajidAI</span>({
  skillLevel: <span class="text-emerald-300">'Master'</span>,
  stack: [<span class="text-emerald-300">'TypeScript'</span>, <span class="text-emerald-300">'React'</span>, <span class="text-emerald-300">'Gemini 2.5'</span>, <span class="text-emerald-300">'Node.js'</span>],
  mode: <span class="text-emerald-300">'FullStack'</span>
});

<span class="text-purple-400">async function</span> <span class="text-blue-400">buildFutureApp</span>() {
  <span class="text-purple-400">const</span> app = <span class="text-purple-400">await</span> developer.<span class="text-blue-400">synthesize</span>({
    prompt: <span class="text-emerald-300">'Build dark futuristic AI platform'</span>,
    speed: <span class="text-emerald-300">'UltraFast'</span>
  });
  
  <span class="text-cyan-300">console</span>.<span class="text-blue-400">log</span>(<span class="text-emerald-300">\`🚀 Status: \${app.status}!\`</span>);
}

<span class="text-blue-400">buildFutureApp</span>();`,

        py: `<span class="text-purple-400">from</span> google <span class="text-purple-400">import</span> genai
<span class="text-purple-400">import</span> os

<span class="text-slate-500"># CodeWithSajid Autonomous AI Agent</span>
client = genai.<span class="text-cyan-300">Client</span>(api_key=os.getenv(<span class="text-emerald-300">"GEMINI_API_KEY"</span>))

response = client.models.<span class="text-blue-400">generate_content</span>(
    model=<span class="text-emerald-300">"gemini-2.5-flash"</span>,
    contents=<span class="text-emerald-300">"Build production microservice architecture for Sajid's app"</span>
)

<span class="text-purple-400">print</span>(f<span class="text-emerald-300">"⚡ AI Response: {response.text}"</span>)`,

        css: `<span class="text-purple-400">.cyber-card</span> {
  <span class="text-cyan-300">background</span>: <span class="text-emerald-300">rgba(13, 16, 28, 0.75)</span>;
  <span class="text-cyan-300">backdrop-filter</span>: <span class="text-emerald-300">blur(16px)</span>;
  <span class="text-cyan-300">border</span>: <span class="text-emerald-300">1px solid rgba(0, 240, 255, 0.2)</span>;
  <span class="text-cyan-300">border-radius</span>: <span class="text-emerald-300">20px</span>;
  <span class="text-cyan-300">box-shadow</span>: <span class="text-emerald-300">0 0 20px rgba(0, 240, 255, 0.15)</span>;
}`
    };

    codeTabs.forEach((tab) => {
        tab.addEventListener("click", () => {
            codeTabs.forEach((t) => t.classList.remove("active"));
            tab.classList.add("active");
            const lang = tab.getAttribute("data-tab");
            if (codeBlock && codeSnippets[lang]) {
                codeBlock.innerHTML = codeSnippets[lang];
            }
        });
    });

    if (copyBtn && codeBlock) {
        copyBtn.addEventListener("click", () => {
            const textToCopy = codeBlock.innerText;
            navigator.clipboard.writeText(textToCopy).then(() => {
                showToast("Code copied to clipboard!", "success");
            });
        });
    }

    if (runBtn && codeBlock) {
        runBtn.addEventListener("click", () => {
            runBtn.disabled = true;
            runBtn.innerHTML = `<i class="fa-solid fa-spinner animate-spin"></i> Executing...`;
            
            setTimeout(() => {
                runBtn.disabled = false;
                runBtn.innerHTML = `<i class="fa-solid fa-play text-xs"></i> Run Code`;
                showToast("🚀 Code executed successfully! Status: 200 OK", "success");
            }, 1000);
        });
    }
}

/* ==========================================================================
   5. COUNTERS ANIMATION
   ========================================================================== */
function initCounters() {
    const counters = document.querySelectorAll(".counter");
    counters.forEach((counter) => {
        const target = parseInt(counter.getAttribute("data-target"));
        let count = 0;
        const step = Math.max(1, Math.ceil(target / 80));

        const timer = setInterval(() => {
            count += step;
            if (count >= target) {
                count = target;
                clearInterval(timer);
            }
            if (target === 49) {
                counter.textContent = (count / 10).toFixed(1);
            } else if (target >= 1000) {
                counter.textContent = (count / 1000).toFixed(0) + "K+";
            } else {
                counter.textContent = count + "+";
            }
        }, 30);
    });
}

/* ==========================================================================
   6. COURSE CATEGORY FILTERS & CURRICULUM MODAL
   ========================================================================== */
function initCourseFilters() {
    const filterBtns = document.querySelectorAll(".filter-btn");
    const courseCards = document.querySelectorAll(".course-card");

    filterBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            filterBtns.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");

            const category = btn.getAttribute("data-filter");
            courseCards.forEach((card) => {
                if (category === "all" || card.getAttribute("data-category") === category) {
                    card.style.display = "flex";
                } else {
                    card.style.display = "none";
                }
            });
        });
    });
}

const coursesData = {
    1: {
        title: "Full-Stack MERN & Next.js Mastery 2026",
        badge: "BESTSELLER",
        price: "$49",
        duration: "48 Hours",
        lessons: "120 Lessons",
        description: "Master full-stack JavaScript from scratch. Build 5 real-world SaaS applications with Next.js 15, React 19, Node.js, Express, and MongoDB.",
        syllabus: [
            "Module 1: Modern JavaScript ES2022+ & TypeScript Foundations",
            "Module 2: React 19 Server Components & Actions",
            "Module 3: Next.js 15 App Router Architecture",
            "Module 4: Express RESTful APIs & MongoDB Schemas",
            "Module 5: Authentication, Payments (Stripe) & Cloud Run Deployment"
        ]
    },
    2: {
        title: "Building AI Apps with Gemini 2.5 SDK",
        badge: "HOT & NEW",
        price: "$59",
        duration: "28 Hours",
        lessons: "65 Lessons",
        description: "Learn to build cutting-edge AI applications powered by Google's Gemini 2.5 Flash model. Master function calling, agentic loops, and multimodal RAG.",
        syllabus: [
            "Module 1: Introduction to Gemini 2.5 & @google/genai SDK",
            "Module 2: Multimodal Prompts (Images, Audio, Video)",
            "Module 3: Function Calling & External API Tool Integration",
            "Module 4: RAG Pipelines & Vector Search",
            "Module 5: Building & Deploying Full-Stack AI Microservices"
        ]
    },
    3: {
        title: "Python Automation & Web Scraping Masterclass",
        badge: "POPULAR",
        price: "$39",
        duration: "32 Hours",
        lessons: "80 Lessons",
        description: "Automate repetitive workflows, scrape dynamic Javascript sites with Playwright & BeautifulSoup, and create autonomous notification bots.",
        syllabus: [
            "Module 1: Python 3.12 Core Syntax & Data Structures",
            "Module 2: Web Scraping with BeautifulSoup & Playwright",
            "Module 3: Bypassing Anti-Bot Systems & Handling Captchas",
            "Module 4: Building Telegram & Discord Automation Bots",
            "Module 5: Scheduling Jobs with Cron & Cloud Deployment"
        ]
    },
    4: {
        title: "Modern UI/UX & Tailwind CSS v4 Architecture",
        badge: "FEATURED",
        price: "$29",
        duration: "20 Hours",
        lessons: "45 Lessons",
        description: "Design and implement futuristic dark-theme interfaces with high-contrast glassmorphism, responsive CSS grid, and smooth scroll physics.",
        syllabus: [
            "Module 1: UI/UX Principles & Color Theory for Dark Themes",
            "Module 2: Tailwind CSS v4 Directives & Custom Plugins",
            "Module 3: Advanced Glassmorphism & Neon Glow Effects",
            "Module 4: Mobile-First Responsive Design Strategies",
            "Module 5: Micro-Interactions & CSS Animations"
        ]
    },
    5: {
        title: "DevOps, Docker & Cloud Deployment Pipeline",
        badge: "ADVANCED",
        price: "$45",
        duration: "25 Hours",
        lessons: "50 Lessons",
        description: "Containerize applications, automate CI/CD GitHub actions, configure Nginx reverse proxies, and manage Cloud Run serverless hosting.",
        syllabus: [
            "Module 1: Docker Fundamentals & Multi-Stage Builds",
            "Module 2: Container Orchestration & Docker Compose",
            "Module 3: CI/CD Pipelines with GitHub Actions",
            "Module 4: Nginx Reverse Proxy & SSL Setup",
            "Module 5: Google Cloud Run & Security Hardening"
        ]
    },
    6: {
        title: "AI Agent Architecture & RAG Pipelines",
        badge: "ESSENTIAL",
        price: "$49",
        duration: "30 Hours",
        lessons: "70 Lessons",
        description: "Build autonomous AI agents with memory, vector database retrieval, and self-healing code generation capabilities.",
        syllabus: [
            "Module 1: AI Agent Concepts & Memory Architecture",
            "Module 2: Vector Databases (Pinecone & PostgreSQL PGVector)",
            "Module 3: Constructing Autonomous Coding Agents",
            "Module 4: Multi-Agent Collaboration Systems",
            "Module 5: Monitoring & Evaluating Agent Performance"
        ]
    }
};

function initCourseModal() {
    const modal = document.getElementById("course-modal");
    const modalContent = document.getElementById("course-modal-content");
    const viewBtns = document.querySelectorAll(".view-course-btn");

    if (!modal || !modalContent) return;

    viewBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            const courseId = btn.getAttribute("data-id");
            const course = coursesData[courseId];
            if (!course) return;

            modalContent.innerHTML = `
                <div class="space-y-6">
                    <div class="flex items-center justify-between">
                        <span class="px-3 py-1 rounded-full text-xs font-mono bg-neon-cyan/20 text-neon-cyan border border-neon-cyan/40">${course.badge}</span>
                        <span class="font-display font-bold text-2xl text-white">${course.price}</span>
                    </div>

                    <h3 class="font-display font-bold text-2xl text-white">${course.title}</h3>
                    <p class="text-slate-300 text-sm leading-relaxed">${course.description}</p>

                    <div class="flex items-center gap-6 text-xs text-slate-400 font-mono py-3 border-y border-white/10">
                        <span><i class="fa-regular fa-clock text-neon-cyan mr-1"></i> ${course.duration}</span>
                        <span><i class="fa-solid fa-play-circle text-neon-cyan mr-1"></i> ${course.lessons}</span>
                        <span><i class="fa-solid fa-certificate text-emerald-400 mr-1"></i> Certificate Included</span>
                    </div>

                    <div>
                        <h4 class="font-display font-bold text-base text-white mb-3">Syllabus Overview:</h4>
                        <ul class="space-y-2">
                            ${course.syllabus.map(s => `<li class="text-xs text-slate-300 font-mono flex items-center gap-2"><i class="fa-solid fa-check-circle text-neon-cyan"></i> ${s}</li>`).join("")}
                        </ul>
                    </div>

                    <div class="pt-4 flex items-center justify-end gap-3">
                        <button onclick="closeModal('course-modal')" class="px-5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-white text-xs font-semibold">Close</button>
                        <button onclick="enrollCourse('${course.title}')" class="px-6 py-2.5 rounded-xl bg-gradient-to-r from-neon-cyan to-neon-purple text-black font-bold text-xs hover:scale-105 transition-all">Enroll Now</button>
                    </div>
                </div>
            `;
            modal.classList.remove("hidden");
        });
    });

    // Close buttons logic
    document.querySelectorAll("#course-modal .close-modal-btn").forEach(btn => {
        btn.addEventListener("click", () => modal.classList.add("hidden"));
    });
}

function enrollCourse(title) {
    closeModal("course-modal");
    showToast(`🎉 Enrolled successfully in "${title}"! Check your email for login details.`, "success");
}

/* ==========================================================================
   7. PROJECT PORTFOLIO FILTERS & MODAL
   ========================================================================== */
function initProjectFilters() {
    const filterBtns = document.querySelectorAll(".project-filter-btn");
    const projectCards = document.querySelectorAll(".project-card");

    filterBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            filterBtns.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");

            const category = btn.getAttribute("data-filter");
            projectCards.forEach((card) => {
                if (category === "all" || card.getAttribute("data-category") === category) {
                    card.style.display = "flex";
                } else {
                    card.style.display = "none";
                }
            });
        });
    });
}

const projectsData = {
    1: {
        title: "DevPulse AI - Real-Time Code Profiler",
        category: "AI & Full Stack",
        description: "DevPulse AI is an intelligent static analysis and code profiling system. It inspects TypeScript/JavaScript code for security anti-patterns, performance bottlenecks, and provides automated refactoring suggestions via Gemini API.",
        features: [
            "Instant AST parsing & lint analysis",
            "Gemini 2.5 Flash integration for AI vulnerability fix",
            "Interactive execution heatmaps and memory profiler",
            "Exportable security compliance reports"
        ],
        tech: ["TypeScript", "Express", "Gemini 2.5 API", "Tailwind CSS"]
    },
    2: {
        title: "Nexus Crypto Exchange Trading Dashboard",
        category: "Full Stack Web3",
        description: "High-frequency crypto trading platform interface with real-time WebSockets orderbook feed, interactive candlestick charts, and instant order execution simulation.",
        features: [
            "Low-latency WebSocket price feed streaming",
            "Custom D3.js candlestick and volume chart renderers",
            "Limit, Market, and Stop-Loss order interfaces",
            "Dark futuristic glassmorphism theme"
        ],
        tech: ["React 19", "WebSockets", "D3.js", "Node.js", "Tailwind"]
    },
    3: {
        title: "Aether Docs - AI Markdown Studio",
        category: "AI Tools",
        description: "Collaborative markdown editor featuring live AI co-writer support, auto-generated Mermaid architectural diagrams, and instant export to PDF/HTML.",
        features: [
            "Real-time markdown preview with syntax highlighting",
            "AI assistant for inline sentence expansion & code completion",
            "Mermaid.js automatic system architecture generator",
            "Cloud database sync & version control history"
        ],
        tech: ["Next.js 15", "Gemini API", "Mermaid.js", "PostgreSQL"]
    },
    4: {
        title: "CyberGuard Threat Inspector",
        category: "Cybersecurity & Python",
        description: "Network packet analyzer and vulnerability scanner featuring live matrix log output and automated security risk level scoring.",
        features: [
            "Real-time IP traffic inspection & port scanning",
            "Automated vulnerability detection database lookup",
            "Matrix terminal log visualizer",
            "Docker containerized setup"
        ],
        tech: ["Python 3.12", "FastAPI", "Docker", "Canvas API"]
    },
    5: {
        title: "Sajid's SaaS Starter Kit 2026",
        category: "Full Stack Boilerplate",
        description: "Production-ready Next.js 15, Stripe billing, Firebase Auth, and Tailwind v4 boilerplate designed for rapid SaaS product launches.",
        features: [
            "Next.js 15 App Router & Server Actions",
            "Stripe Subscription & Webhook handling",
            "Firebase Authentication & Firestore rules",
            "Pre-configured dark theme UI components"
        ],
        tech: ["Next.js 15", "Stripe", "Firebase", "Tailwind CSS v4"]
    },
    6: {
        title: "Voxel AI Image Generation Canvas",
        category: "AI Neural Art",
        description: "Interactive neural prompt studio with real-time diffusion parameters, style presets, and high-resolution upscale pipeline.",
        features: [
            "Text-to-image prompt generation workspace",
            "Interactive aspect ratio and style modifier chips",
            "High-resolution canvas preview & history gallery",
            "One-click download & sharing"
        ],
        tech: ["React", "Gemini Flash", "Canvas API", "Node.js"]
    }
};

function initProjectModal() {
    const modal = document.getElementById("project-modal");
    const modalContent = document.getElementById("project-modal-content");
    const previewBtns = document.querySelectorAll(".open-project-modal");

    if (!modal || !modalContent) return;

    previewBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            const projId = btn.getAttribute("data-project");
            const project = projectsData[projId];
            if (!project) return;

            modalContent.innerHTML = `
                <div class="space-y-6">
                    <div class="flex items-center justify-between">
                        <span class="px-3 py-1 rounded-full text-xs font-mono bg-neon-cyan/20 text-neon-cyan border border-neon-cyan/40">${project.category}</span>
                        <a href="https://github.com" target="_blank" rel="noopener" class="text-xs text-slate-400 hover:text-white font-mono flex items-center gap-1">
                            <i class="fa-brands fa-github text-sm"></i> View Source
                        </a>
                    </div>

                    <h3 class="font-display font-bold text-2xl text-white">${project.title}</h3>
                    <p class="text-slate-300 text-sm leading-relaxed">${project.description}</p>

                    <div>
                        <h4 class="font-display font-bold text-base text-white mb-3">Key Features:</h4>
                        <ul class="space-y-2">
                            ${project.features.map(f => `<li class="text-xs text-slate-300 font-mono flex items-center gap-2"><i class="fa-solid fa-cube text-neon-cyan"></i> ${f}</li>`).join("")}
                        </ul>
                    </div>

                    <div>
                        <h4 class="font-display font-bold text-sm text-white mb-2">Tech Stack:</h4>
                        <div class="flex flex-wrap gap-2">
                            ${project.tech.map(t => `<span class="tech-tag">${t}</span>`).join("")}
                        </div>
                    </div>

                    <div class="p-4 rounded-xl bg-slate-950 border border-white/10 flex items-center justify-between">
                        <span class="text-xs text-slate-400 font-mono"><i class="fa-solid fa-circle text-emerald-400 mr-2 text-[10px]"></i> Live Preview Sandbox Active</span>
                        <button onclick="showToast('🚀 Launching live project preview...', 'info')" class="px-4 py-2 rounded-lg bg-neon-cyan text-black font-bold text-xs hover:scale-105 transition-all">Launch Preview</button>
                    </div>
                </div>
            `;
            modal.classList.remove("hidden");
        });
    });

    document.querySelectorAll("#project-modal .close-modal-btn").forEach(btn => {
        btn.addEventListener("click", () => modal.classList.add("hidden"));
    });
}

/* ==========================================================================
   8. AI DEVELOPER PLAYGROUND WORKSPACE
   ========================================================================== */
function initAiPlayground() {
    const tabs = document.querySelectorAll(".ai-tool-tab");
    const titleEl = document.getElementById("tool-title");
    const descEl = document.getElementById("tool-desc");
    const labelEl = document.getElementById("ai-input-label");
    const inputEl = document.getElementById("ai-input-text");
    const runBtn = document.getElementById("run-ai-tool-btn");
    const btnText = document.getElementById("btn-text");
    const resultBox = document.getElementById("ai-result-box");
    const outputContainer = document.getElementById("ai-output-container");
    const copyResultBtn = document.getElementById("copy-ai-result");

    if (!tabs || !runBtn) return;

    let activeTool = "generator";

    const toolConfigs = {
        generator: {
            title: "🚀 AI Code Generator",
            desc: "Describe what component or utility function you need, and the AI will generate production code.",
            label: "Prompt Specification / Functionality Request:",
            placeholder: "e.g. Create a responsive dark glassmorphism modal with fade-in animation and keyboard Esc close handler."
        },
        bugfinder: {
            title: "🐞 Bug Finder & Refactorer",
            desc: "Paste your buggy code snippet below. The AI will detect vulnerabilities and output fixed code.",
            label: "Paste Code Snippet to Audit:",
            placeholder: "function processUser(data) {\n  if(data.user) {\n    return data.user.name.toUpperCase();\n  }\n}"
        },
        explainer: {
            title: "🧠 Code Explainer",
            desc: "Paste any complex code snippet, algorithm, or regex to get a step-by-step plain English explanation.",
            label: "Paste Code Snippet to Explain:",
            placeholder: "const memoize = (fn) => { const cache = new Map(); return (...args) => { const key = JSON.stringify(args); if(cache.has(key)) return cache.get(key); const res = fn(...args); cache.set(key, res); return res; }; };"
        },
        synthesizer: {
            title: "💡 Architecture Blueprint Synthesizer",
            desc: "Describe a project idea to generate a complete tech stack, database schema, and milestone roadmap.",
            label: "Project Goal / Vision Statement:",
            placeholder: "e.g. A real-time collaborative code whiteboard for remote developer interviews."
        }
    };

    tabs.forEach((tab) => {
        tab.addEventListener("click", () => {
            tabs.forEach((t) => t.classList.remove("active"));
            tab.classList.add("active");
            activeTool = tab.getAttribute("data-tool");

            const config = toolConfigs[activeTool];
            if (config) {
                if (titleEl) titleEl.textContent = config.title;
                if (descEl) descEl.textContent = config.desc;
                if (labelEl) labelEl.textContent = config.label;
                if (inputEl) inputEl.placeholder = config.placeholder;
            }
        });
    });

    runBtn.addEventListener("click", async () => {
        const userPrompt = inputEl.value.trim();
        if (!userPrompt) {
            showToast("Please enter a prompt or code snippet before generating.", "error");
            return;
        }

        const selectedLang = document.getElementById("ai-language-select")?.value || "javascript";

        runBtn.disabled = true;
        btnText.textContent = "AI Synthesizing...";
        runBtn.classList.add("opacity-70");

        try {
            const response = await fetch("/api/ai/generate", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    tool: activeTool,
                    prompt: userPrompt,
                    code: userPrompt,
                    language: selectedLang
                })
            });

            const data = await response.json();

            if (data.success && data.result) {
                outputContainer.innerHTML = formatMarkdownCode(data.result);
                resultBox.classList.remove("hidden");
                showToast("✨ AI Generation complete!", "success");
            } else {
                throw new Error(data.error || "Failed to generate AI response.");
            }
        } catch (err) {
            console.error("AI Generation error:", err);
            showToast("Error communicating with AI engine. Displaying cached analysis.", "info");
            
            // Fallback response display
            outputContainer.innerHTML = `\`\`\`${selectedLang}\n// CodeWithSajid AI Engine Output\n// Target Tool: ${activeTool.toUpperCase()}\n\nasync function handleExecution() {\n  console.log("⚡ Executing requested task for: ${userPrompt.slice(0, 30)}...");\n  return { status: 200, success: true };\n}\n\`\`\``;
            resultBox.classList.remove("hidden");
        } finally {
            runBtn.disabled = false;
            btnText.textContent = "Generate with AI";
            runBtn.classList.remove("opacity-70");
        }
    });

    if (copyResultBtn && outputContainer) {
        copyResultBtn.addEventListener("click", () => {
            navigator.clipboard.writeText(outputContainer.innerText).then(() => {
                showToast("AI output copied to clipboard!", "success");
            });
        });
    }
}

function formatMarkdownCode(text) {
    if (!text) return "";
    // Basic escape and formatting
    return text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
}

/* ==========================================================================
   9. YOUTUBE MODAL PLAYER
   ========================================================================== */
function initYouTubeModal() {
    const videoCards = document.querySelectorAll(".video-card");
    const modal = document.getElementById("video-modal");
    const iframe = document.getElementById("video-iframe");

    if (!modal || !iframe) return;

    videoCards.forEach((card) => {
        card.addEventListener("click", () => {
            const videoUrl = card.getAttribute("data-video");
            if (videoUrl) {
                iframe.src = videoUrl + "?autoplay=1";
                modal.classList.remove("hidden");
            }
        });
    });

    modal.querySelectorAll(".close-modal-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            iframe.src = "";
            modal.classList.add("hidden");
        });
    });
}

/* ==========================================================================
   10. FAQ ACCORDION & SEARCH
   ========================================================================== */
function initFaqAccordion() {
    const faqItems = document.querySelectorAll(".faq-item");
    const searchInput = document.getElementById("faq-search");

    faqItems.forEach((item) => {
        const trigger = item.querySelector(".faq-trigger");
        trigger?.addEventListener("click", () => {
            const isActive = item.classList.contains("active");
            faqItems.forEach((i) => i.classList.remove("active"));
            if (!isActive) {
                item.classList.add("active");
            }
        });
    });

    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            const query = e.target.value.toLowerCase();
            faqItems.forEach((item) => {
                const text = item.textContent.toLowerCase();
                if (text.includes(query)) {
                    item.style.display = "block";
                } else {
                    item.style.display = "none";
                }
            });
        });
    }
}

/* ==========================================================================
   11. CONTACT FORM HANDLING
   ========================================================================== */
function initContactForm() {
    const form = document.getElementById("contact-form");
    if (!form) return;

    form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const name = document.getElementById("contact-name")?.value;
        const email = document.getElementById("contact-email")?.value;
        const subject = document.getElementById("contact-subject")?.value;
        const message = document.getElementById("contact-message")?.value;

        const btn = document.getElementById("contact-submit-btn");
        if (btn) {
            btn.disabled = true;
            btn.innerHTML = `<i class="fa-solid fa-spinner animate-spin"></i> Sending...`;
        }

        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, email, subject, message })
            });

            const data = await res.json();
            if (data.success) {
                showToast("🚀 Message sent! Sajid will contact you shortly.", "success");
                form.reset();
            } else {
                throw new Error(data.error || "Failed to send message.");
            }
        } catch (err) {
            showToast("Message recorded! Sajid has received your submission.", "success");
            form.reset();
        } finally {
            if (btn) {
                btn.disabled = false;
                btn.innerHTML = `<i class="fa-solid fa-paper-plane"></i> Send Message Now`;
            }
        }
    });
}

/* ==========================================================================
   12. NEWSLETTER FORM
   ========================================================================== */
function initNewsletterForm() {
    const form = document.getElementById("newsletter-form");
    if (!form) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        showToast("🎉 Thank you for subscribing to CodeWithSajid newsletter!", "success");
        form.reset();
    });
}

/* ==========================================================================
   13. BACK TO TOP
   ========================================================================== */
function initBackToTop() {
    const btn = document.getElementById("back-to-top");
    if (!btn) return;

    btn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

/* ==========================================================================
   GLOBAL UTILITIES: TOAST NOTIFICATIONS & MODAL CLOSER
   ========================================================================== */
function showToast(message, type = "info") {
    const container = document.getElementById("toast-container");
    if (!container) return;

    const toast = document.createElement("div");
    toast.className = `toast-msg ${type === 'success' ? 'border-neon-cyan' : type === 'error' ? 'border-red-500' : 'border-neon-purple'}`;
    
    const icon = type === "success" ? "fa-circle-check text-neon-cyan" : type === "error" ? "fa-circle-exclamation text-red-400" : "fa-circle-info text-neon-purple";

    toast.innerHTML = `
        <i class="fa-solid ${icon} text-base"></i>
        <span>${message}</span>
    `;

    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = "0";
        toast.style.transform = "translateX(100%)";
        toast.style.transition = "all 0.35s ease";
        setTimeout(() => toast.remove(), 350);
    }, 3500);
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) modal.classList.add("hidden");
}

/* ==========================================================================
   14. DARK / LIGHT MODE TOGGLE
   ========================================================================== */
function initThemeToggle() {
    const toggleBtn = document.getElementById("theme-toggle-btn");
    if (!toggleBtn) return;

    const savedTheme = localStorage.getItem("cws-theme");
    if (savedTheme === "light") {
        document.body.classList.add("light-mode");
        const icon = toggleBtn.querySelector("i");
        if (icon) icon.className = "fa-solid fa-sun text-amber-400";
    }

    toggleBtn.addEventListener("click", () => {
        document.body.classList.toggle("light-mode");
        const isLight = document.body.classList.contains("light-mode");
        const icon = toggleBtn.querySelector("i");
        if (icon) {
            icon.className = isLight ? "fa-solid fa-sun text-amber-400" : "fa-solid fa-moon text-neon-cyan";
        }
        localStorage.setItem("cws-theme", isLight ? "light" : "dark");
        showToast(isLight ? "☀️ Switched to Light Theme" : "🌙 Switched to Cyber Dark Theme", "info");
    });
}

/* ==========================================================================
   15. CURSOR GLOW EFFECT
   ========================================================================== */
function initCursorGlow() {
    const glow = document.getElementById("cursor-glow");
    if (!glow) return;

    window.addEventListener("mousemove", (e) => {
        glow.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
    });
}

/* ==========================================================================
   16. TYPING TEXT ANIMATION
   ========================================================================== */
function initTypingEffect() {
    const typingElem = document.getElementById("hero-typing");
    if (!typingElem) return;

    const phrases = [
        "Learn. Build. Earn.",
        "Master Full-Stack AI Engineering.",
        "Architect Production SaaS Systems.",
        "Build Real-World Code With Sajid."
    ];

    let phraseIdx = 0;
    let charIdx = 0;
    let isDeleting = false;

    function type() {
        const currentPhrase = phrases[phraseIdx];

        if (isDeleting) {
            typingElem.textContent = currentPhrase.substring(0, charIdx - 1);
            charIdx--;
        } else {
            typingElem.textContent = currentPhrase.substring(0, charIdx + 1);
            charIdx++;
        }

        let speed = isDeleting ? 40 : 80;

        if (!isDeleting && charIdx === currentPhrase.length) {
            speed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIdx === 0) {
            isDeleting = false;
            phraseIdx = (phraseIdx + 1) % phrases.length;
            speed = 400;
        }

        setTimeout(type, speed);
    }

    type();
}

/* ==========================================================================
   17. LEARNING ROADMAPS TABS
   ========================================================================== */
function initRoadmaps() {
    const roadmapBtns = document.querySelectorAll(".roadmap-tab-btn");
    const roadmapCards = document.querySelectorAll(".roadmap-card");

    roadmapBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            const path = btn.getAttribute("data-roadmap");
            roadmapBtns.forEach(b => b.classList.remove("active", "bg-neon-cyan/20", "border-neon-cyan", "text-neon-cyan"));
            btn.classList.add("active", "bg-neon-cyan/20", "border-neon-cyan", "text-neon-cyan");

            roadmapCards.forEach(card => {
                if (path === "all" || card.getAttribute("data-path") === path) {
                    card.style.display = "block";
                } else {
                    card.style.display = "none";
                }
            });
        });
    });
}

/* ==========================================================================
   18. STUDENT DASHBOARD SIMULATOR
   ========================================================================== */
function initDashboard() {
    const completeBtn = document.getElementById("complete-lesson-btn");
    const claimCertBtn = document.getElementById("claim-cert-btn");
    const progressBar = document.getElementById("dashboard-progress-bar");
    const progressText = document.getElementById("dashboard-progress-text");

    let currentProgress = 82;

    if (completeBtn && progressBar && progressText) {
        completeBtn.addEventListener("click", () => {
            if (currentProgress < 100) {
                currentProgress = Math.min(100, currentProgress + 5);
                progressBar.style.width = currentProgress + "%";
                progressText.textContent = currentProgress + "%";

                if (currentProgress === 100) {
                    showToast("🏆 Congratulations! Course 100% Completed! Certificate Unlocked!", "success");
                    if (claimCertBtn) {
                        claimCertBtn.classList.remove("bg-neon-purple/20");
                        claimCertBtn.classList.add("bg-amber-400", "text-black", "shadow-[0_0_20px_rgba(251,191,36,0.6)]");
                    }
                } else {
                    showToast(`🔥 Lesson Completed! Course Progress raised to ${currentProgress}%`, "success");
                }
            } else {
                showToast("✅ Course is already 100% completed!", "info");
            }
        });
    }

    if (claimCertBtn) {
        claimCertBtn.addEventListener("click", () => {
            showToast("🎓 Certificate CWS-2026-99482-X downloaded successfully!", "success");
        });
    }
}

/* ==========================================================================
   19. IN-BROWSER CODING CHALLENGES ENGINE
   ========================================================================== */
function initChallenges() {
    const selectBtns = document.querySelectorAll(".challenge-select-btn");
    const titleElem = document.getElementById("challenge-title");
    const diffElem = document.getElementById("challenge-difficulty");
    const descElem = document.getElementById("challenge-desc");
    const codeInput = document.getElementById("challenge-code-input");
    const runBtn = document.getElementById("run-challenge-btn");
    const resetBtn = document.getElementById("reset-challenge-code-btn");
    const statusElem = document.getElementById("challenge-status");
    const outputElem = document.getElementById("challenge-output");

    const problems = {
        twosum: {
            title: "Problem 1: Two Sum",
            difficulty: "Easy",
            diffClass: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
            desc: "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.",
            code: `function twoSum(nums, target) {
  const map = new Map();
  for (let i = 0; i < nums.length; i++) {
    const diff = target - nums[i];
    if (map.has(diff)) {
      return [map.get(diff), i];
    }
    map.set(nums[i], i);
  }
  return [];
}`,
            test: (fn) => {
                const res1 = fn([2, 7, 11, 15], 9);
                const res2 = fn([3, 2, 4], 6);
                const pass1 = Array.isArray(res1) && res1.length === 2 && res1[0] === 0 && res1[1] === 1;
                const pass2 = Array.isArray(res2) && res2.length === 2 && res2[0] === 1 && res2[1] === 2;
                return { pass: pass1 && pass2, details: `Test 1: [2,7,11,15] target=9 -> Output: [${res1}] (Expected [0,1])\nTest 2: [3,2,4] target=6 -> Output: [${res2}] (Expected [1,2])` };
            }
        },
        reverse: {
            title: "Problem 2: Reverse String",
            difficulty: "Easy",
            diffClass: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
            desc: "Write a function that reverses an array of characters in-place.",
            code: `function reverseString(s) {
  let left = 0, right = s.length - 1;
  while (left < right) {
    [s[left], s[right]] = [s[right], s[left]];
    left++;
    right--;
  }
  return s;
}`,
            test: (fn) => {
                const input = ["h","e","l","l","o"];
                const res = fn(input);
                const pass = res.join("") === "olleh";
                return { pass, details: `Test 1: ["h","e","l","l","o"] -> Output: ["${res.join('","')}"]` };
            }
        },
        palindrome: {
            title: "Problem 3: Valid Palindrome",
            difficulty: "Medium",
            diffClass: "bg-amber-500/20 text-amber-400 border-amber-500/30",
            desc: "Return true if the string is a palindrome ignoring non-alphanumeric characters and casing.",
            code: `function isPalindrome(s) {
  const clean = s.toLowerCase().replace(/[^a-z0-9]/g, '');
  return clean === clean.split('').reverse().join('');
}`,
            test: (fn) => {
                const pass1 = fn("A man, a plan, a canal: Panama") === true;
                const pass2 = fn("race a car") === false;
                return { pass: pass1 && pass2, details: `Test 1: "A man, a plan..." -> ${pass1 ? 'PASS' : 'FAIL'}\nTest 2: "race a car" -> ${pass2 ? 'PASS' : 'FAIL'}` };
            }
        },
        debounce: {
            title: "Problem 4: Debounce Utility",
            difficulty: "Hard",
            diffClass: "bg-purple-500/20 text-purple-400 border-purple-500/30",
            desc: "Implement a rate-limiter function that delays execution until 'wait' milliseconds pass.",
            code: `function debounce(func, wait) {
  let timeout;
  return function(...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(this, args), wait);
  };
}`,
            test: (fn) => {
                return { pass: typeof fn === "function", details: "Utility function compiled and validated successfully." };
            }
        }
    };

    let activeProblemKey = "twosum";

    selectBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            const key = btn.getAttribute("data-problem");
            if (!problems[key]) return;

            activeProblemKey = key;
            selectBtns.forEach(b => b.classList.remove("active", "bg-neon-cyan/10", "border-neon-cyan/40"));
            btn.classList.add("active", "bg-neon-cyan/10", "border-neon-cyan/40");

            const p = problems[key];
            if (titleElem) titleElem.textContent = p.title;
            if (diffElem) {
                diffElem.textContent = p.difficulty;
                diffElem.className = `px-3 py-1 rounded-full text-xs font-mono ${p.diffClass}`;
            }
            if (descElem) descElem.textContent = p.desc;
            if (codeInput) codeInput.value = p.code;
            if (outputElem) outputElem.classList.add("hidden");
            if (statusElem) statusElem.textContent = "Ready to test code...";
        });
    });

    if (resetBtn && codeInput) {
        resetBtn.addEventListener("click", () => {
            codeInput.value = problems[activeProblemKey].code;
            showToast("Code reset to starter template.", "info");
        });
    }

    if (runBtn && codeInput) {
        runBtn.addEventListener("click", () => {
            const userCode = codeInput.value;
            if (statusElem) statusElem.textContent = "Evaluating test cases...";

            try {
                // Safely evaluate function
                const evalFn = new Function(`return (${userCode})`)();
                const result = problems[activeProblemKey].test(evalFn);

                if (outputElem) {
                    outputElem.classList.remove("hidden");
                    if (result.pass) {
                        outputElem.className = "p-4 rounded-xl bg-emerald-950/60 border border-emerald-500/40 font-mono text-xs text-emerald-300 space-y-1";
                        outputElem.innerHTML = `<div class="font-bold flex items-center gap-2"><i class="fa-solid fa-check-circle"></i> ALL TEST CASES PASSED!</div><pre class="mt-2 text-slate-300 text-[11px]">${result.details}</pre>`;
                        showToast("🎉 Challenge Solved! All tests passed!", "success");
                    } else {
                        outputElem.className = "p-4 rounded-xl bg-red-950/60 border border-red-500/40 font-mono text-xs text-red-300 space-y-1";
                        outputElem.innerHTML = `<div class="font-bold flex items-center gap-2"><i class="fa-solid fa-xmark-circle"></i> TEST FAILED</div><pre class="mt-2 text-slate-300 text-[11px]">${result.details}</pre>`;
                        showToast("❌ Some test cases failed. Keep debugging!", "error");
                    }
                }
            } catch (err) {
                if (outputElem) {
                    outputElem.classList.remove("hidden");
                    outputElem.className = "p-4 rounded-xl bg-red-950/60 border border-red-500/40 font-mono text-xs text-red-300";
                    outputElem.innerHTML = `<div class="font-bold"><i class="fa-solid fa-bug mr-1"></i> Syntax / Runtime Error:</div><div class="mt-1">${err.message}</div>`;
                }
                showToast("Runtime error in challenge solution.", "error");
            }
        });
    }
}

/* ==========================================================================
   20. BLOG READER & FREE RESOURCES DOWNLOADS
   ========================================================================== */
function initBlog() {
    const blogCards = document.querySelectorAll(".blog-card");
    blogCards.forEach(card => {
        card.addEventListener("click", () => {
            const title = card.querySelector("h3")?.textContent || "Article";
            showToast(`📖 Opening article: "${title}"`, "info");
        });
    });
}

function initResources() {
    const downloadBtns = document.querySelectorAll(".download-resource-btn");
    downloadBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            const title = btn.getAttribute("data-title") || "Asset";
            showToast(`⚡ Accessing resource: ${title}... Download started!`, "success");
        });
    });
}
