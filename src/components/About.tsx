import type { ReactNode } from 'react';
import { motion, type Variants } from 'motion/react';
import {
  Atom,
  Code2,
  FileCode2,
  GraduationCap,
  MapPin,
  Server,
  Smartphone,
} from 'lucide-react';

/* -------------------------------------------------------------------------- */
/*                            Code syntax colours                             */
/* -------------------------------------------------------------------------- */

function Kw({ children }: { children: ReactNode }) {
  return (
    <span className="font-semibold text-blue-500 dark:text-blue-400">
      {children}
    </span>
  );
}

function Str({ children }: { children: ReactNode }) {
  return (
    <span className="text-emerald-600 dark:text-emerald-400">{children}</span>
  );
}

function Prop({ children }: { children: ReactNode }) {
  return (
    <span className="text-slate-700 dark:text-slate-200">{children}</span>
  );
}

function Punct({ children }: { children: ReactNode }) {
  return (
    <span className="text-slate-400 dark:text-slate-500">{children}</span>
  );
}

function Bool({ children }: { children: ReactNode }) {
  return (
    <span className="font-semibold text-amber-500 dark:text-amber-400">
      {children}
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/*                              Motion variants                               */
/* -------------------------------------------------------------------------- */

const fadeLeft: Variants = {
  hidden: { opacity: 0, x: -32 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { type: 'spring', stiffness: 90, damping: 20 },
  },
};

const staggerParent: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } },
};

const popItem: Variants = {
  hidden: { opacity: 0, scale: 0.75, y: 10 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 300, damping: 19 },
  },
};

const codeWindow: Variants = {
  hidden: { opacity: 0, y: 36, rotate: 2 },
  visible: {
    opacity: 1,
    y: 0,
    rotate: 1,
    transition: {
      type: 'spring',
      stiffness: 80,
      damping: 18,
      staggerChildren: 0.07,
      delayChildren: 0.2,
    },
  },
};

const codeLine: Variants = {
  hidden: { opacity: 0, x: -12 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { type: 'spring', stiffness: 200, damping: 22 },
  },
};

const statCard: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 110,
      damping: 20,
      delay: i * 0.1,
    },
  }),
};

/* -------------------------------------------------------------------------- */
/*                                   Component                                */
/* -------------------------------------------------------------------------- */

