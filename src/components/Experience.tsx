import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  type Variants,
} from "motion/react";
import {
  Award,
  Briefcase,
  Calendar,
  ChevronDown,
  GraduationCap,
  Server,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { ExperienceItem } from "../types";

/* -------------------------------------------------------------------------- */
/*                              Motion variants                               */
/* -------------------------------------------------------------------------- */

// Cards rise into view with a slight stagger based on their index.
const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40, scale: 0.985 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 95,
      damping: 19,
      mass: 0.9,
      delay: i * 0.08,
    },
  }),
};

const listVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.2 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, x: -16 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { type: "spring", stiffness: 170, damping: 21 },
  },
};

const tagVariants: Variants = {
  hidden: { opacity: 0, scale: 0.7, y: 8 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: "spring", stiffness: 320, damping: 19 },
  },
};

const nodeVariants: Variants = {
  hidden: { scale: 0, rotate: -30, opacity: 0 },
  visible: {
    scale: 1,
    rotate: 0,
    opacity: 1,
    transition: { type: "spring", stiffness: 240, damping: 15 },
  },
};

/* -------------------------------------------------------------------------- */
/*                              Animated counter                              */
/* -------------------------------------------------------------------------- */

function Counter({
  to,
  decimals = 0,
  suffix = "",
}: {
  to: number;
  decimals?: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const duration = 1500;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(to * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);

  return (
    <span ref={ref}>
      {value.toFixed(decimals)}
      {suffix}
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/*                                   Component                                */
/* -------------------------------------------------------------------------- */

type TimelineExperience = ExperienceItem & { tags: string[] };

export default function Experience() {
  const experiences: TimelineExperience[] = [
    {
      id: "ucsy-bachelor",
      role: "Bachelor of Computer Science (Software Engineering)",
      organization: "University of Computer Studies, Yangon (UCSY)",
      period: "2022 — 2027",
      type: "academic",
      tags: ["Software Engineering", "Architecture", "Databases", "Agile / QA"],
      description: [
        "Rigorous 5-year curriculum focusing heavily on core Computer Science subjects and practical Software Engineering.",
        "Coursework: Advanced Software Architecture, Distributed Database Designs, Algorithms & Complexity, Web Technologies, Object-Oriented Systems, and Human-Computer Interaction.",
        "Completed practical lab projects simulating full agile sprint lifecycles and software QA assessments.",
      ],
      current: true,
    },
    // {
    //   id: 'capstone-lead',
    //   role: 'Capstone Project Team Leader',
    //   organization: 'University of Computer Studies, Yangon (UCSY)',
    //   period: '2025 — 2026',
    //   type: 'academic',
    //   tags: ['React', 'REST API', 'Team Lead'],
    //   description: [
    //     'Designed and constructed a secure Student Resource Sharing Portal as the final-year capstone achievement.',
    //     'Led a team of classmates to define technical systems, design responsive interfaces in React, compile clean RESTful APIs, and configure unified relational schemas.',
    //     'Received high commendation from the academic faculty panel for scalable code organization and software testing coverage.'
    //   ]
    // },
    {
      id: "springboot-learning",
      role: "Java Spring Boot Learner",
      organization: "Self-directed / Academic Study",
      period: "2025 — 2026",
      type: "learning",
      tags: ["Java", "Spring Boot", "REST API", "Spring Data JPA", "MySQL"],
      description: [
        "Studied core Java fundamentals including OOP principles, collections, exception handling, and multithreading.",
        "Built backend applications using Spring Boot framework with RESTful API design and MVC architecture.",
        "Practiced database integration using Spring Data JPA with SQL databases for CRUD operations.",
        "Developed small projects to understand dependency injection, authentication, and basic security concepts.",
      ],
    },
    {
      id: "flutter-learning",
      role: "Flutter Mobile App Developer Learner",
      organization: "Self-directed / Academic Study",
      period: "2025 — 2026",
      type: "learning",
      tags: ["Dart", "Flutter", "Riverpod", "Firebase", "REST APIs"],
      description: [
        "Studied Dart programming language fundamentals including asynchronous programming, OOP concepts, and null safety.",
        "Built cross-platform mobile applications using Flutter framework with widget-based UI development.",
        "Practiced state management techniques such as Provider and Riverpod for scalable app architecture.",
        "Integrated RESTful APIs and Firebase services for authentication, real-time database, and cloud storage.",
        "Developed UI-focused projects with responsive design principles for Android and iOS platforms.",
      ],
    },
  ];

  // The current milestone starts expanded; the rest can be unfolded on demand.
  const [expandedId, setExpandedId] = useState<string | null>("ucsy-bachelor");

  const getIcon = (exp: TimelineExperience) => {
    if (exp.id.includes("spring"))
      return <Server className="h-5 w-5 text-white" strokeWidth={2} />;
    if (exp.id.includes("flutter"))
      return <Smartphone className="h-5 w-5 text-white" strokeWidth={2} />;
    if (exp.type === "academic")
      return <GraduationCap className="h-5 w-5 text-white" strokeWidth={2} />;
    return <Briefcase className="h-5 w-5 text-white" strokeWidth={2} />;
  };

  const getAccent = (exp: TimelineExperience) => {
    if (exp.id.includes("spring"))
      return "from-cyan-400 to-sky-600 shadow-sky-500/40";
    if (exp.id.includes("flutter"))
      return "from-indigo-400 to-blue-600 shadow-indigo-500/40";
    return "from-[#8fc3ec] via-[#74b3e2] to-[#3b82f6] shadow-blue-500/40";
  };

  const stats = [
    { value: <Counter to={2027} />, label: "Expected Graduation" },
    { value: <Counter to={3.92} decimals={2} />, label: "Current CGPA" },
    { value: <Counter to={experiences.length} />, label: "Milestones" },
  ];

  return (
    <section
      id="experience"
      className="py-24 relative overflow-hidden bg-slate-50/50 dark:bg-slate-950/40 z-10"
    >
      {/* Soft ambient blobs */}
      <div
        className="pointer-events-none absolute -top-24 right-[-6rem] h-80 w-80 rounded-full bg-blue-400/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 left-[-6rem] h-80 w-80 rounded-full bg-sky-400/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.35fr] gap-14 lg:gap-20 items-start">
          {/* ------ Left column: sticky intro panel ------ */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ type: "spring", stiffness: 95, damping: 20 }}
            className="lg:sticky lg:top-28"
            id="experience-header"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-200/70 bg-blue-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-blue-500 dark:border-blue-500/30 dark:text-blue-300">
              <Sparkles className="h-3.5 w-3.5" />
              Career Journey
            </span>

            <h2 className="font-display font-medium text-4xl sm:text-5xl text-slate-800 dark:text-slate-100 tracking-tight mt-6 mb-4">
              Experience &amp;{" "}
              <span className="text-blue-400 font-bold">Timeline</span>
            </h2>
            <p className="text-slate-500 dark:text-slate-400 font-sans font-light text-base sm:text-lg leading-relaxed mb-10">
              An overview of my academic achievements, key university
              leadership milestones, and initial professional experience —
              the road so far, and where it&rsquo;s heading.
            </p>

            {/* Animated stat counters */}
            <div className="grid grid-cols-3 gap-3 mb-8">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-slate-200/80 bg-white dark:border-slate-800 dark:bg-slate-900 px-3 py-4 text-center shadow-sm"
                >
                  <div className="font-display text-xl sm:text-2xl font-bold text-blue-500 dark:text-blue-400">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-[10px] sm:text-[11px] font-medium uppercase tracking-wide text-slate-400 dark:text-slate-500">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Academic honours callout */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ type: "spring", stiffness: 110, damping: 20, delay: 0.15 }}
              whileHover={{ y: -4 }}
              className="p-6 bg-blue-50/40 dark:bg-blue-500/10 border border-blue-100/60 dark:border-blue-500/20 rounded-2xl flex items-center space-x-4 shadow-sm hover:shadow-md hover:shadow-blue-500/10 transition-shadow duration-300"
              id="academic-honours-callout"
            >
              <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-amber-400/15 ring-1 ring-amber-400/30">
                <Award className="w-6 h-6 text-amber-500" />
              </span>
              <div>
                <h4 className="font-display font-semibold text-slate-800 dark:text-slate-100 text-sm">
                  UCSY Academic Distinction
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-sans leading-relaxed mt-0.5 font-light">
                  Maintained high academic performance, placing in top echelon
                  ranks for Software Engineering project showcases and
                  participating as a campus resource mentor for junior cohorts.
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* ------ Right column: left-rail journey timeline ------ */}
          <div className="relative" id="experience-timeline">
            {/* Rail track + one-time draw-down fill */}
            <div
              className="absolute left-[22px] top-3 bottom-3 w-[3px] -translate-x-1/2 rounded-full bg-slate-200/80 dark:bg-slate-700/40"
              aria-hidden="true"
            >
              <motion.div
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 origin-top rounded-full bg-gradient-to-b from-[#74b3e2] via-sky-400 to-blue-600 shadow-[0_0_12px_rgba(59,130,246,0.55)]"
              />
            </div>

            <div className="space-y-8">
              {experiences.map((exp, idx) => {
                const isExpanded = expandedId === exp.id;
                const visibleBullets = exp.description.slice(0, 2);
                const hiddenBullets = exp.description.slice(2);
                const startYear = exp.period.split("—")[0]?.trim();

                return (
                  <motion.div
                    key={exp.id}
                    custom={idx}
                    variants={cardVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-60px" }}
                    className="relative flex items-start gap-5 md:gap-7"
                    id={`experience-row-${exp.id}`}
                  >
                    {/* Node orb on the rail */}
                    <motion.div
                      variants={nodeVariants}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, margin: "-60px" }}
                      transition={{ delay: idx * 0.1 }}
                      className="relative z-10 shrink-0"
                      id={`experience-node-${exp.id}`}
                    >
                      <motion.div
                        whileHover={{ scale: 1.12, rotate: -6 }}
                        transition={{
                          type: "spring",
                          stiffness: 320,
                          damping: 14,
                        }}
                        className={`relative flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br shadow-lg ring-4 ring-[#f7fbfe] dark:ring-slate-950 cursor-pointer ${getAccent(exp)}`}
                      >
                        {exp.current && (
                          <span className="absolute inset-0 rounded-full bg-blue-400/40 animate-ping" />
                        )}
                        <span className="relative flex items-center justify-center">
                          {getIcon(exp)}
                        </span>
                      </motion.div>
                    </motion.div>

                    {/* Card */}
                    <motion.div
                      whileHover={{ y: -4 }}
                      transition={{ type: "spring", stiffness: 260, damping: 22 }}
                      className={`group relative flex-1 overflow-hidden rounded-3xl bg-white dark:bg-slate-900 p-6 sm:p-7 border shadow-sm hover:shadow-xl hover:shadow-blue-500/10 dark:hover:shadow-blue-500/10 transition-shadow duration-300 ${
                        exp.current
                          ? "border-blue-300/80 dark:border-blue-500/60 ring-2 ring-blue-400/20 dark:ring-blue-500/15"
                          : "border-slate-200/80 dark:border-slate-800 hover:border-blue-200/70 dark:hover:border-blue-500/40"
                      }`}
                    >
                      {/* Left accent bar that grows on hover */}
                      <div className="absolute left-0 top-0 h-full w-1 origin-top scale-y-0 bg-gradient-to-b from-[#74b3e2] to-blue-600 transition-transform duration-500 group-hover:scale-y-100" />

                      {/* Ghost start-year watermark */}
                      <span
                        className="pointer-events-none absolute right-4 top-2 select-none font-display text-5xl font-bold tracking-tight text-slate-900/[0.04] dark:text-white/[0.05]"
                        aria-hidden="true"
                      >
                        {startYear}
                      </span>

                      {exp.current && (
                        <span className="absolute right-5 top-5 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#74b3e2] to-blue-500 px-3 py-1 font-sans text-[10px] font-bold uppercase tracking-wider text-white shadow-md shadow-blue-500/30">
                          <span className="relative flex h-2 w-2">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75" />
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
                          </span>
                          Active
                        </span>
                      )}

                      {/* Period + type */}
                      <div className="relative flex flex-wrap items-center gap-2 mb-3">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-[11px] font-medium text-slate-500 dark:border-slate-700/70 dark:bg-slate-800/80 dark:text-slate-300">
                          <Calendar className="h-3.5 w-3.5 text-blue-400" />
                          {exp.period}
                        </span>
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-blue-500 dark:text-blue-300">
                          {exp.type}
                        </span>
                      </div>

                      {/* Role & Org */}
                      <h3 className="relative font-display font-bold text-lg text-slate-800 dark:text-slate-100 leading-snug">
                        {exp.role}
                      </h3>
                      <h4 className="relative font-sans font-medium text-blue-500 dark:text-blue-400 text-sm mb-4 mt-0.5">
                        {exp.organization}
                      </h4>

                      {/* First highlights (always visible, staggered in) */}
                      <motion.ul
                        variants={listVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-40px" }}
                        className="relative space-y-2 text-slate-500 dark:text-slate-400 font-sans text-sm font-light leading-relaxed"
                      >
                        {visibleBullets.map((bullet, index) => (
                          <motion.li
                            key={index}
                            variants={itemVariants}
                            className="flex items-start"
                          >
                            <span className="mr-2 mt-0.5 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full bg-blue-500/10">
                              <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                            </span>
                            <span>{bullet}</span>
                          </motion.li>
                        ))}
                      </motion.ul>

                      {/* Remaining highlights (expandable) */}
                      <AnimatePresence initial={false}>
                        {isExpanded && hiddenBullets.length > 0 && (
                          <motion.ul
                            key="more"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{
                              duration: 0.4,
                              ease: [0.4, 0, 0.2, 1],
                            }}
                            className="relative space-y-2 overflow-hidden pt-2 text-slate-500 dark:text-slate-400 font-sans text-sm font-light leading-relaxed"
                          >
                            {hiddenBullets.map((bullet, index) => (
                              <motion.li
                                key={index}
                                initial={{ opacity: 0, x: -12 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.12 + index * 0.07 }}
                                className="flex items-start"
                              >
                                <span className="mr-2 mt-0.5 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full bg-blue-500/10">
                                  <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                                </span>
                                <span>{bullet}</span>
                              </motion.li>
                            ))}
                          </motion.ul>
                        )}
                      </AnimatePresence>

                      {hiddenBullets.length > 0 && (
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedId(isExpanded ? null : exp.id)
                          }
                          aria-expanded={isExpanded}
                          className="relative mt-4 inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-blue-500 transition-colors hover:text-blue-600 dark:text-blue-400 dark:hover:text-blue-300"
                        >
                          {isExpanded
                            ? "Show fewer highlights"
                            : `Show ${hiddenBullets.length} more highlights`}
                          <motion.span
                            animate={{ rotate: isExpanded ? 180 : 0 }}
                            transition={{ duration: 0.3 }}
                            className="flex items-center"
                          >
                            <ChevronDown className="h-4 w-4" />
                          </motion.span>
                        </button>
                      )}

                      {/* Skill / focus tags */}
                      <motion.ul
                        variants={listVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-40px" }}
                        className="relative mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-4 dark:border-slate-800"
                      >
                        {exp.tags.map((tag) => (
                          <motion.li
                            key={tag}
                            variants={tagVariants}
                            whileHover={{ scale: 1.06 }}
                            className="cursor-default rounded-full border border-blue-200/70 bg-blue-500/[0.07] px-3 py-1 text-[11px] font-medium text-blue-600 dark:border-blue-500/25 dark:text-blue-300"
                          >
                            {tag}
                          </motion.li>
                        ))}
                      </motion.ul>
                    </motion.div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
