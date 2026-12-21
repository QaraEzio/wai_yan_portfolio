import React, {
  useEffect,
  useRef,
  useState,
  useCallback,
  useId,
  type ReactNode,
  type ReactElement,
} from "react";
import {
  Zap,
  Globe,
  ChevronDown,
  Menu,
  X,
  ExternalLink,
  Copy,
  Check,
  Wifi,
  Layers,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/*                                Types & Props                               */
/* -------------------------------------------------------------------------- */

export interface NavItem {
  label: string;
  href?: string;
  onClick?: () => void;
  isExternal?: boolean;
  isActive?: boolean;
}

export interface LanguageOption {
  code: string;
  label: string;
  flag?: string;
}

export interface HeaderCta {
  label: string;
  href?: string;
  onClick?: () => void;
  showLivePulse?: boolean;
}

export interface BrandConfig {
  name: string;
  tagline?: string;
  href?: string;
  logo?: ReactNode;
  referralUrl?: string;
}

export interface AuditBadgeConfig {
  /** Small prefix text before the auditor name, e.g. "Audited by" / "Education". */
  label?: string;
  auditor: string;
  score?: string;
  verifiedText?: string;
  href?: string;
  onClick?: () => void;
  showDot?: boolean;
}

export interface HeroActionCta {
  label: string;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "outline";
  icon?: ReactNode;
}

export interface FlashCardConfig {
  cardHolder?: string;
  cardNumber?: string;
  expiryDate?: string;
  tierName?: string;
  networkLabel?: string;
  interactiveTilt?: boolean;
}

export interface NetworkNodeItem {
  id: string;
  name: string;
  symbol: string;
  badge: string;
  type: string;
  latency: string;
  tps?: string;
  gasPrice?: string;
  /** Portfolio-style stats shown in the tooltip (preferred over latency/tps). */
  proficiency?: string;
  level?: string;
  color: string;
  accentBg: string;
  icon: (props: { className?: string }) => ReactElement;
  position: {
    top: number;
    left: number;
  };
  description: string;
}

export interface CircuitConfig {
  pulseDuration?: number;
  baseColor?: string;
  activeColor?: string;
  showPulses?: boolean;
}

export interface StarfieldConfig {
  starCount?: number;
  interactive?: boolean;
  enableTwinkle?: boolean;
}

export interface MetricItem {
  label: string;
  value: string;
  change?: string;
}

export interface TokenAddressConfig {
  symbol: string;
  address: string;
  explorerUrl?: string;
}

export type FlashHubVariant = "squircle" | "card" | "profile";

export interface FlashCryptoHeroProps {
  className?: string;
  /** Anchor id applied to the outer <section> (defaults to "home"). */
  id?: string;
  brand?: BrandConfig;
  navItems?: NavItem[];
  languages?: LanguageOption[];
  currentLanguage?: string;
  onLanguageChange?: (lang: LanguageOption) => void;
  headerCta?: HeaderCta;
  /** Render the component's own floating header. Set false when the app already has a header. */
  showHeader?: boolean;
  auditBadge?: AuditBadgeConfig;
  headline?: ReactNode;
  highlightedText?: ReactNode;
  subtitle?: ReactNode;
  primaryCta?: HeroActionCta;
  secondaryCta?: HeroActionCta;
  hubVariant?: FlashHubVariant;
  /** Profile photo shown in the middle when hubVariant === "profile". */
  profileImage?: string;
  profileAlt?: string;
  profileName?: string;
  profileRole?: string;
  flashCard?: FlashCardConfig;
  networkNodes?: NetworkNodeItem[];
  circuitConfig?: CircuitConfig;
  starfield?: StarfieldConfig;
  metrics?: MetricItem[];
  tokenAddress?: TokenAddressConfig;
  referralUrl?: string;
  onNodeSelect?: (node: NetworkNodeItem) => void;
  showMetricsTicker?: boolean;
  showTokenBanner?: boolean;
  showReferralBadge?: boolean;
}

/* -------------------------------------------------------------------------- */
/*                               Default Icons                                */
/* -------------------------------------------------------------------------- */

export function CertikShieldIcon({ className = "w-4 h-4" }: { className?: string }): ReactElement {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={2}>
      <path
        d="M12 2L4 5.5v6.5c0 5 3.5 9.5 8 11 4.5-1.5 8-6 8-11V5.5L12 2z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function SolanaIcon({ className = "w-4 h-4" }: { className?: string }): ReactElement {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none">
      <defs>
        <linearGradient id="solGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00FFA3" />
          <stop offset="100%" stopColor="#DC1FFF" />
        </linearGradient>
      </defs>
      <path
        d="M5.5 6.5h13l-3 4h-13l3-4zm0 9h13l-3 4h-13l3-4zm-3-4.5h13l3-4h-13l-3 4z"
        fill="url(#solGrad)"
      />
    </svg>
  );
}

export function BaseIcon({ className = "w-4 h-4" }: { className?: string }): ReactElement {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none">
      <defs>
        <radialGradient id="baseSphere" cx="35%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#93C5FD" />
          <stop offset="45%" stopColor="#2563EB" />
          <stop offset="90%" stopColor="#1E3A8A" />
          <stop offset="100%" stopColor="#0F172A" />
        </radialGradient>
      </defs>
      <circle cx="12" cy="12" r="10" fill="url(#baseSphere)" />
      <circle cx="9" cy="9" r="3.5" fill="#FFFFFF" fillOpacity="0.4" />
    </svg>
  );
}

export function UsdtIcon({ className = "w-4 h-4" }: { className?: string }): ReactElement {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none">
      <circle cx="12" cy="12" r="10" fill="#26A17B" />
      <path
        d="M13.2 8.5V6.8h-2.4v1.7c-3.1.2-5.4.9-5.4 1.8 0 .8 2.3 1.5 5.4 1.7v5.2h2.4v-5.2c3.1-.2 5.4-.9 5.4-1.7 0-.9-2.3-1.6-5.4-1.8zm0 2.4c-2.3-.1-4-.5-4-.9s1.7-.8 4-.9v1.8z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function EthereumIcon({ className = "w-4 h-4" }: { className?: string }): ReactElement {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none">
      <path d="M11.944 2L5 13.528l6.944 4.103 6.944-4.103L11.944 2z" fill="#8A92B2" />
      <path d="M11.944 2v15.631l6.944-4.103L11.944 2z" fill="#62688F" />
      <path d="M11.944 18.789L5 14.673l6.944 9.327 6.944-9.327-6.944 4.116z" fill="#8A92B2" />
      <path d="M11.944 18.789v9.211l6.944-9.327-6.944.116z" fill="#62688F" />
    </svg>
  );
}

