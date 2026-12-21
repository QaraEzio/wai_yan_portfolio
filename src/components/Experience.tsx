import { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "motion/react";
import {
  Briefcase,
  GraduationCap,
  Calendar,
  Award,
  Server,
  Smartphone,
} from "lucide-react";
import { ExperienceItem } from "../types";

/* -------------------------------------------------------------------------- */
/*                              Motion variants                               */
/* -------------------------------------------------------------------------- */

// Cards slide in from their side of the beam; `custom` carries the direction.
const cardVariants: Variants = {
  hidden: (fromRight: boolean) => ({
    opacity: 0,
    x: fromRight ? 56 : -56,
    y: 24,
    scale: 0.97,
  }),
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 90, damping: 18, mass: 0.9 },
  },
};

const listVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.25 } },
};

const bulletVariants: Variants = {
  hidden: { opacity: 0, x: -14 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { type: "spring", stiffness: 160, damping: 20 },
  },
};

const nodeVariants: Variants = {
  hidden: { scale: 0, rotate: -40, opacity: 0 },
  visible: {
    scale: 1,
    rotate: 0,
    opacity: 1,
    transition: { type: "spring", stiffness: 260, damping: 16 },
  },
};

const connectorVariants: Variants = {
  hidden: { scale: 0, rotate: 225, opacity: 0 },
  visible: {
    scale: 1,
    rotate: 45,
    opacity: 1,
    transition: { type: "spring", stiffness: 220, damping: 18, delay: 0.15 },
  },
};

/* -------------------------------------------------------------------------- */
/*                                   Component                                */
/* -------------------------------------------------------------------------- */