export default function About() {
  const stats = [
    {
      icon: GraduationCap,
      label: 'Education',
      value: 'B.C.Sc (Software Engineering)',
      detail: 'UCSY',
    },
    {
      icon: Code2,
      label: 'Core Focus',
      value: 'Full Stack Development',
      detail: 'Clean Code & Patterns',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Yangon, Myanmar',
      detail: 'Myanmar (UTC+6:30)',
    },
  ];

  const focusAreas = [
    'Web Development',
    'Mobile Apps',
    'Backend APIs',
    'Databases',
  ];

  const floatingBadges = [
    {
      icon: Atom,
      label: 'React',
      position: '-top-5 right-2 sm:-right-5',
      duration: 3.2,
      delay: 0,
    },
    {
      icon: Smartphone,
      label: 'Flutter',
      position: 'top-[42%] -left-2 sm:-left-7',
      duration: 3.9,
      delay: 0.6,
    },
    {
      icon: Server,
      label: 'Spring Boot',
      position: '-bottom-5 right-8',
      duration: 3.5,
      delay: 1.1,
    },
  ];

  const codeLines: ReactNode[] = [
    <>
      <Kw>const</Kw> <Prop>developer</Prop> <Punct>=</Punct>{' '}
      <Punct>{'{'}</Punct>
    </>,
    <>
      {'  '}
      <Prop>name</Prop>
      <Punct>:</Punct> <Str>"Wai Yan Htet"</Str>
      <Punct>,</Punct>
    </>,
    <>
      {'  '}
      <Prop>role</Prop>
      <Punct>:</Punct> <Str>"Software Developer"</Str>
      <Punct>,</Punct>
    </>,
    <>
      {'  '}
      <Prop>location</Prop>
      <Punct>:</Punct> <Str>"Yangon, Myanmar"</Str>
      <Punct>,</Punct>
    </>,
    <>
      {'  '}
      <Prop>education</Prop>
      <Punct>:</Punct> <Str>"B.C.Sc (Software Engineering)"</Str>
      <Punct>,</Punct>
    </>,
    <>
      {'  '}
      <Prop>focus</Prop>
      <Punct>:</Punct> <Punct>[</Punct>
      <Str>"Web Apps"</Str>
      <Punct>,</Punct> <Str>"Mobile Apps"</Str>
      <Punct>,</Punct> <Str>"Backend APIs"</Str>
      <Punct>],</Punct>
    </>,
    <>
      {'  '}
      <Prop>learning</Prop>
      <Punct>:</Punct> <Punct>[</Punct>
      <Str>"Java Spring Boot"</Str>
      <Punct>,</Punct> <Str>"Clean Architecture"</Str>
      <Punct>],</Punct>
    </>,
    <>
      {'  '}
      <Prop>hireable</Prop>
      <Punct>:</Punct> <Bool>true</Bool>
    </>,
    <Punct>{'};'}</Punct>,
  ];

  return (
    <section
      id="about"
      className="py-24 relative overflow-hidden bg-white dark:bg-slate-900 z-15"
    >
      {/* Ambient glow accents (no profile photo in this design) */}
      <div
        className="pointer-events-none absolute -top-24 right-[-4rem] h-72 w-72 rounded-full bg-blue-400/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-28 left-[-4rem] h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">
          {/* Left Column: Copy & focus chips */}
          <motion.div
            variants={staggerParent}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="lg:col-span-6 flex flex-col justify-center"
            id="about-content"
          >
            <motion.div variants={fadeLeft}>
              <h2 className="font-display font-medium text-4xl sm:text-5xl text-slate-800 dark:text-slate-100 tracking-tight mb-8">
                About <span className="text-blue-400 font-bold">Me</span>
              </h2>

              <div className="space-y-6 text-slate-600 dark:text-slate-300 font-sans leading-relaxed text-base sm:text-lg font-light">
                <p>
                  I am a Software Engineering student specializing{' '}
                  <strong className="font-semibold text-slate-800 dark:text-slate-100">
                    database management, mobile development, backend
                    development and React web development.
                  </strong>{' '}
                  Skilled in developing responsive, high-performance
                  applications with a strong foundation in software
                  engineering principles, problem-solving, and modern
                  development tools. I am also expanding my knowledge of
                  backend development by learning{' '}
                  <strong className="font-semibold text-slate-800 dark:text-slate-100">
                    Java Spring Boot and modern software development
                    practices.
                  </strong>
                </p>
                <p>
                  I enjoy turning ideas into reliable, user-friendly
                  products — from database design and APIs on the backend to
                  polished interfaces people love to use on the frontend.
                </p>
              </div>

              {/* Focus-area chips */}
              <div className="mt-9">
                <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-3">
                  My focus
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {focusAreas.map((area) => (
                    <motion.span
                      key={area}
                      variants={popItem}
                      whileHover={{ scale: 1.07 }}
                      transition={{
                        type: 'spring',
                        stiffness: 320,
                        damping: 18,
                      }}
                      className="cursor-default rounded-full border border-blue-200/70 bg-blue-50/70 px-4 py-2 text-sm font-medium text-blue-600 dark:border-blue-500/25 dark:bg-blue-500/10 dark:text-blue-300"
                    >
                      {area}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Code-editor card with floating skill badges */}
          <div
            className="lg:col-span-6 relative mx-auto w-full max-w-md lg:max-w-none"
            id="about-visual-wrapper"
          >
            <div
              className="absolute -top-8 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-blue-400/15 blur-3xl pointer-events-none"
              aria-hidden="true"
            />

            <motion.div
              variants={codeWindow}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              whileHover={{ y: -6 }}
              className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-blue-500/10 dark:border-slate-700/70 dark:bg-slate-900 dark:shadow-blue-500/5"
              id="about-code-window"
            >
              {/* Editor chrome */}
              <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-700/70 dark:bg-slate-800/60">
                <span className="h-3 w-3 rounded-full bg-rose-400" />
                <span className="h-3 w-3 rounded-full bg-amber-400" />
                <span className="h-3 w-3 rounded-full bg-emerald-400" />
                <span className="ml-3 inline-flex items-center gap-1.5 rounded-md bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-slate-600 shadow-sm dark:bg-slate-900 dark:text-slate-300">
                  <FileCode2 className="h-3.5 w-3.5 text-blue-400" />
                  about.ts
                </span>
                <span className="ml-auto font-mono text-[10px] uppercase tracking-wide text-slate-400 dark:text-slate-500">
                  TypeScript
                </span>
              </div>

              {/* Code body */}
              <div className="overflow-x-auto bg-slate-50/60 px-5 py-5 dark:bg-slate-950/50">
                <pre className="whitespace-nowrap font-mono text-[12px] leading-6 sm:text-[13px]">
                  {codeLines.map((line, i) => (
                    <motion.code
                      key={i}
                      variants={codeLine}
                      className="flex"
                    >
                      <span className="mr-4 w-5 shrink-0 select-none text-right text-slate-300 dark:text-slate-600">
                        {i + 1}
                      </span>
                      <span>{line}</span>
                    </motion.code>
                  ))}
                </pre>
              </div>

              {/* Status bar */}
              <div className="flex items-center justify-between border-t border-slate-200 bg-blue-500/[0.05] px-4 py-2.5 font-mono text-[10px] text-slate-400 dark:border-slate-700/70 dark:text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  </span>
                  available for work
                </span>
                <span>UTF-8 · LF</span>
              </div>
            </motion.div>

            {/* Floating skill badges */}
            {floatingBadges.map((badge) => (
              <motion.div
                key={badge.label}
                initial={{ opacity: 0, scale: 0.6 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  type: 'spring',
                  stiffness: 260,
                  damping: 17,
                  delay: 0.5 + badge.delay,
                }}
                className={`absolute z-20 ${badge.position}`}
              >
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{
                    duration: badge.duration,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: badge.delay,
                  }}
                  className="flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-lg shadow-blue-500/10 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  <badge.icon className="h-4 w-4 text-blue-400" />
                  {badge.label}
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Stats Grid (full width) */}
        <div
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-16"
          id="about-stats-grid"
        >
          {stats.map((st, i) => (
            <motion.div
              key={st.label}
              custom={i}
              variants={statCard}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              whileHover={{ y: -4 }}
              className="group p-6 rounded-2xl bg-gradient-to-br from-blue-50/40 to-slate-50 dark:from-blue-500/10 dark:to-slate-800 border border-slate-100 dark:border-slate-700/60 shadow-sm hover:shadow-lg hover:shadow-blue-500/10 transition-shadow duration-300"
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-500 transition-transform duration-300 group-hover:scale-110 dark:text-blue-400">
                  <st.icon className="h-5 w-5" />
                </span>
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  {st.label}
                </span>
              </div>
              <div className="text-base font-bold text-slate-800 dark:text-slate-100 leading-tight">
                {st.value}
              </div>
              <div className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                {st.detail}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
