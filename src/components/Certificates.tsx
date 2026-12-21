import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { FrostedFolderLookbook, FolderSheet } from './ui/frosted-folder-lookbook';
import { Certificate } from '../types';
import { useTheme } from '../lib/theme';
import ctc_leadership from '../assets/images/ctc_leadership.jpg'

export default function Certificates() {
  const { isDark } = useTheme();
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);
  const [showMobileInfo, setShowMobileInfo] = useState(false);

  useEffect(() => {
    setShowMobileInfo(false);
    if (!selectedCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [selectedCert]);

  const certificates: Certificate[] = [
    {
      id: 'spring-boot-cert',
      code: 'Cert 01',
      title: 'Leadership',
      issuer: 'University & Backend Engineering Track',
      date: '2026',
      credentialId: 'UCSY-SB-2026-01',
      description:
        'Completed comprehensive training in enterprise Java backend development using Spring Boot, Spring Data JPA, RESTful API architecture, dependency injection, and relational database integration with MySQL.',
      skills: ['Java', 'Spring Boot', 'REST API', 'Spring Data JPA', 'MySQL'],
      image: ctc_leadership,
      verifyUrl: 'https://github.com/QaraEzio',
    },
    {
      id: 'react-ts-cert',
      code: 'Cert 02',
      title: 'Modern React & TypeScript',
      issuer: 'Frontend Web Architecture Program',
      date: '2025',
      credentialId: 'FE-RT-2025-04',
      description:
        'Mastered component-driven UI development with React, strict TypeScript type systems, Tailwind CSS responsive design, state management, and modern build tooling with Vite.',
      skills: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'UI/UX'],
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80',
      verifyUrl: 'https://github.com/QaraEzio',
    },
    {
      id: 'flutter-mobile-cert',
      code: 'Cert 03',
      title: 'Flutter Cross-Platform Mobile',
      issuer: 'Mobile App Development Cohort',
      date: '2025',
      credentialId: 'MOB-FL-2025-08',
      description:
        'Designed and built cross-platform Android and iOS mobile applications using Dart and Flutter, incorporating Provider/Riverpod state management, REST API integration, and Firebase services.',
      skills: ['Flutter', 'Dart', 'Riverpod', 'Firebase', 'Mobile UI'],
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80',
      verifyUrl: 'https://github.com/QaraEzio',
    },
    {
      id: 'python-django-cert',
      code: 'Cert 04',
      title: 'Python & Django Full Stack',
      issuer: 'Software Engineering Specialization',
      date: '2024',
      credentialId: 'PY-DJ-2024-11',
      description:
        'Developed full-stack web applications using Python and Django MVC/MVT architecture, ORM database modeling, user authentication, and data-driven backend workflows.',
      skills: ['Python', 'Django', 'SQLite', 'Authentication', 'Backend'],
      image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80',
      verifyUrl: 'https://github.com/QaraEzio',
    },
  ];

  const folderSheets: FolderSheet[] = certificates.map((cert) => ({
    image: cert.image,
    alt: `${cert.title} certificate preview`,
    code: cert.code,
    title: cert.title,
    detail: `${cert.issuer} · ${cert.date}`,
  }));

  const handleSheetClick = (_sheet: FolderSheet, index: number) => {
    const cert = certificates[index];
    if (cert) {
      setSelectedCert(cert);
    }
  };

  return (
    <section id="certificates" className="py-24 relative overflow-hidden bg-white dark:bg-slate-900 z-10">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-14" id="certificates-header">
          <h2 className="font-display font-medium text-4xl sm:text-5xl text-slate-800 dark:text-slate-100 tracking-tight mb-4">
            Certificates & <span className="text-blue-400 font-bold">Credentials</span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400 font-sans font-light text-base sm:text-lg leading-relaxed">
            Open the interactive folder below to browse my verified technical certificates, then click any certificate to inspect its full details.
          </p>
        </div>

        {/* Frosted Folder Lookbook (No background box — folder only) */}
        <div id="certificates-folder-stage">
          <FrostedFolderLookbook
            title="Certificates"
            subtitle="Verified Engineering Credentials"
            line="UCSY · 2024 — 2026"
            footer="Click folder to inspect"
            wordmark="WYH"
            sheets={folderSheets}
            openLabel="Open certificates folder"
            closeLabel="Close folder"
            tint="#74b3e2"
            paper="#f4faff"
            background="transparent"
            height="clamp(460px, 68vh, 580px)"
            onSheetClick={handleSheetClick}
            hintColor={isDark ? "rgba(226, 232, 240, 0.75)" : undefined}
          />
        </div>

        <p className="text-center text-xs text-slate-400 dark:text-slate-500 font-mono mt-2 px-4 tracking-wide">
          Tip: Click the folder to spread the certificates, then click any card for details.
        </p>

        {/* Certificate Detail Modal rendered via Portal above fixed navbar */}
        {typeof document !== 'undefined' &&
          createPortal(
            <AnimatePresence>
              {selectedCert && (
                <div
                  className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
                  id="certificate-detail-modal"
                >
                  {/* Backdrop */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setSelectedCert(null)}
                    className="fixed inset-0 bg-slate-950/65 backdrop-blur-sm"
                  />

                  {/* Modal Card: Image-only with Hover Description Overlay */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 16 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 16 }}
                    transition={{ type: 'spring', damping: 25, stiffness: 350 }}
                    onClick={() => setShowMobileInfo((prev) => !prev)}
                    className="group relative rounded-2xl sm:rounded-3xl overflow-hidden w-full max-w-3xl shadow-2xl z-10 bg-slate-950 cursor-pointer"
                  >
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedCert(null);
                      }}
                      className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 bg-slate-950/60 hover:bg-slate-950/85 text-white p-2 rounded-full backdrop-blur-sm border border-white/20 transition-all duration-200 cursor-pointer"
                      aria-label="Close certificate details"
                      id="cert-modal-close-btn"
                    >
                      <X className="w-4 h-4 sm:w-5 sm:h-5" />
                    </button>

                    {/* Certificate Image */}
                    <img
                      src={selectedCert.image}
                      alt={selectedCert.title}
                      referrerPolicy="no-referrer"
                      className="w-full max-h-[82dvh] object-contain sm:object-cover block"
                    />

                    {/* Hover (and mobile tap) Description Overlay */}
                    <div
                      className={`absolute inset-0 z-10 bg-slate-950/80 backdrop-blur-[2px] flex flex-col justify-end p-5 sm:p-8 text-white transition-opacity duration-300 overflow-y-auto ${
                        showMobileInfo
                          ? 'opacity-100'
                          : 'opacity-0 group-hover:opacity-100'
                      }`}
                    >
                      <div className="space-y-2 max-w-2xl">
                        <h3 className="font-display font-semibold text-xl sm:text-3xl tracking-tight leading-snug">
                          {selectedCert.title}
                        </h3>

                        <p className="text-xs sm:text-sm text-slate-200 font-light leading-relaxed">
                          {selectedCert.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </div>
              )}
            </AnimatePresence>,
            document.body,
          )}
      </div>
    </section>
  );
}