export function BnbIcon({ className = "w-4 h-4" }: { className?: string }): ReactElement {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none">
      <circle cx="12" cy="12" r="10" fill="#181A20" stroke="#F0B90B" strokeWidth="1.5" />
      <path
        d="M12 6.5l2.2 2.2-2.2 2.2-2.2-2.2L12 6.5zm-3.8 3.8l2.2 2.2-2.2 2.2-2.2-2.2 2.2-2.2zm7.6 0l2.2 2.2-2.2 2.2-2.2-2.2 2.2-2.2zm-3.8 3.8l2.2 2.2-2.2 2.2-2.2-2.2 2.2-2.2z"
        fill="#F0B90B"
      />
    </svg>
  );
}

export function ArbitrumIcon({ className = "w-4 h-4" }: { className?: string }): ReactElement {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none">
      <circle cx="12" cy="12" r="10" fill="#1B2B48" stroke="#28A0F0" strokeWidth="1.5" />
      <path
        d="M12 6l-5 8.5h2.5l2.5-4.2 2.5 4.2h2.5L12 6zm-1.8 6.5l-1.4 2.5h6.4l-1.4-2.5h-3.6z"
        fill="#28A0F0"
      />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/*                               Default Values                               */
/* -------------------------------------------------------------------------- */

export const DEFAULT_REFERRAL_URL = "#";

export const DEFAULT_BRAND: BrandConfig = {
  name: "Flash Technologies",
  href: DEFAULT_REFERRAL_URL,
  referralUrl: DEFAULT_REFERRAL_URL,
};

export const DEFAULT_NAV_ITEMS: NavItem[] = [
  { label: "Our Services", href: "#services" },
  { label: "Roadmap", href: "#roadmap" },
  { label: "Tokenomics", href: "#tokenomics" },
  { label: "Partners", href: "#partners" },
  { label: "FAQ", href: "#faq" },
];

export const DEFAULT_LANGUAGES: LanguageOption[] = [
  { code: "EN", label: "English" },
  { code: "FR", label: "Français" },
  { code: "ES", label: "Español" },
  { code: "DE", label: "Deutsch" },
  { code: "JA", label: "日本語" },
];

export const DEFAULT_HEADER_CTA: HeaderCta = {
  label: "Presale",
  href: "#presale",
};

export const DEFAULT_AUDIT_BADGE: AuditBadgeConfig = {
  auditor: "CERTIK",
  verifiedText: "Audited by CERTIK",
  href: DEFAULT_REFERRAL_URL,
};

export const DEFAULT_FLASH_CARD: FlashCardConfig = {
  cardHolder: "FLASH VIP MEMBER",
  cardNumber: "•••• •••• •••• 8842",
  expiryDate: "12/28",
  tierName: "PLATINUM",
  networkLabel: "FLASH PAY",
  interactiveTilt: true,
};

export const DEFAULT_NETWORK_NODES: NetworkNodeItem[] = [
  {
    id: "solana",
    name: "Solana",
    symbol: "SOL",
    badge: "L1 Network",
    type: "Proof of History",
    latency: "400ms",
    tps: "65,000",
    gasPrice: "< $0.001",
    color: "#00FFA3",
    accentBg: "rgba(0, 255, 163, 0.12)",
    icon: SolanaIcon,
    position: { left: 18, top: 25 },
    description: "High speed, low fee settlement for decentralized applications.",
  },
  {
    id: "base",
    name: "Base",
    symbol: "BASE",
    badge: "L2 OP Stack",
    type: "Optimistic Rollup",
    latency: "150ms",
    tps: "4,000",
    gasPrice: "< $0.005",
    color: "#0052FF",
    accentBg: "rgba(0, 82, 255, 0.12)",
    icon: BaseIcon,
    position: { left: 12, top: 52 },
    description: "Secure, low cost Ethereum Layer 2 ecosystem.",
  },
  {
    id: "usdt",
    name: "Tether USD",
    symbol: "USDT",
    badge: "Stablecoin",
    type: "Asset-Backed",
    latency: "Instant",
    tps: "Omni-Chain",
    gasPrice: "Zero Fee Swap",
    color: "#26A17B",
    accentBg: "rgba(38, 161, 123, 0.12)",
    icon: UsdtIcon,
    position: { left: 20, top: 79 },
    description: "Primary liquid settlement pair with automatic balance rebalancing.",
  },
  {
    id: "ethereum",
    name: "Ethereum",
    symbol: "ETH",
    badge: "L1 Security",
    type: "Proof of Stake",
    latency: "12s",
    tps: "30",
    gasPrice: "$1.40",
    color: "#8A92B2",
    accentBg: "rgba(138, 146, 178, 0.12)",
    icon: EthereumIcon,
    position: { left: 82, top: 25 },
    description: "Decentralized foundation and global liquidity reserve for smart contracts.",
  },
  {
    id: "bnb",
    name: "BNB Chain",
    symbol: "BNB",
    badge: "EVM Smart",
    type: "PoSA Consensus",
    latency: "1.2s",
    tps: "2,200",
    gasPrice: "$0.02",
    color: "#F0B90B",
    accentBg: "rgba(240, 185, 11, 0.12)",
    icon: BnbIcon,
    position: { left: 88, top: 52 },
    description: "High throughput EVM network connected to exchange liquidity pools.",
  },
  {
    id: "arbitrum",
    name: "Arbitrum One",
    symbol: "ARB",
    badge: "Nitro L2",
    type: "Nitro Rollup",
    latency: "250ms",
    tps: "40,000",
    gasPrice: "$0.01",
    color: "#28A0F0",
    accentBg: "rgba(40, 160, 240, 0.12)",
    icon: ArbitrumIcon,
    position: { left: 80, top: 79 },
    description: "Ethereum layer 2 scaling solution with deep liquidity pools.",
  },
];

export const DEFAULT_METRICS: MetricItem[] = [
  { label: "Total Volume Processed", value: "$840M+", change: "+24.5%" },
  { label: "Cross-Chain Speed", value: "< 1.2s", change: "Instant" },
  { label: "Security Audit Score", value: "92 / 100", change: "CertiK Verified" },
  { label: "Active Card Holders", value: "48,200+", change: "Global" },
];

export const DEFAULT_TOKEN_ADDRESS: TokenAddressConfig = {
  symbol: "FLASH",
  address: "0x892a714B92d9F96E67b14041b3F5a9fF3b984A02",
  explorerUrl: "https://etherscan.io",
};

/* -------------------------------------------------------------------------- */
/*                        Component: Starfield Canvas                         */
/* -------------------------------------------------------------------------- */

interface Star {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  baseAlpha: number;
  speed: number;
  layer: number;
}

function StarfieldCanvas({
  starCount = 100,
  interactive = true,
}: {
  starCount?: number;
  interactive?: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || window.innerHeight);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };

    window.addEventListener("resize", handleResize);

    const stars: Star[] = Array.from({ length: starCount }, () => {
      const baseAlpha = 0.2 + Math.random() * 0.7;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        radius: 0.5 + Math.random() * 1.5,
        alpha: baseAlpha,
        baseAlpha,
        speed: 0.005 + Math.random() * 0.02,
        layer: 1 + Math.floor(Math.random() * 3),
      };
    });

    let time = 0;

    const render = () => {
      time += 0.02;
      ctx.clearRect(0, 0, width, height);

      // Theme-aware star colour: soft blue particles on light backgrounds,
      // bright white stars on dark ones. Checked per frame so toggling the
      // site theme updates the canvas without a remount.
      const isDark = document.documentElement.classList.contains("dark");

      const targetOffsetX = interactive ? mouseRef.current.x * 20 : 0;
      const targetOffsetY = interactive ? mouseRef.current.y * 20 : 0;

      for (let i = 0; i < stars.length; i++) {
        const star = stars[i];
        star.alpha =
          star.baseAlpha + Math.sin(time * star.speed * 100 + i) * (star.baseAlpha * 0.4);

        const offsetX = targetOffsetX / star.layer;
        const offsetY = targetOffsetY / star.layer;
        const a = Math.max(0.08, Math.min(1, star.alpha));

        ctx.beginPath();
        ctx.arc(star.x + offsetX, star.y + offsetY, star.radius, 0, Math.PI * 2);

        ctx.fillStyle = isDark
          ? `rgba(255, 255, 255, ${a})`
          : `rgba(59, 130, 246, ${a * 0.45})`;
        if (star.radius > 1.2) {
          ctx.shadowBlur = 4;
          ctx.shadowColor = isDark
            ? "rgba(255, 255, 255, 0.4)"
            : "rgba(116, 179, 226, 0.5)";
        } else {
          ctx.shadowBlur = 0;
        }

        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    const handleMouseMove = (e: MouseEvent) => {
      if (!interactive) return;
      const halfW = width / 2;
      const halfH = height / 2;
      mouseRef.current = {
        x: (e.clientX - halfW) / halfW,
        y: (e.clientY - halfH) / halfH,
      };
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [starCount, interactive]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full opacity-60 transition-opacity duration-300"
      aria-hidden="true"
    />
  );
}

/* -------------------------------------------------------------------------- */
/*                     Component: Central Squircle Icon Hub                   */
/* -------------------------------------------------------------------------- */

function SquircleHub({
  isHoveredByNode,
}: {
  isHoveredByNode?: boolean;
}) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    setTilt({
      x: ((y - centerY) / centerY) * -10,
      y: ((x - centerX) / centerX) * 12,
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setTilt({ x: 0, y: 0 });
  }, []);

  return (
    <div
      className="relative flex items-center justify-center p-2 z-20"
      style={{ perspective: "800px" }}
    >
      {/* Outer ambient blue glow */}
      <div
        className={cn(
          "absolute -inset-10 rounded-full bg-blue-500/30 blur-3xl transition-[transform,opacity] duration-300 pointer-events-none",
          isHoveredByNode ? "scale-125 opacity-95 blur-[50px]" : "scale-100 opacity-70"
        )}
      />

      {/* Main Squircle Container */}
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transformStyle: "preserve-3d",
        }}
        className={cn(
          "relative flex items-center justify-center w-28 h-28 sm:w-32 sm:h-32 rounded-[28px] cursor-pointer select-none",
          "bg-gradient-to-b from-[#8fc3ec] via-[#74b3e2] to-[#3b82f6]",
          "shadow-[0_16px_50px_rgba(59,130,246,0.45)] border border-blue-200/60",
          "transition-[box-shadow,transform] duration-200 active:scale-95"
        )}
      >
        {/* Subtle top edge highlight */}
        <div className="absolute inset-x-4 top-1.5 h-[2px] rounded-full bg-white/50 blur-[0.5px]" />

        {/* Center Iconic Solid Dark Lightning Bolt */}
        <div className="relative flex items-center justify-center">
          <Zap
            className="w-14 h-14 sm:w-16 sm:h-16 fill-slate-950 text-slate-950 drop-shadow-[0_4px_8px_rgba(0,0,0,0.35)]"
            strokeWidth={1.5}
          />
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                       Component: Profile Photo Hub                         */
/* -------------------------------------------------------------------------- */