export default function Experience() {
  const experiences: ExperienceItem[] = [
    {
      id: "ucsy-bachelor",
      role: "Bachelor of Computer Science (Software Engineering)",
      organization: "University of Computer Studies, Yangon (UCSY)",
      period: "2022 — 2027",
      type: "academic",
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
      description: [
        "Studied Dart programming language fundamentals including asynchronous programming, OOP concepts, and null safety.",
        "Built cross-platform mobile applications using Flutter framework with widget-based UI development.",
        "Practiced state management techniques such as Provider and Riverpod for scalable app architecture.",
        "Integrated RESTful APIs and Firebase services for authentication, real-time database, and cloud storage.",
        "Developed UI-focused projects with responsive design principles for Android and iOS platforms.",
      ],
    },
  ];

  const getIcon = (exp: ExperienceItem) => {
    if (exp.id.includes("spring"))
      return <Server className="h-5 w-5 text-white" strokeWidth={2} />;
    if (exp.id.includes("flutter"))
      return <Smartphone className="h-5 w-5 text-white" strokeWidth={2} />;
    if (exp.type === "academic")
      return <GraduationCap className="h-5 w-5 text-white" strokeWidth={2} />;
    return <Briefcase className="h-5 w-5 text-white" strokeWidth={2} />;
  };

  /* Scroll-driven energy beam ------------------------------------------------ */
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 78%", "end 55%"],
  });
  const beamScaleY = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    mass: 0.4,
  });
  // Glowing comet dot riding the tip of the beam.
  const cometTop = useTransform(beamScaleY, [0, 1], ["0%", "100%"]);

  return (
    <section
      id="experience"
      className="py-24 relative overflow-hidden bg-slate-50/50 dark:bg-slate-950/40 z-10"
    >
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ type: "spring", stiffness: 100, damping: 20 }}
          className="text-center max-w-2xl mx-auto mb-20"
          id="experience-header"
        >
          <h2 className="font-display font-medium text-4xl sm:text-5xl text-slate-800 dark:text-slate-100 tracking-tight mb-4">
            Experience &amp;{" "}
            <span className="text-blue-400 font-bold">Timeline</span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400 font-sans font-light text-base sm:text-lg leading-relaxed">
            An overview of my academic achievements, key university leadership
            milestones, and initial professional experience.
          </p>
        </motion.div>

        {/* Timeline Path Structure */}
        <div
          ref={timelineRef}
          className="relative max-w-4xl mx-auto"
          id="experience-timeline"
        >
          {/* Energy beam track: static rail + scroll-filled gradient progress */}
          <div
            className="absolute left-6 md:left-1/2 top-5 bottom-5 w-[3px] -translate-x-1/2 rounded-full bg-slate-200/80 dark:bg-slate-700/40"
            aria-hidden="true"
          >
            <motion.div
              style={{ scaleY: beamScaleY }}
              className="absolute inset-0 origin-top rounded-full bg-gradient-to-b from-[#74b3e2] via-sky-400 to-blue-600 shadow-[0_0_14px_rgba(59,130,246,0.65)]"
            />
            {/* Travelling comet glow at the tip of the beam */}
            <motion.div
              style={{ top: cometTop }}
              className="absolute left-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-400 ring-4 ring-blue-400/30 shadow-[0_0_16px_rgba(59,130,246,0.9)]"
            />
          </div>

          <div className="space-y-12">
            {experiences.map((exp, idx) => {
              const isEven = idx % 2 === 0;
              // Card sits on the right of the beam for odd rows, left for even rows.
              const cardFromRight = !isEven;
              return (
                <div
                  key={exp.id}
                  className={`flex flex-col md:flex-row relative items-start ${
                    isEven ? "md:flex-row-reverse" : ""
                  }`}
                  id={`experience-row-${exp.id}`}
                >
                  {/* Timeline node: spring pop-in orb with hover tilt */}
                  <motion.div
                    variants={nodeVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-70px" }}
                    className="absolute left-6 md:left-1/2 top-0 z-10 -translate-x-1/2"
                    id={`experience-node-${exp.id}`}
                  >
                    <motion.div
                      whileHover={{ scale: 1.14, rotate: -6 }}
                      transition={{
                        type: "spring",
                        stiffness: 320,
                        damping: 14,
                      }}
                      className="relative flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#8fc3ec] via-[#74b3e2] to-[#3b82f6] shadow-[0_8px_24px_rgba(59,130,246,0.45)] ring-4 ring-white dark:ring-slate-950 cursor-pointer"
                    >
                      {/* Live pulse ring on the current item */}
                      {exp.current && (
                        <span className="absolute inset-0 rounded-full bg-blue-400/40 animate-ping" />
                      )}
                      <span className="relative flex items-center justify-center">
                        {getIcon(exp)}
                      </span>
                    </motion.div>
                  </motion.div>

                  {/* Offset empty column space for desktop center mapping */}
                  <div className="w-full md:w-1/2" />

                  {/* Visual Content Card Container */}
                  <div className="w-full md:w-[45%] pl-16 md:pl-0">
                    <motion.div
                      custom={cardFromRight}
                      variants={cardVariants}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, margin: "-70px" }}
                      whileHover={{ y: -6 }}
                      transition={{
                        type: "spring",
                        stiffness: 90,
                        damping: 18,
                        mass: 0.9,
                      }}
                      className={`group relative overflow-hidden rounded-3xl bg-white dark:bg-slate-900 p-7 border shadow-sm hover:shadow-xl hover:shadow-blue-500/10 dark:hover:shadow-blue-500/10 transition-shadow duration-300 ${
                        exp.current
                          ? "border-blue-300/80 dark:border-blue-500/60 ring-2 ring-blue-400/20 dark:ring-blue-500/15"
                          : "border-slate-150 dark:border-slate-800 hover:border-blue-200/70 dark:hover:border-blue-500/40"
                      }`}
                    >
                      {/* Gradient accent bar revealed on hover */}
                      <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-[#74b3e2] via-sky-400 to-blue-600 transition-transform duration-500 group-hover:scale-x-100" />

                      {/* Current tag overlay label */}
                      {exp.current && (
                        <span className="absolute -top-0 right-6 translate-y-0 inline-flex items-center gap-2 rounded-b-xl rounded-t-none bg-gradient-to-r from-[#74b3e2] to-blue-500 px-3 py-1.5 font-sans text-[10px] font-bold uppercase tracking-wider text-white shadow-md shadow-blue-500/30">
                          <span className="relative flex h-2 w-2">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75" />
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
                          </span>
                          Active Course
                        </span>
                      )}

                      {/* Period + type chips */}
                      <div className="flex flex-wrap items-center gap-2 mb-4">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-[11px] font-medium text-slate-500 dark:border-slate-700/70 dark:bg-slate-800/80 dark:text-slate-300">
                          <Calendar className="h-3.5 w-3.5 text-blue-400" />
                          {exp.period}
                        </span>
                        <span className="inline-flex items-center rounded-full bg-blue-500/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-blue-500 dark:text-blue-300">
                          {exp.type}
                        </span>
                      </div>

                      {/* Role & Org */}
                      <h3 className="font-display font-bold text-lg text-slate-800 dark:text-slate-100 leading-snug">
                        {exp.role}
                      </h3>
                      <h4 className="font-sans font-medium text-blue-500 dark:text-blue-400 text-sm mb-4 mt-0.5">
                        {exp.organization}
                      </h4>

                      {/* Bullets list — staggered reveal */}
                      <motion.ul
                        variants={listVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-60px" }}
                        className="space-y-2 text-slate-500 dark:text-slate-400 font-sans text-sm font-light leading-relaxed"
                      >
                        {exp.description.map((bullet, index) => (
                          <motion.li
                            key={index}
                            variants={bulletVariants}
                            className="flex items-start"
                          >
                            <span className="mr-2 mt-0.5 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full bg-blue-500/10 text-blue-400">
                              <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                            </span>
                            <span>{bullet}</span>
                          </motion.li>
                        ))}
                      </motion.ul>

                      {/* Animated diamond connector (desktop) */}
                      <motion.div
                        variants={connectorVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-70px" }}
                        className={`absolute top-10 z-10 hidden h-4 w-4 border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900 md:block ${
                          cardFromRight ? "-left-2" : "-right-2"
                        }`}
                      />
                    </motion.div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Academic Honours Footer note */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ type: "spring", stiffness: 100, damping: 20 }}
          whileHover={{ y: -4 }}
          className="mt-20 text-center max-w-xl mx-auto p-6 bg-blue-50/30 dark:bg-blue-500/10 border border-blue-100/50 dark:border-blue-500/20 rounded-2xl flex items-center space-x-4 shadow-sm hover:shadow-md hover:shadow-blue-500/10 transition-shadow duration-300"
          id="academic-honours-callout"
        >
          <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-amber-400/15 ring-1 ring-amber-400/30">
            <Award className="w-6 h-6 text-amber-500" />
          </span>
          <div className="text-left">
            <h4 className="font-display font-semibold text-slate-800 dark:text-slate-100 text-sm">
              UCSY Academic Distinction
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-sans leading-relaxed mt-0.5 font-light">
              Maintained high academic performance, placing in top echelon ranks
              for Software Engineering project showcases and participating as a
              campus resource mentor for junior cohorts.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
