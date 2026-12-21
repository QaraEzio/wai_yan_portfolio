import {
  Atom,
  FileCode2,
  Smartphone,
  Wind,
  Server,
  Terminal,
} from 'lucide-react';
import FlashCryptoHero, {
  type MetricItem,
  type NetworkNodeItem,
} from './ui/flash-crypto-hero';
import profileImagePath from '../assets/images/profile.jpg';

interface HeroProps {
  onContactClick: () => void;
  onProjectsClick: () => void;
}

/* Skill nodes wired around the profile hub (order matches the circuit
   traces: top-left, mid-left, bottom-left, top-right, mid-right, bottom-right). */
const skillNodes: NetworkNodeItem[] = [
  {
    id: 'react',
    name: 'React',
    symbol: 'UI',
    badge: 'Frontend',
    type: 'UI Library',
    latency: '88%',
    tps: 'Advanced',
    proficiency: '88%',
    level: 'Advanced',
    color: '#38bdf8',
    accentBg: 'rgba(56, 189, 248, 0.12)',
    icon: ({ className }) => <Atom className={className} />,
    position: { left: 18, top: 25 },
    description: 'Building responsive, component-driven web interfaces with hooks and modern React patterns.',
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    symbol: 'TS',
    badge: 'Frontend',
    type: 'Language',
    latency: '90%',
    tps: 'Expert',
    proficiency: '90%',
    level: 'Expert',
    color: '#60a5fa',
    accentBg: 'rgba(96, 165, 250, 0.12)',
    icon: ({ className }) => <FileCode2 className={className} />,
    position: { left: 12, top: 52 },
    description: 'Type-safe JavaScript for scalable applications — strict types, fewer runtime surprises.',
  },
  {
    id: 'flutter',
    name: 'Flutter',
    symbol: 'FL',
    badge: 'Mobile',
    type: 'Mobile Framework',
    latency: '95%',
    tps: 'Expert',
    proficiency: '95%',
    level: 'Expert',
    color: '#818cf8',
    accentBg: 'rgba(129, 140, 248, 0.12)',
    icon: ({ className }) => <Smartphone className={className} />,
    position: { left: 20, top: 79 },
    description: 'Cross-platform Android & iOS apps from a single codebase with Dart, in a polished native feel.',
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    symbol: 'TW',
    badge: 'Frontend',
    type: 'CSS Framework',
    latency: '92%',
    tps: 'Expert',
    proficiency: '92%',
    level: 'Expert',
    color: '#22d3ee',
    accentBg: 'rgba(34, 211, 238, 0.12)',
    icon: ({ className }) => <Wind className={className} />,
    position: { left: 82, top: 25 },
    description: 'Utility-first styling for fast, consistent, responsive UI — exactly what this site uses.',
  },
  {
    id: 'spring-boot',
    name: 'Java Spring Boot',
    symbol: 'SB',
    badge: 'Backend',
    type: 'Java Framework',
    latency: '90%',
    tps: 'Expert',
    proficiency: '90%',
    level: 'Expert',
    color: '#3b82f6',
    accentBg: 'rgba(59, 130, 246, 0.12)',
    icon: ({ className }) => <Server className={className} />,
    position: { left: 88, top: 52 },
    description: 'Enterprise REST APIs with Spring MVC, Spring Data JPA and dependency injection.',
  },
  {
    id: 'python-django',
    name: 'Python & Django',
    symbol: 'PY',
    badge: 'Backend',
    type: 'Backend Framework',
    latency: '88%',
    tps: 'Advanced',
    proficiency: '88%',
    level: 'Advanced',
    color: '#2563eb',
    accentBg: 'rgba(37, 99, 235, 0.12)',
    icon: ({ className }) => <Terminal className={className} />,
    position: { left: 80, top: 79 },
    description: 'Full-stack web apps with Django\u2019s ORM, authentication and data-driven workflows.',
  },
];

const heroMetrics: MetricItem[] = [
  { label: 'CGPA', value: '3.92 / 4.00', change: 'UCSY' },
  { label: 'Flutter', value: '95%', change: 'Expert' },
  { label: 'React', value: '88%', change: 'Advanced' },
  { label: 'Graduating', value: '2027', change: 'Software Eng.' },
];

export default function Hero({ onContactClick, onProjectsClick }: HeroProps) {
  const scrollToSkills = () => {
    const el = document.getElementById('skills');
    if (el) {
      const offset = 80;
      const elementPosition =
        el.getBoundingClientRect().top - document.body.getBoundingClientRect().top;
      window.scrollTo({ top: elementPosition - offset, behavior: 'smooth' });
    }
  };

  return (
    <FlashCryptoHero
      id="home"
      // Offset the fixed site header; the component's own floating header is
      // hidden because the portfolio already has a primary navbar.
      className="pt-24"
      showHeader={false}
      showReferralBadge={false}
      showTokenBanner={false}
      showMetricsTicker={true}
      hubVariant="profile"
      profileImage={profileImagePath}
      profileAlt="Wai Yan Htet"
      profileName="Wai Yan Htet"
      profileRole="Software Developer"
      brand={{ name: 'Wai Yan Htet', href: '#home' }}
      navItems={[
        { label: 'Home', href: '#home' },
        { label: 'About', href: '#about' },
        { label: 'Skills', href: '#skills' },
        { label: 'Projects', href: '#projects' },
        { label: 'Experience', href: '#experience' },
        { label: 'Certificates', href: '#certificates' },
        { label: 'Contact', href: '#contact' },
      ]}
      auditBadge={{ label: 'Education', auditor: 'UCSY', href: '#about' }}
      headline="Wai Yan"
      highlightedText={<span className="text-blue-400">Htet</span>}
      subtitle="Software Developer — B.C.Sc (Software Engineering) at UCSY. Crafting pristine digital experiences using modern technologies, with a passion for software architecture, clean code, and building highly scalable, user-centric web and mobile applications."
      primaryCta={{ label: 'Get In Touch', onClick: onContactClick }}
      secondaryCta={{ label: 'View My Work', onClick: onProjectsClick }}
      networkNodes={skillNodes}
      metrics={heroMetrics}
      onNodeSelect={scrollToSkills}
    />
  );
}