function ProfileHub({
  image,
  alt = "Profile photo",
  name,
  role,
  isHoveredByNode,
}: {
  image?: string;
  alt?: string;
  name?: string;
  role?: string;
  isHoveredByNode?: boolean;
}) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    setTilt({
      x: ((y - centerY) / centerY) * -8,
      y: ((x - centerX) / centerX) * 10,
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setTilt({ x: 0, y: 0 });
  }, []);

  const initials = name
    ? name
        .split(" ")
        .map((part) => part[0])
        .slice(0, 2)
        .join("")
        .toUpperCase()
    : "WY";

  return (
    <div
      className="relative flex items-center justify-center p-2 z-20"
      style={{ perspective: "800px" }}
    >
      {/* Outer ambient brand-blue glow */}
      <div
        className={cn(
          "absolute -inset-10 rounded-full bg-blue-500/25 blur-3xl transition-[transform,opacity] duration-300 pointer-events-none",
          isHoveredByNode ? "scale-125 opacity-95 blur-[50px]" : "scale-100 opacity-70"
        )}
      />

      {/* Tilting circular profile frame */}
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transformStyle: "preserve-3d",
        }}
        className={cn(
          "relative w-32 h-32 sm:w-40 sm:h-40 md:w-44 md:h-44 rounded-full cursor-pointer select-none overflow-hidden",
          "bg-slate-100 dark:bg-slate-800",
          "border-2 border-blue-300/80 dark:border-blue-500/60 ring-4 ring-white dark:ring-slate-800",
          "shadow-[0_16px_50px_rgba(59,130,246,0.35)]",
          "transition-[box-shadow,transform] duration-200 active:scale-95"
        )}
      >
        {image ? (
          <img
            src={image}
            alt={alt}
            className="h-full w-full object-cover object-[center_20%]"
            draggable={false}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-b from-[#8fc3ec] via-[#74b3e2] to-[#3b82f6]">
            <span className="font-display text-4xl font-bold tracking-tight text-white drop-shadow-[0_4px_8px_rgba(0,0,0,0.3)]">
              {initials}
            </span>
          </div>
        )}

        {/* Subtle top edge highlight */}
        <div className="pointer-events-none absolute inset-x-8 top-2 h-[2px] rounded-full bg-white/50 blur-[0.5px]" />
      </div>

      {/* Name / role chip hanging below the avatar (does not shift the hub centre) */}
      {(name || role) && (
        <div className="absolute left-1/2 top-full mt-3 -translate-x-1/2 whitespace-nowrap rounded-full border border-slate-200 bg-white/85 px-4 py-1.5 text-center shadow-lg backdrop-blur-md dark:border-white/10 dark:bg-neutral-950/80">
          {name && (
            <p className="text-sm font-semibold leading-tight tracking-tight text-slate-800 dark:text-white">
              {name}
            </p>
          )}
          {role && (
            <p className="text-[11px] font-medium leading-tight text-blue-500 dark:text-blue-300">
              {role}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                       Component: Interactive Flash Card                    */
/* -------------------------------------------------------------------------- */

function FlashCard({
  config = DEFAULT_FLASH_CARD,
  isHoveredByNode,
}: {
  config?: FlashCardConfig;
  isHoveredByNode?: boolean;
}) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0, glareX: 50, glareY: 50 });

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!config.interactiveTilt || !cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      setTilt({
        x: ((y - centerY) / centerY) * -10,
        y: ((x - centerX) / centerX) * 12,
        glareX: (x / rect.width) * 100,
        glareY: (y / rect.height) * 100,
      });
    },
    [config.interactiveTilt]
  );

  const handleMouseLeave = useCallback(() => {
    setTilt({ x: 0, y: 0, glareX: 50, glareY: 50 });
  }, []);

  return (
    <div
      className="relative flex items-center justify-center p-2 z-20"
      style={{ perspective: "1000px" }}
    >
      <div
        className={cn(
          "absolute -inset-4 rounded-full bg-blue-500/25 blur-3xl transition-[opacity,transform] duration-300 pointer-events-none",
          isHoveredByNode ? "scale-125 opacity-90 blur-[40px]" : "scale-100 opacity-60"
        )}
      />

      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transformStyle: "preserve-3d",
        }}
        className={cn(
          "relative w-72 sm:w-84 md:w-96 aspect-[1.586/1] rounded-2xl p-[2px] select-none shadow-[0_20px_50px_rgba(59,130,246,0.30)]",
          "bg-gradient-to-tr from-blue-300 via-[#74b3e2] to-blue-500"
        )}
      >
        <div className="relative h-full w-full rounded-[14px] overflow-hidden bg-gradient-to-br from-[#8fc3ec] via-[#74b3e2] to-[#3b82f6] p-5 sm:p-6 flex flex-col justify-between text-slate-950 shadow-inner">
          <div
            className="pointer-events-none absolute inset-0 mix-blend-soft-light transition-opacity duration-200"
            style={{
              background: `radial-gradient(circle 180px at ${tilt.glareX}% ${tilt.glareY}%, rgba(255,255,255,0.7), transparent 80%)`,
            }}
          />

          <div className="flex items-center justify-between z-10">
            <div className="flex items-center gap-3">
              <div className="relative w-10 sm:w-11 h-7 sm:h-8 rounded-md bg-gradient-to-br from-blue-100 via-white to-blue-300 border border-blue-600/40 p-1 flex items-center justify-center">
                <div className="w-full h-full border border-blue-600/30 rounded-sm grid grid-cols-2 gap-0.5">
                  <div className="border-r border-b border-blue-600/30" />
                  <div className="border-b border-blue-600/30" />
                  <div className="border-r border-blue-600/30" />
                  <div />
                </div>
              </div>
              <Wifi className="w-4 h-4 text-slate-900 rotate-90 opacity-80" />
            </div>

            <div className="text-right">
              <span className="block text-[10px] font-mono font-bold tracking-widest text-slate-800">
                {config.tierName || "PLATINUM"}
              </span>
              <span className="block text-xs font-black tracking-wider text-slate-950">
                {config.networkLabel || "FLASH PAY"}
              </span>
            </div>
          </div>

          <div className="flex items-center justify-center my-auto z-10">
            <Zap className="w-14 h-14 sm:w-16 sm:h-16 fill-slate-950 text-slate-950 drop-shadow-[0_4px_10px_rgba(0,0,0,0.35)]" />
          </div>

          <div className="z-10 pt-2 border-t border-slate-950/15">
            <div className="flex items-center justify-between text-slate-900 mb-1">
              <span className="font-mono text-xs sm:text-sm font-extrabold tracking-widest">
                {config.cardNumber || "•••• •••• •••• 8842"}
              </span>
              <span className="font-mono text-[10px] font-bold text-slate-800">
                EXP {config.expiryDate || "12/28"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                     Component: SVG Circuit Board Traces                    */
/* -------------------------------------------------------------------------- */

// Trace templates aligned to the centre hub at (500, 260) in a 1000x520 viewBox.
// Order matches the node layout: [top-left, mid-left, bottom-left, top-right, mid-right, bottom-right].
const TRACE_PATHS = [
  "M 180 130 L 300 130 L 370 200 L 415 200 L 445 230",
  "M 120 260 L 260 260 L 290 290 L 370 290 L 400 260 L 445 260",
  "M 200 390 L 310 390 L 370 330 L 415 330 L 445 290",
  "M 820 130 L 700 130 L 630 200 L 585 200 L 555 230",
  "M 880 260 L 740 260 L 710 290 L 630 290 L 600 260 L 555 260",
  "M 800 390 L 690 390 L 630 330 L 585 330 L 555 290",
];

const TRACE_PULSE_META = [
  { pulseSpeed: "2.8s", pulseBegin: "0s" },
  { pulseSpeed: "3.2s", pulseBegin: "0.5s" },
  { pulseSpeed: "3.0s", pulseBegin: "1.0s" },
  { pulseSpeed: "2.7s", pulseBegin: "0.2s" },
  { pulseSpeed: "3.4s", pulseBegin: "0.8s" },
  { pulseSpeed: "3.1s", pulseBegin: "1.4s" },
];

// Decorative solder pads positioned along track chamfers
const SOLDER_VIAS = [
  { x: 300, y: 130 },
  { x: 370, y: 200 },
  { x: 415, y: 200 },
  { x: 260, y: 260 },
  { x: 290, y: 290 },
  { x: 370, y: 290 },
  { x: 400, y: 260 },
  { x: 310, y: 390 },
  { x: 370, y: 330 },
  { x: 415, y: 330 },
  { x: 700, y: 130 },
  { x: 630, y: 200 },
  { x: 585, y: 200 },
  { x: 740, y: 260 },
  { x: 710, y: 290 },
  { x: 630, y: 290 },
  { x: 600, y: 260 },
  { x: 690, y: 390 },
  { x: 630, y: 330 },
  { x: 585, y: 330 },
];

const TERMINAL_Y = [227, 257, 287];

function CircuitBoardTraces({
  activeNodeId,
  circuitConfig,
  nodes,
}: {
  activeNodeId: string | null;
  circuitConfig?: CircuitConfig;
  nodes: NetworkNodeItem[];
}) {
  const glowId = useId();
  const pulseSpeedFactor = circuitConfig?.pulseDuration ? circuitConfig.pulseDuration / 3 : 1;

  // Exact geometric alignment with the center hub at (500, 260) in a 1000x520 viewBox
  // Hub boundaries: Left edge x=445, Right edge x=555 (left ports at nodes 0-2, right ports at nodes 3-5).
  const traces = nodes.slice(0, 6).map((node, i) => ({
    id: node.id,
    path: TRACE_PATHS[i],
    color: node.color,
    pulseSpeed: TRACE_PULSE_META[i].pulseSpeed,
    pulseBegin: TRACE_PULSE_META[i].pulseBegin,
  }));

  const leftNodes = nodes.slice(0, 3);
  const rightNodes = nodes.slice(3, 6);

  return (
    <svg
      viewBox="0 0 1000 520"
      className="pointer-events-none absolute inset-0 h-full w-full select-none"
      aria-hidden="true"
    >
      <defs>
        <filter id={glowId} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Decorative Hardware Solder Vias */}
      <g fill="none">
        {SOLDER_VIAS.map((via, idx) => (
          <g key={idx}>
            <circle cx={via.x} cy={via.y} r="4.5" fill="var(--card)" stroke="var(--border)" strokeWidth="1.5" />
            <circle cx={via.x} cy={via.y} r="1.75" fill="#74b3e2" fillOpacity="0.85" />
          </g>
        ))}
      </g>

      {/* Primary PCB Traces */}
      {traces.map((trace) => {
        const isActive = activeNodeId === trace.id;
        return (
          <g key={trace.id}>
            {/* Etched PCB groove (theme-aware via the border token) */}
            <path
              d={trace.path}
              fill="none"
              stroke="var(--border)"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Conductive metallic track in the site brand blue */}
            <path
              d={trace.path}
              fill="none"
              stroke={isActive ? trace.color : "rgba(116, 179, 226, 0.5)"}
              strokeWidth={isActive ? "2" : "1.5"}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="transition-colors duration-200"
            />

            {/* Glowing traveling laser pulse stream */}
            {circuitConfig?.showPulses !== false && (
              <path
                d={trace.path}
                fill="none"
                stroke={isActive ? (circuitConfig?.activeColor || trace.color) : "#74b3e2"}
                strokeWidth={isActive ? "3" : "2"}
                strokeDasharray="45 280"
                strokeLinecap="round"
                filter={`url(#${glowId})`}
              >
                <animate
                  attributeName="stroke-dashoffset"
                  values="325; 0"
                  dur={`${parseFloat(isActive ? "1.6" : trace.pulseSpeed) * pulseSpeedFactor}s`}
                  begin={trace.pulseBegin}
                  repeatCount="indefinite"
                />
              </path>
            )}

            {/* Leading photon head particle */}
            <circle
              r={isActive ? "4" : "3"}
              fill={isActive ? trace.color : "#ffffff"}
              filter={`url(#${glowId})`}
            >
              <animateMotion
                path={trace.path}
                dur={`${parseFloat(isActive ? "1.6" : trace.pulseSpeed) * pulseSpeedFactor}s`}
                begin={trace.pulseBegin}
                repeatCount="indefinite"
              />
            </circle>
          </g>
        );
      })}

      {/* Hardware Terminal Pins on Left and Right of Hub (x=445 and x=555),
          lit in the colour of their connected node when active. */}
      <g>
        {leftNodes.map((node, i) => (
          <rect
            key={`left-${node.id}`}
            x="440"
            y={TERMINAL_Y[i]}
            width="5"
            height="6"
            rx="1"
            fill={activeNodeId === node.id ? node.color : "#74b3e2"}
            filter={`url(#${glowId})`}
            className="transition-colors duration-200"
          />
        ))}
        {rightNodes.map((node, i) => (
          <rect
            key={`right-${node.id}`}
            x="555"
            y={TERMINAL_Y[i]}
            width="5"
            height="6"
            rx="1"
            fill={activeNodeId === node.id ? node.color : "#74b3e2"}
            filter={`url(#${glowId})`}
            className="transition-colors duration-200"
          />
        ))}
      </g>
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/*                       Component: Floating Network Node                     */
/* -------------------------------------------------------------------------- */

function NetworkNodePill({
  node,
  isActive,
  onHover,
  onClick,
}: {
  // React 19 types: `key` must be declared when passed to a function component.
  key?: string;
  node: NetworkNodeItem;
  isActive: boolean;
  onHover: (active: boolean) => void;
  onClick?: () => void;
}) {
  const Icon = node.icon;
  const primaryStatLabel = node.proficiency ? "PROFICIENCY" : "LATENCY";
  const primaryStatValue = node.proficiency ?? node.latency;
  const secondaryStatLabel = node.level ? "LEVEL" : "TPS";
  const secondaryStatValue = node.level ?? node.tps ?? "High";

  return (
    <div
      onMouseEnter={() => onHover(true)}
      onMouseLeave={() => onHover(false)}
      onClick={onClick}
      style={{
        left: `${node.position.left}%`,
        top: `${node.position.top}%`,
      }}
      className={cn(
        "absolute -translate-x-1/2 -translate-y-1/2 z-20 hidden md:flex items-center justify-center w-12 h-12 rounded-full transition-[background-color,border-color,box-shadow,transform] duration-200 cursor-pointer select-none",
        "backdrop-blur-md border shadow-lg group",
        isActive
          ? "border-blue-400 bg-white dark:bg-neutral-900/90 shadow-[0_0_24px_rgba(59,130,246,0.4)] ring-2 ring-blue-400/40 active:scale-95"
          : "border-slate-200 bg-white/80 hover:border-blue-300 hover:bg-white active:scale-95 dark:border-white/10 dark:bg-neutral-900/70 dark:hover:border-white/30 dark:hover:bg-neutral-800/80"
      )}
    >
      {/* Node Icon */}
      <Icon className="h-6 w-6" />

      {/* Hover Tooltip Card */}
      <div
        className={cn(
          "pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-52 rounded-xl border border-slate-200 bg-white/95 p-3 text-xs shadow-2xl backdrop-blur-xl transition-[opacity,transform] duration-200 z-30 dark:border-white/10 dark:bg-neutral-950/95",
          isActive ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2 pointer-events-none"
        )}
      >
        <div className="flex items-center justify-between border-b border-slate-100 pb-1.5 mb-2 dark:border-white/10">
          <div className="flex items-center gap-1.5">
            <Icon className="h-4 w-4" />
            <span className="font-bold text-slate-900 dark:text-white">{node.name}</span>
          </div>
          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-600 border border-blue-500/20 dark:text-blue-400">
            {node.badge}
          </span>
        </div>

        <p className="text-[11px] text-slate-500 leading-relaxed mb-2 dark:text-zinc-400">
          {node.description}
        </p>

        <div className="grid grid-cols-2 gap-1.5 text-[10px] font-mono bg-slate-50 p-2 rounded-lg border border-slate-200 dark:bg-neutral-900/80 dark:border-white/5">
          <div>
            <span className="text-slate-400 block dark:text-zinc-500">{primaryStatLabel}</span>
            <span className="text-slate-800 font-semibold dark:text-zinc-200">{primaryStatValue}</span>
          </div>
          <div>
            <span className="text-slate-400 block dark:text-zinc-500">{secondaryStatLabel}</span>
            <span className="text-blue-500 font-semibold dark:text-blue-300">{secondaryStatValue}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                       Component: Mobile Network Carousel                     */
/* -------------------------------------------------------------------------- */

function MobileNetworkList({
  nodes,
  activeNodeId,
  onSelect,
}: {
  nodes: NetworkNodeItem[];
  activeNodeId: string | null;
  onSelect: (id: string) => void;
}) {
  return (
    <div className="flex md:hidden flex-wrap justify-center gap-2 px-4 py-3 max-w-lg mx-auto z-20">
      {nodes.map((node) => {
        const Icon = node.icon;
        const isActive = activeNodeId === node.id;
        return (
          <button
            key={node.id}
            type="button"
            onClick={() => onSelect(node.id)}
            className={cn(
              "flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-medium transition-colors duration-200",
              isActive
                ? "border-blue-400 bg-blue-400/15 text-blue-600 shadow-[0_0_12px_rgba(59,130,246,0.25)] dark:text-blue-300"
                : "border-slate-200 bg-white/80 text-slate-600 hover:border-blue-300 dark:border-white/10 dark:bg-neutral-900/60 dark:text-zinc-300 dark:hover:border-white/20"
            )}
          >
            <Icon className="h-3.5 w-3.5" />
            <span>{node.name}</span>
            {node.proficiency && (
              <span className="font-mono text-[10px] text-blue-500 dark:text-blue-300">
                {node.proficiency}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                       Component: Floating Header Nav                       */
/* -------------------------------------------------------------------------- */

function FloatingHeader({
  brand,
  navItems,
  languages,
  currentLanguage,
  onLanguageChange,
  headerCta,
  referralUrl = DEFAULT_REFERRAL_URL,
}: {
  brand: BrandConfig;
  navItems: NavItem[];
  languages: LanguageOption[];
  currentLanguage: string;
  onLanguageChange?: (lang: LanguageOption) => void;
  headerCta: HeaderCta;
  referralUrl?: string;
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const langRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="sticky top-3 z-40 w-full px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center justify-between rounded-full border border-slate-200 bg-white/70 px-4 sm:px-6 py-2.5 shadow-2xl backdrop-blur-xl transition-colors duration-200 dark:border-white/10 dark:bg-neutral-950/70">
          {/* Brand Logo & Name */}
          <div className="flex items-center gap-3">
            <a
              href={brand.href || referralUrl}
              className="flex items-center gap-2.5 group transition-colors duration-200"
            >
              {brand.logo || (
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#74b3e2] shadow-[0_0_12px_rgba(59,130,246,0.45)]">
                  <Zap className="h-4 w-4 fill-white text-white" />
                </span>
              )}
              <span className="text-sm font-semibold tracking-tight text-slate-800 dark:text-white">
                {brand.name}
              </span>
            </a>

            {/* High-Converting 21st.dev Badge */}
            <a
              href={referralUrl}
              target={referralUrl.startsWith("http") ? "_blank" : undefined}
              rel={referralUrl.startsWith("http") ? "noopener noreferrer" : undefined}
              className="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border border-blue-500/30 bg-blue-500/10 hover:bg-blue-500/20 text-[11px] font-medium text-blue-600 transition-colors dark:text-blue-300"
              title="Built for 21st.dev Component Registry"
            >
              <Sparkles className="h-3 w-3 text-blue-500 dark:text-blue-300" />
              <span>21st.dev Verified</span>
            </a>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navItems.map((item, idx) => (
              <a
                key={idx}
                href={item.href || "#"}
                onClick={item.onClick}
                className={cn(
                  "px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors duration-150",
                  item.isActive
                    ? "text-slate-900 font-semibold dark:text-white"
                    : "text-slate-500 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-white"
                )}
              >
                {item.label}
                {item.isExternal && <ExternalLink className="inline-block ml-1 h-3 w-3 opacity-60" />}
              </a>
            ))}
          </nav>

          {/* Right Action Group: Language Picker & CTA */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Language Selector */}
            <div ref={langRef} className="relative">
              <button
                type="button"
                onClick={() => setLangDropdownOpen((prev) => !prev)}
                className="flex items-center gap-1.5 rounded-full border border-slate-200 bg-white/60 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-white hover:text-slate-900 transition-colors duration-150 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-white"
                aria-expanded={langDropdownOpen}
                aria-label="Select Language"
              >
                <Globe className="h-3.5 w-3.5 text-slate-400 dark:text-zinc-400" />
                <span>{currentLanguage}</span>
                <ChevronDown className="h-3 w-3 text-slate-400 dark:text-zinc-400" />
              </button>

              {langDropdownOpen && (
                <div className="absolute right-0 mt-2 w-32 rounded-xl border border-slate-200 bg-white/95 p-1 shadow-2xl backdrop-blur-xl z-50 dark:border-white/10 dark:bg-neutral-950/95">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      type="button"
                      onClick={() => {
                        onLanguageChange?.(lang);
                        setLangDropdownOpen(false);
                      }}
                      className={cn(
                        "flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-xs text-left transition-colors duration-150",
                        lang.code === currentLanguage
                          ? "bg-blue-400/15 text-blue-600 font-semibold dark:text-blue-300"
                          : "text-slate-600 hover:bg-slate-50 dark:text-zinc-300 dark:hover:bg-white/5"
                      )}
                    >
                      <span>{lang.label}</span>
                      <span className="font-mono text-[10px] text-slate-400 dark:text-zinc-500">{lang.code}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Presale CTA Button */}
            <a
              href={headerCta.href || "#presale"}
              onClick={headerCta.onClick}
              className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white/60 hover:bg-white px-5 py-1.5 text-xs font-medium text-slate-700 transition-colors duration-200 dark:border-white/15 dark:bg-white/5 dark:hover:bg-white/10 dark:text-white"
            >
              <span>{headerCta.label}</span>
            </a>

            {/* Mobile Hamburger Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white/60 text-slate-600 hover:text-slate-900 transition-colors duration-150 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300 dark:hover:text-white"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-2 rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-2xl backdrop-blur-2xl dark:border-white/10 dark:bg-neutral-950/95">
            <nav className="flex flex-col gap-2">
              {navItems.map((item, idx) => (
                <a
                  key={idx}
                  href={item.href || "#"}
                  onClick={() => {
                    item.onClick?.();
                    setMobileMenuOpen(false);
                  }}
                  className={cn(
                    "flex items-center justify-between rounded-xl px-3 py-2 text-sm transition-colors duration-150",
                    item.isActive ? "text-blue-500 font-semibold dark:text-blue-400" : "text-slate-600 hover:bg-slate-50 dark:text-zinc-300 dark:hover:bg-white/5"
                  )}
                >
                  <span>{item.label}</span>
                </a>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}

/* -------------------------------------------------------------------------- */
/*                     Component: Token Contract Address Pill                 */
/* -------------------------------------------------------------------------- */

function TokenAddressPill({ token }: { token: TokenAddressConfig }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(token.address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const truncated = `${token.address.slice(0, 6)}...${token.address.slice(-4)}`;

  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/60 px-3.5 py-1.5 text-xs font-mono backdrop-blur-md dark:border-white/10 dark:bg-white/5">
      <span className="text-slate-400 dark:text-zinc-400">{token.symbol}:</span>
      <span className="text-slate-700 dark:text-zinc-200">{truncated}</span>
      <button
        type="button"
        onClick={handleCopy}
        className="text-slate-400 hover:text-slate-900 transition-colors dark:text-zinc-400 dark:hover:text-white"
        aria-label="Copy token address"
      >
        {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
      </button>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                               Main Component                               */
/* -------------------------------------------------------------------------- */

export default function FlashCryptoHero({
  className,
  id = "home",
  brand = DEFAULT_BRAND,
  navItems = DEFAULT_NAV_ITEMS,
  languages = DEFAULT_LANGUAGES,
  currentLanguage = "EN",
  onLanguageChange,
  headerCta = DEFAULT_HEADER_CTA,
  showHeader = true,
  auditBadge = DEFAULT_AUDIT_BADGE,
  headline = "Manage Your Money with",
  highlightedText = "Flash Technologies",
  subtitle = "Flash Transfer is the first platform to buy, sell, and transfer crypto with cash via merchants at low fees. Secure assets with Flash Wallet's smart contract and get top rates with Flash Dex.",
  primaryCta = {
    label: "Buy Flash",
    href: "#buy",
  },
  secondaryCta,
  hubVariant = "squircle",
  profileImage,
  profileAlt,
  profileName,
  profileRole,
  flashCard = DEFAULT_FLASH_CARD,
  networkNodes = DEFAULT_NETWORK_NODES,
  circuitConfig = {
    pulseDuration: 3,
    baseColor: "rgba(116, 179, 226, 0.45)",
    activeColor: "#3b82f6",
    showPulses: true,
  },
  starfield = {
    starCount: 120,
    interactive: true,
    enableTwinkle: true,
  },
  metrics = DEFAULT_METRICS,
  tokenAddress = DEFAULT_TOKEN_ADDRESS,
  referralUrl = DEFAULT_REFERRAL_URL,
  onNodeSelect,
  showMetricsTicker = false,
  showTokenBanner = false,
  showReferralBadge = true,
}: FlashCryptoHeroProps) {
  const [selectedLang, setSelectedLang] = useState(currentLanguage);
  const [activeNodeId, setActiveNodeId] = useState<string | null>(null);

  const handleLangSelect = (lang: LanguageOption) => {
    setSelectedLang(lang.code);
    onLanguageChange?.(lang);
  };

  const handleNodeHover = (nodeId: string, active: boolean) => {
    setActiveNodeId(active ? nodeId : null);
  };

  const handleNodeClick = (node: NetworkNodeItem) => {
    setActiveNodeId(node.id);
    onNodeSelect?.(node);
  };

  return (
    <section
      id={id}
      className={cn(
        "relative min-h-screen w-full overflow-hidden bg-background text-foreground flex flex-col justify-between selection:bg-blue-400 selection:text-white font-sans transition-colors duration-300",
        className
      )}
    >
      {/* Background Starfield Canvas */}
      <StarfieldCanvas
        starCount={starfield.starCount}
        interactive={starfield.interactive}
      />

      {/* Atmospheric ambient glows */}
      <div
        className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl h-80 sm:h-96 rounded-full bg-blue-400/15 dark:bg-blue-500/10 blur-[140px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10"
        aria-hidden="true"
      />

      {/* Floating Header (optional; hidden when the app provides its own header) */}
      {showHeader && (
        <FloatingHeader
          brand={brand}
          navItems={navItems}
          languages={languages}
          currentLanguage={selectedLang}
          onLanguageChange={handleLangSelect}
          headerCta={headerCta}
          referralUrl={referralUrl}
        />
      )}

      {/* Main Hero Content Area */}
      <div className="relative z-20 mx-auto max-w-5xl px-4 sm:px-6 pt-6 sm:pt-8 pb-4 flex-1 flex flex-col items-center justify-center text-center">
        {/* Credential / Audit Badge */}
        {auditBadge && (
          <div className="mb-4 sm:mb-5 flex justify-center">
            <a
              href={auditBadge.href || referralUrl}
              onClick={auditBadge.onClick}
              target={(auditBadge.href || referralUrl).startsWith("http") ? "_blank" : undefined}
              rel={(auditBadge.href || referralUrl).startsWith("http") ? "noreferrer" : undefined}
              className="group inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/60 px-4 py-1.5 text-xs font-medium text-slate-500 backdrop-blur-md transition-colors duration-200 hover:border-blue-300 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-zinc-300 dark:hover:border-white/20 dark:hover:bg-white/10"
            >
              <span className="text-slate-400 font-normal dark:text-zinc-400">
                {auditBadge.label ?? "Audited by"}
              </span>
              <CertikShieldIcon className="h-3.5 w-3.5 text-slate-600 dark:text-zinc-200" />
              <span className="font-bold tracking-wider text-slate-800 uppercase dark:text-white">
                {auditBadge.auditor}
              </span>
            </a>
          </div>
        )}

        {/* Clean, High-Contrast Headline */}
        <div className="max-w-4xl mx-auto mb-3">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-foreground leading-[1.15]">
            <span>{headline} </span>
            <span className="block sm:inline">{highlightedText}</span>
          </h1>
        </div>

        {/* Crisp Subtitle */}
        <p className="max-w-2xl mx-auto text-xs sm:text-sm text-slate-500 leading-relaxed mb-6 font-normal dark:text-slate-400">
          {subtitle}
        </p>

        {/* Action Button Group */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-6 z-30">
          {/* Primary CTA: brand-blue button */}
          <a
            href={primaryCta.href}
            onClick={primaryCta.onClick}
            className="group relative inline-flex items-center gap-2 rounded-full bg-[#74b3e2] hover:bg-blue-500 px-6 py-2.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(59,130,246,0.35)] hover:shadow-[0_0_32px_rgba(59,130,246,0.55)] transition-[box-shadow,transform] duration-200 active:scale-95 cursor-pointer"
          >
            {primaryCta.icon || (
              <span className="flex h-5 w-5 items-center justify-center rounded-full border border-white/40">
                <Zap className="h-3 w-3 fill-white text-white" />
              </span>
            )}
            <span>{primaryCta.label}</span>
          </a>

          {/* Optional Secondary CTA */}
          {secondaryCta && (
            <a
              href={secondaryCta.href}
              onClick={secondaryCta.onClick}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-2.5 text-sm font-medium text-slate-700 backdrop-blur-md transition-colors duration-200 hover:bg-slate-50 active:scale-95 cursor-pointer dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
            >
              {secondaryCta.icon || <Layers className="h-4 w-4 text-slate-400 dark:text-zinc-400" />}
              <span>{secondaryCta.label}</span>
            </a>
          )}
        </div>

        {/* Optional Token Contract Address Pill */}
        {showTokenBanner && tokenAddress && (
          <div className="mb-4">
            <TokenAddressPill token={tokenAddress} />
          </div>
        )}

        {/* Central Visual Hub: Circuit Traces & profile / squircle / card */}
        <div className="relative w-full max-w-5xl h-[380px] sm:h-[440px] md:h-[480px] flex items-center justify-center my-1 select-none">
          {/* High-Precision SVG Circuit Traces layer */}
          <CircuitBoardTraces
            activeNodeId={activeNodeId}
            circuitConfig={circuitConfig}
            nodes={networkNodes}
          />

          {/* 6 Floating Nodes (Desktop Layout) */}
          {networkNodes.map((node) => (
            <NetworkNodePill
              key={node.id}
              node={node}
              isActive={activeNodeId === node.id}
              onHover={(active) => handleNodeHover(node.id, active)}
              onClick={() => handleNodeClick(node)}
            />
          ))}

          {/* Central Visual: Profile photo, Squircle Hub or 3D Card */}
          {hubVariant === "card" ? (
            <FlashCard
              config={flashCard}
              isHoveredByNode={activeNodeId !== null}
            />
          ) : hubVariant === "profile" ? (
            <ProfileHub
              image={profileImage}
              alt={profileAlt || profileName || "Profile photo"}
              name={profileName}
              role={profileRole}
              isHoveredByNode={activeNodeId !== null}
            />
          ) : (
            <SquircleHub isHoveredByNode={activeNodeId !== null} />
          )}
        </div>

        {/* Mobile Network Selector Carousel */}
        <MobileNetworkList
          nodes={networkNodes}
          activeNodeId={activeNodeId}
          onSelect={(id) => setActiveNodeId((prev) => (prev === id ? null : id))}
        />

        {/* High-Converting 21st.dev Referral Link */}
        {showReferralBadge && (
          <div className="mt-4 z-20">
            <a
              href={referralUrl}
              target={referralUrl.startsWith("http") ? "_blank" : undefined}
              rel={referralUrl.startsWith("http") ? "noopener noreferrer" : undefined}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-slate-200 bg-white/60 hover:bg-white text-[11px] text-slate-500 hover:text-blue-600 transition-colors shadow-sm dark:border-white/10 dark:bg-white/5 dark:text-zinc-400 dark:hover:text-blue-300"
            >
              <span>Explore this component on</span>
              <span className="font-semibold text-blue-500 underline decoration-blue-400/40 underline-offset-2 dark:text-blue-300">
                21st.dev
              </span>
            </a>
          </div>
        )}
      </div>

      {/* Optional Bottom Metrics / Stats Ticker */}
      {showMetricsTicker && metrics && metrics.length > 0 && (
        <div className="relative z-20 border-t border-slate-200 bg-white/70 backdrop-blur-md py-4 sm:py-5 dark:border-white/10 dark:bg-neutral-950/60">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 text-center">
              {metrics.map((metric, idx) => (
                <div key={idx} className="flex flex-col items-center">
                  <span className="text-lg sm:text-2xl font-bold tracking-tight text-foreground font-mono">
                    {metric.value}
                  </span>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="text-xs text-slate-500 font-medium dark:text-zinc-400">
                      {metric.label}
                    </span>
                    {metric.change && (
                      <span className="text-[10px] font-mono text-blue-500 font-semibold dark:text-blue-300">
                        {metric.change}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export { FlashCryptoHero };
