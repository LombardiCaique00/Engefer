/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { motion } from "motion/react";
import { 
  Building2, 
  ChevronRight, 
  Construction, 
  MapPin, 
  MessageCircle, 
  PhoneCall,
  Hammer,
  Truck,
  CheckCircle2,
  Menu,
  X
} from "lucide-react";
import { useState } from "react";

const SvgArmacao = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={className} stroke="currentColor" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20,35 L50,20 L80,35 L50,50 Z" strokeOpacity="1" />
    <path d="M20,65 L50,80 L80,65" strokeOpacity="1" />
    <path d="M20,35 L20,65 m30,-15 L50,80 m30,-45 L80,65" strokeOpacity="1" />
    <path d="M28,40 L50,29 L72,40 L50,51 Z" strokeOpacity="0.3" strokeDasharray="2 2" />
    <path d="M28,60 L50,71 L72,60" strokeOpacity="0.3" strokeDasharray="2 2" />
    <path d="M28,40 L28,60 m22,-9 L50,71 m22,-31 L72,60" strokeOpacity="0.3" strokeDasharray="2 2" />
    <circle cx="20" cy="35" r="1.5" fill="currentColor" stroke="none" />
    <circle cx="50" cy="50" r="1.5" fill="currentColor" stroke="none" />
    <circle cx="80" cy="35" r="1.5" fill="currentColor" stroke="none" />
  </svg>
);

const SvgEstribo = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={className} stroke="currentColor" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <g strokeWidth="2">
      <rect x="25" y="25" width="50" height="50" rx="6" strokeOpacity="0.15" transform="rotate(18 50 50)" />
      <rect x="25" y="25" width="50" height="50" rx="6" strokeOpacity="0.35" transform="rotate(6 50 50)" />
      <rect x="25" y="25" width="50" height="50" rx="6" strokeOpacity="1" transform="rotate(-6 50 50)" />
      <g transform="rotate(-6 50 50)">
        <path d="M25,35 L33,25" strokeOpacity="1" />
        <path d="M35,25 L25,33" strokeOpacity="1" />
        <circle cx="25" cy="25" r="3" fill="currentColor" stroke="none" />
      </g>
    </g>
  </svg>
);

const SvgMalha = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={className} stroke="currentColor" fill="none" strokeWidth="1.5" strokeLinecap="round">
    <g transform="translate(50, 15) rotate(45) scale(0.7, 0.5)">
      {[10, 30, 50, 70, 90].map(p => <line key={`h${p}`} x1="10" y1={p} x2="90" y2={p} strokeOpacity="0.7" />)}
      {[10, 30, 50, 70, 90].map(p => <line key={`v${p}`} x1={p} y1="10" x2={p} y2="90" strokeOpacity="0.7" />)}
      <path d="M10,10 L90,10 L90,90 L10,90 Z" strokeOpacity="1" strokeWidth="3" />
    </g>
    <g transform="translate(50, 25) rotate(45) scale(0.7, 0.5)">
       {[10, 30, 50, 70, 90].map(p => <line key={`bh${p}`} x1="10" y1={p} x2="90" y2={p} strokeOpacity="0.15" />)}
       {[10, 30, 50, 70, 90].map(p => <line key={`bv${p}`} x1={p} y1="10" x2={p} y2="90" strokeOpacity="0.15" />)}
    </g>
  </svg>
);

const SvgTrelica = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={className} stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="15" y1="75" x2="85" y2="60" strokeOpacity="0.3" strokeWidth="2" />
    <line x1="10" y1="85" x2="90" y2="70" strokeOpacity="1" strokeWidth="2.5" />
    <path d="M20,35 L15,75 L35,28 L38,68" strokeOpacity="0.4" strokeWidth="1.5" />
    <path d="M50,22 L55,62 L65,15 L78,52" strokeOpacity="0.4" strokeWidth="1.5" />
    <line x1="20" y1="35" x2="80" y2="10" strokeOpacity="0.8" strokeWidth="3" />
    <path d="M20,35 L10,85 L35,28 L32,78 L50,22 L52,70 L65,15 L72,62 L80,10 L90,70" strokeOpacity="1" strokeWidth="2" />
    <circle cx="20" cy="35" r="2" fill="currentColor" />
    <circle cx="35" cy="28" r="2" fill="currentColor" />
    <circle cx="50" cy="22" r="2" fill="currentColor" />
    <circle cx="65" cy="15" r="2" fill="currentColor" />
  </svg>
);

const SvgArames = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={className} stroke="currentColor" fill="none" strokeWidth="1.5" strokeLinecap="round">
    {[...Array(12)].map((_, i) => (
      <ellipse key={i} cx="50" cy={35 + i*3} rx="35" ry="12" strokeOpacity={0.2 + (i/12)*0.8} strokeWidth={1 + (i*0.05)} />
    ))}
    <path d="M18,45 Q15,55 18,65" strokeOpacity="1" strokeWidth="2" />
    <path d="M82,45 Q85,55 82,65" strokeOpacity="1" strokeWidth="2" />
    <path d="M70,70 C 85,85 100,50 90,40" strokeOpacity="0.8" strokeWidth="1.5" />
  </svg>
);

const SvgColuna = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={className} stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="30" y1="15" x2="30" y2="85" strokeOpacity="0.3" strokeWidth="1.5" />
    <line x1="50" y1="10" x2="50" y2="80" strokeOpacity="0.2" strokeWidth="1.5" />
    <line x1="50" y1="25" x2="50" y2="95" strokeOpacity="1" strokeWidth="2.5" />
    <line x1="70" y1="20" x2="70" y2="90" strokeOpacity="0.8" strokeWidth="2" />
    {[25, 45, 65, 85].map((y) => (
      <g key={y}>
        <path d={`M30,${y-8} L50,${y-13}`} strokeOpacity="0.2" strokeWidth="1" />
        <path d={`M30,${y-8} L50,${y+2} L70,${y-3}`} strokeOpacity="0.9" strokeWidth="1.5" />
        <circle cx="50" cy={y+2} r="1.5" fill="currentColor" stroke="none" opacity="0.9" />
      </g>
    ))}
    <line x1="50" y1="25" x2="50" y2="15" strokeOpacity="1" strokeWidth="2.5" />
    <line x1="70" y1="20" x2="70" y2="10" strokeOpacity="0.8" strokeWidth="2" />
  </svg>
);

const BrandLogoSvg = ({ className }: { className?: string }) => (
  <svg viewBox="-80 0 960 650" className={className} xmlns="http://www.w3.org/2000/svg" style={{ overflow: 'visible' }}>
    <defs>
      <linearGradient id="metal" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#E2E8F0"/>
        <stop offset="20%" stopColor="#94A3B8"/>
        <stop offset="50%" stopColor="#475569"/>
        <stop offset="80%" stopColor="#1E293B"/>
        <stop offset="100%" stopColor="#0F172A"/>
      </linearGradient>
      <linearGradient id="metalHighlight" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.8"/>
        <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0"/>
      </linearGradient>
      <linearGradient id="gloveBase" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FB923C"/>
        <stop offset="30%" stopColor="#F26522"/>
        <stop offset="70%" stopColor="#C24100"/>
        <stop offset="100%" stopColor="#7C2D12"/>
      </linearGradient>
      <linearGradient id="gloveDark" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#9A3412"/>
        <stop offset="100%" stopColor="#431407"/>
      </linearGradient>
      <linearGradient id="textGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FDBA74"/>
        <stop offset="30%" stopColor="#F97316"/>
        <stop offset="80%" stopColor="#EA580C"/>
        <stop offset="100%" stopColor="#9A3412"/>
      </linearGradient>
      <filter id="heavyDrop">
        <feDropShadow dx="0" dy="12" stdDeviation="10" floodColor="#000000" floodOpacity="0.8" />
      </filter>
      <filter id="lightDrop">
        <feDropShadow dx="0" dy="5" stdDeviation="6" floodColor="#000000" floodOpacity="0.9" />
      </filter>
    </defs>

    <style>
      {`
        .logo-text { font-family: 'Arial Black', Impact, 'Trebuchet MS', sans-serif; font-weight: 900; }
        .logo-text-orange { fill: url(#textGrad); filter: url(#lightDrop); }
        .logo-text-white { fill: #F8FAFC; filter: url(#lightDrop); }
      `}
    </style>

    {/* Top Text */}
    <text x="400" y="160" fontSize="165" className="logo-text logo-text-orange" textAnchor="middle" letterSpacing="2">ENGEFER</text>

    {/* The Rebar */}
    <g transform="translate(0, 240)" filter="url(#heavyDrop)">
      {/* Main Bar */}
      <rect x="40" y="0" width="720" height="50" rx="8" fill="url(#metal)"/>
      <rect x="40" y="2" width="720" height="15" rx="4" fill="url(#metalHighlight)"/>
      
      {/* Ribs (Trelissa/Vergalhão texture) */}
      <g opacity="0.7">
        {[...Array(35)].map((_, i) => (
          <path key={`r1_${i}`} d={`M${50 + i * 20} -5 L${70 + i * 20} 55`} stroke="#1E293B" strokeWidth="6" strokeLinecap="round" />
        ))}
        {[...Array(35)].map((_, i) => (
          <path key={`r2_${i}`} d={`M${48 + i * 20} -5 L${68 + i * 20} 55`} stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.3" />
        ))}
      </g>
    </g>

    {/* Left Glove */}
    <g transform="translate(140, 200)" filter="url(#heavyDrop)">
      {/* Back of the hand / lower palm */}
      <path d="M-5,45 C-25,100 135,115 110,55 C120,40 100,50 80,45 Z" fill="url(#gloveDark)"/>
      
      {/* 4 Fingers wrapping over the bar */}
      <rect x="0" y="30" width="28" height="55" rx="14" fill="url(#gloveBase)" stroke="#7C2D12" strokeWidth="2"/>
      <rect x="24" y="20" width="30" height="68" rx="15" fill="url(#gloveBase)" stroke="#7C2D12" strokeWidth="2"/>
      <rect x="50" y="15" width="32" height="75" rx="16" fill="url(#gloveBase)" stroke="#7C2D12" strokeWidth="2"/>
      <rect x="78" y="22" width="30" height="65" rx="15" fill="url(#gloveBase)" stroke="#7C2D12" strokeWidth="2"/>
      
      {/* Highlight for volume */}
      <path d="M7 40 L7 60 M31 35 L31 65 M57 30 L57 70 M85 35 L85 65" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.3"/>
    </g>

    {/* Right Glove (Mirrored layout) */}
    <g transform="translate(560, 200)" filter="url(#heavyDrop)">
      {/* Back of the hand / lower palm */}
      <path d="M115,45 C135,100 -25,115 0,55 C-10,40 10,50 30,45 Z" fill="url(#gloveDark)"/>

      {/* 4 Fingers wrapping over the bar */}
      <rect x="2" y="22" width="30" height="65" rx="15" fill="url(#gloveBase)" stroke="#7C2D12" strokeWidth="2"/>
      <rect x="28" y="15" width="32" height="75" rx="16" fill="url(#gloveBase)" stroke="#7C2D12" strokeWidth="2"/>
      <rect x="56" y="20" width="30" height="68" rx="15" fill="url(#gloveBase)" stroke="#7C2D12" strokeWidth="2"/>
      <rect x="82" y="30" width="28" height="55" rx="14" fill="url(#gloveBase)" stroke="#7C2D12" strokeWidth="2"/>
      
      {/* Highlight for volume */}
      <path d="M9 35 L9 65 M35 30 L35 70 M63 35 L63 65 M89 40 L89 60" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.3"/>
    </g>

    {/* Bottom Text 1 */}
    <text x="400" y="450" fontSize="130" className="logo-text logo-text-orange" textAnchor="middle" letterSpacing="1">ENGENHARIA</text>

    {/* Bottom Text 2 */}
    <text x="400" y="565" fontSize="120" className="logo-text logo-text-white" textAnchor="middle" letterSpacing="0">&amp; FERRAGEM</text>
  </svg>
);

const BrandLogo = ({ isFooter = false }: { isFooter?: boolean }) => {
  const [imgError, setImgError] = useState(false);

  if (!imgError) {
    return (
      <img
        src="/logo.png"
        alt="ENGEFER"
        onError={() => setImgError(true)}
        className={`${isFooter ? 'w-[320px] md:w-[480px]' : 'w-[220px] md:w-[280px] lg:w-[350px]'} h-auto object-contain drop-shadow-[0_10px_20px_rgba(242,101,34,0.15)] transition-all duration-500`}
      />
    );
  }

  return <BrandLogoSvg className={`${isFooter ? 'w-[360px] md:w-[500px]' : 'w-[260px] md:w-[320px] lg:w-[380px]'} h-auto object-contain drop-shadow-[0_8px_16px_rgba(0,0,0,0.6)] transition-all duration-500`} />;
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const whatsappNumber = "5532999992781";
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=Olá! Vim pelas redes sociais e gostaria de um orçamento.`;

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      setIsMenuOpen(false);
    }
  };

  const navLinks = [
    { label: "Início", id: "home" },
    { label: "Vantagens", id: "vantagens" },
    { label: "Produtos", id: "produtos" },
    { label: "Entrega", id: "entrega" },
  ];

  return (
    <div className="min-h-screen bg-[#0A0B0D] text-[#E5E7EB] font-sans selection:bg-[#F26522] selection:text-[#0A0B0D]">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0A0B0D]/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-6 lg:py-8 h-auto min-h-[120px]">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center gap-3 cursor-pointer relative z-50 mr-8" onClick={() => scrollTo("home")}>
              <BrandLogo />
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              <div className="flex items-baseline space-x-8">
                {navLinks.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => scrollTo(link.id)}
                    className="relative text-white/50 hover:text-white transition-colors text-xs font-semibold uppercase tracking-[0.15em] py-2 group"
                  >
                    {link.label}
                    <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#F26522] transition-all duration-300 group-hover:w-full"></span>
                  </button>
                ))}
              </div>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative bg-transparent border border-[#F26522]/50 hover:border-[#F26522] text-[#F26522] px-6 py-3 font-bold text-[0.7rem] uppercase tracking-[0.1em] transition-all flex items-center gap-2 overflow-hidden shadow-[0_0_15px_rgba(242,101,34,0)] hover:shadow-[0_0_25px_rgba(242,101,34,0.3)]"
              >
                <div className="absolute inset-0 bg-[#F26522] translate-y-[100%] group-hover:translate-y-[0%] transition-transform duration-300 ease-out z-0"></div>
                <MessageCircle className="w-4 h-4 relative z-10 group-hover:text-[#0A0B0D] transition-colors duration-300" />
                <span className="relative z-10 group-hover:text-[#0A0B0D] transition-colors duration-300">Orçamento Rápido</span>
              </a>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-white/60 hover:text-white focus:outline-none"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="md:hidden bg-[#0A0B0D] border-b border-white/10">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className="block w-full text-left px-3 py-4 text-base font-medium text-white/60 hover:text-[#F26522] hover:bg-white/5 uppercase tracking-[0.1em]"
                >
                  {link.label}
                </button>
              ))}
              <div className="px-3 py-4">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full bg-[#F26522] text-[#0A0B0D] px-6 py-3 font-bold uppercase tracking-[0.05em] text-sm"
                >
                  <MessageCircle className="w-5 h-5" />
                  Fale no WhatsApp
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative pb-20 pt-32 lg:pb-32 lg:pt-48 overflow-hidden flex items-center min-h-[90vh]">
        {/* Background Effects */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 left-1/4 w-full h-[500px] bg-[#F26522]/10 blur-[150px] rounded-full mix-blend-screen pointer-events-none transform -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-[#F26522]/10 blur-[150px] rounded-full mix-blend-screen pointer-events-none transform translate-y-1/3 translate-x-1/3"></div>
          <div className="absolute inset-x-0 top-0 h-full opacity-[0.03] pointer-events-none" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,1) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,1) 1px,transparent 1px)", backgroundSize: "60px 60px" }}></div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0A0B0D]/80 to-[#0A0B0D]"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center z-10 w-full mt-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-[#E5E7EB] text-[0.75rem] font-medium tracking-[0.15em] uppercase mb-10 shadow-[0_4px_24px_rgba(0,0,0,0.5)]"
          >
            <span className="relative flex h-2 w-2 mr-1">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F26522] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#F26522]"></span>
            </span>
            Especialistas em Aço Estrutural
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl md:text-7xl lg:text-[5.5rem] font-serif font-bold leading-[1.05] tracking-tight text-white flex flex-col"
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/70">A Nova Padrão em</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F26522] via-[#FD8B51] to-[#D95319] mt-2 pb-2">
              Montagem de Vergalhões
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 text-lg md:text-xl text-white/50 max-w-3xl font-normal leading-relaxed"
          >
            Arquitetura de precisão começa na base. Fornecemos ferragem cortada, dobrada e armada com exatidão milimétrica, eliminando desperdícios e acelerando a execução de obras de alto padrão.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="mt-12 flex flex-col sm:flex-row items-center gap-6 w-full sm:w-auto"
          >
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex items-center justify-center gap-3 bg-gradient-to-b from-[#F26522] to-[#D95319] text-white px-10 py-5 font-bold text-sm uppercase tracking-[0.1em] overflow-hidden w-full sm:w-auto shadow-[0_0_40px_rgba(242,101,34,0.3)] hover:shadow-[0_0_60px_rgba(242,101,34,0.5)] transition-all duration-500 rounded-none sm:rounded-sm border border-[#F26522]/50"
            >
              <div className="absolute inset-0 bg-white/20 translate-y-[-100%] group-hover:translate-y-[100%] transition-transform duration-500 ease-in-out"></div>
              <MessageCircle className="w-5 h-5 relative z-10 drop-shadow-md" />
              <span className="relative z-10 drop-shadow-md">Solicitar Orçamento</span>
            </a>
            <button
              onClick={() => scrollTo("produtos")}
              className="group flex items-center justify-center gap-3 bg-transparent border border-white/10 hover:border-white/30 hover:bg-white/5 text-white px-10 py-5 font-bold text-sm uppercase tracking-[0.1em] transition-all duration-300 w-full sm:w-auto rounded-none sm:rounded-sm"
            >
              Conheça as Soluções
              <ChevronRight className="w-5 h-5 text-white/50 group-hover:text-white group-hover:translate-x-1 transition-all duration-300" />
            </button>
          </motion.div>
        </div>

        {/* Decorative Bottom Fade */}
        <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-[#0A0B0D] to-transparent z-10"></div>
      </section>

      {/* Vantagens Section */}
      <section id="vantagens" className="py-32 bg-[#0A0B0D] relative z-10 overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-white/[0.02] blur-[120px] rounded-full pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-20 text-balance mt-10">
            <h2 className="text-[0.8rem] font-bold text-[#F26522] tracking-[0.2em] uppercase mb-6 flex items-center justify-center gap-4">
              <span className="w-8 h-[1px] bg-[#F26522]/50"></span>
              O Padrão Engefer
              <span className="w-8 h-[1px] bg-[#F26522]/50"></span>
            </h2>
            <h3 className="text-4xl md:text-5xl lg:text-6xl font-serif font-medium text-white leading-tight">
              A base do futuro <br /> <span className="text-white/40 italic">desenhada hoje.</span>
            </h3>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {[
              {
                title: "Economia & Agilidade",
                desc: "Receba o material exato pronto para instalação imediata. Extinga processos demorados de corte e dobra manuais no canteiro.",
                delay: 0.1
              },
              {
                title: "Canteiro Impecável",
                desc: "Sem sobras metálicas, pontas cortantes ou restos de ferro espalhados pela construção. Um ambiente muito mais seguro e higiênico para a equipe.",
                delay: 0.2
              },
              {
                title: "Otimização Financeira",
                desc: "Pague exclusivamente pela volumetria técnica do seu projeto estrutural. Zero margem de desperdício significando 100% de precisão orçamentária.",
                delay: 0.3
              }
            ].map((v, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: v.delay, ease: [0.16, 1, 0.3, 1] }}
                className="group relative p-10 bg-white/[0.02] border border-white/5 hover:border-white/20 transition-all duration-500 hover:bg-white/[0.04] overflow-hidden"
              >
                {/* Glow Effect on Hover */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#F26522]/10 blur-[50px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-full translate-x-10 -translate-y-10"></div>
                
                <h3 className="text-[0.7rem] font-bold uppercase tracking-[0.2em] text-white/50 group-hover:text-[#F26522] transition-colors mb-6 flex items-center gap-3">
                  <span className="text-[#F26522]/50 group-hover:text-[#F26522] transition-colors">0{i + 1}</span>
                  {v.title}
                </h3>
                <p className="text-white/70 leading-relaxed font-light text-[0.95rem] group-hover:text-white/90 transition-colors">
                  {v.desc}
                </p>

                {/* Bottom decorative line */}
                <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-[#F26522] to-transparent group-hover:w-full transition-all duration-700 ease-out"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Produtos Section */}
      <section id="produtos" className="py-32 relative overflow-hidden bg-[#0A0B0D]">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-bl from-[#F26522]/5 to-transparent blur-[120px] rounded-full pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20 text-balance">
            <div className="max-w-2xl">
              <h2 className="text-[0.75rem] font-bold text-[#F26522] tracking-[0.2em] uppercase mb-4 flex items-center gap-4">
                <span className="w-8 h-[1px] bg-[#F26522]/50"></span>
                Engenharia em Aço
              </h2>
              <h3 className="text-4xl md:text-6xl font-serif font-medium text-white leading-[1.1]">
                Catálogo de <br /> <span className="text-[#F26522] italic">Alta Precisão.</span>
              </h3>
            </div>
            <p className="text-white/50 max-w-sm text-sm leading-relaxed pb-2">
              Da fundação ao teto, produzimos peças rigorosamente dentro das normas ABNT para máxima segurança estrutural.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Armações Sob Medida", icon: SvgArmacao, delay: 0 },
              { title: "Estribos de Precisão", icon: SvgEstribo, delay: 0.1 },
              { title: "Malha POP", icon: SvgMalha, delay: 0.2 },
              { title: "Treliças Estruturais", icon: SvgTrelica, delay: 0.3 },
              { title: "Arames Recozidos", icon: SvgArames, delay: 0.4 },
              { title: "Colunas Prontas", icon: SvgColuna, delay: 0.5 },
            ].map((prod, i) => {
              const Icon = prod.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.95, y: 20 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: prod.delay, ease: [0.16, 1, 0.3, 1] }}
                  className="group relative bg-[#0F1115] border border-white/5 rounded-2xl p-10 flex flex-col justify-between overflow-hidden cursor-pointer hover:border-[#F26522]/30 transition-all duration-500 h-[320px] shadow-[0_0_0_transparent] hover:shadow-[0_20px_40px_-15px_rgba(242,101,34,0.15)]"
                  onClick={() => window.open(whatsappUrl, "_blank")}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] to-transparent pointer-events-none"></div>
                  
                  {/* Floating Icon Background Effect */}
                  <Icon className="absolute -right-8 -bottom-8 w-64 h-64 text-white/[0.02] group-hover:text-[#F26522]/[0.05] transition-colors duration-700 pointer-events-none" />

                  <div className="relative z-10">
                    <div className="w-16 h-16 rounded-full bg-[#1A1C23] flex items-center justify-center mb-8 border border-white/5 group-hover:border-[#F26522]/30 group-hover:bg-[#F26522]/10 transition-all duration-500">
                      <Icon className="w-8 h-8 text-white/70 group-hover:text-[#F26522] transition-colors duration-500 drop-shadow-md" />
                    </div>
                  </div>
                  
                  <div className="relative z-10 flex flex-col gap-3">
                    <h4 className="font-bold text-lg text-white/90 group-hover:text-white transition-colors">{prod.title}</h4>
                    <span className="text-[0.7rem] font-semibold text-[#F26522] tracking-[0.1em] uppercase opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 flex items-center gap-2">
                      Ver detalhes <ChevronRight className="w-3 h-3" />
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-20 pt-10 border-t border-white/10 text-center flex flex-col items-center">
            <p className="text-white/60 mb-8 font-light text-sm max-w-lg">Nosso acervo de soluções também contempla suprimentos complementares como pregos e telhas.</p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-transparent border border-[#F26522]/50 hover:bg-[#F26522]/10 text-[#F26522] px-8 py-4 font-bold text-[0.75rem] uppercase tracking-[0.15em] transition-all rounded-full"
            >
              Consultar Catálogo Integral
              <ChevronRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Entrega / Logística Section */}
      <section id="entrega" className="py-32 relative bg-[#060709] border-y border-white/5 overflow-hidden">
        {/* Abstract Background pattern */}
        <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)", backgroundSize: "32px 32px" }}></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col"
            >
              <div className="inline-flex items-center gap-3 mb-8">
                <div className="w-12 h-12 rounded-full border border-[#F26522]/30 flex items-center justify-center bg-[#F26522]/10 shadow-[0_0_20px_rgba(242,101,34,0.15)]">
                  <Truck className="w-5 h-5 text-[#F26522]" />
                </div>
                <span className="text-[0.65rem] font-bold text-[#F26522] tracking-[0.2em] uppercase">Setor de Logística</span>
              </div>
              
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-medium text-white leading-tight mb-8">
                Do pátio direto <br />
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#F26522] to-[#FD8B51] border-b-2 border-[#F26522]/30 pb-1">para a sua obra.</span>
              </h2>
              
              <p className="text-white/50 text-lg font-light mb-12 leading-relaxed">
                Logística milimétrica operada por frota própria, garantindo que o seu cronograma estrutural se mantenha intocável. A ferragem chega pronta, na hora combinada.
              </p>
              
              <div className="bg-white/[0.02] border border-white/5 p-8 rounded-2xl relative overflow-hidden group hover:border-white/10 transition-colors duration-500">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#F26522]/10 blur-[40px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none translate-x-10 -translate-y-10"></div>
                <h4 className="font-bold uppercase tracking-[0.1em] text-white/90 mb-6 flex items-center gap-3 text-xs">
                  <MapPin className="w-4 h-4 text-[#F26522]" />
                  Raio de Atendimento
                </h4>
                <p className="text-white/40 font-light text-[0.85rem] leading-loose">
                  <span className="text-white/80 font-medium">Carandaí</span> • Cristiano Otoni • Conselheiro Lafaiete • Ouro Branco • 
                  Congonhas • Barbacena • Santana dos Montes • Queluzito • Casa Grande • 
                  Caranaíba • Capela Nova • Lagoa Dourada <br/><span className="text-[#F26522] italic mt-2 inline-block">e toda a região adjacente.</span>
                </p>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="relative aspect-square lg:aspect-[4/5] rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/5 group"
            >
              <div className="absolute inset-0 bg-[#F26522]/20 mix-blend-overlay z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>
              <img 
                src="https://images.unsplash.com/photo-1541888086425-d81bb19240f5?q=80&w=2670&auto=format&fit=crop" 
                alt="Logística de Obras" 
                className="absolute inset-0 w-full h-full object-cover filter grayscale opacity-40 group-hover:scale-105 group-hover:opacity-60 transition-all duration-1000 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#060709] via-[#060709]/40 to-transparent z-20"></div>
              
              <div className="absolute bottom-10 left-10 right-10 z-30">
                <div className="border-l border-[#F26522] pl-6 py-2 relative overflow-hidden">
                  <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-[#F26522] shadow-[0_0_10px_#F26522]"></div>
                  <p className="text-[0.65rem] uppercase tracking-[0.2em] mb-3 text-[#F26522] font-semibold">Urbano & Rural</p>
                  <p className="text-xl md:text-2xl font-serif text-white/90 leading-tight">Agilidade bruta na entrega, indiferente do acesso.</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA / Contact Section */}
      <section className="py-32 relative bg-[#0A0B0D] overflow-hidden flex justify-center items-center">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[300px] bg-[#F26522]/10 blur-[150px] rounded-[100%] pointer-events-none mix-blend-screen"></div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-6xl lg:text-7xl font-serif font-medium leading-[1.05] tracking-tight text-white mb-8"
          >
            Sua visão, nossa <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F26522] to-[#FD8B51]">execução inflexível.</span>
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-white/50 text-xl font-light mb-16 max-w-2xl mx-auto"
          >
            Envie sua planta estrutural. Nós entregamos o aço calculado ao milímetro, acompanhado do cronograma de sucesso.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col sm:flex-row justify-center items-center gap-6"
          >
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex items-center justify-center gap-3 bg-[#F26522] text-[#0A0B0D] px-10 py-5 font-bold text-sm uppercase tracking-[0.1em] overflow-hidden w-full sm:w-auto shadow-[0_0_30px_rgba(242,101,34,0.3)] hover:shadow-[0_0_50px_rgba(242,101,34,0.5)] transition-all duration-500 rounded-none sm:rounded-sm"
            >
              <div className="absolute inset-0 bg-white/20 translate-y-[100%] group-hover:translate-y-[0%] transition-transform duration-500 ease-out"></div>
              <MessageCircle className="w-5 h-5 relative z-10" />
              <span className="relative z-10">WhatsApp Orçamento</span>
            </a>
            
            <a href="tel:+5532999992781" className="flex items-center justify-center gap-3 bg-white/[0.03] border border-white/10 hover:border-[#F26522]/50 hover:bg-white/[0.05] text-white px-10 py-5 font-bold text-sm uppercase tracking-[0.1em] transition-all duration-300 w-full sm:w-auto rounded-none sm:rounded-sm">
              <PhoneCall className="w-5 h-5 text-white/50" />
              Ligar Imediato
            </a>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0A0B0D] border-t border-white/10 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12 lg:gap-24 mb-16">
            
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollTo("home")}>
                <BrandLogo isFooter={true} />
              </div>
              <p className="text-white/40 text-[0.8rem] leading-relaxed max-w-sm">
                Soluções completas em montagem técnica de vergalhões. 
                Precisão milimétrica e agilidade estrutural para obras de alto padrão.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <h4 className="text-white/90 font-bold uppercase tracking-[0.1em] text-xs mb-2">Contato Técnico</h4>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-white/40 hover:text-[#F26522] transition-colors">
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span className="text-sm tracking-wide">(32) 99999-2781</span>
              </a>
              <div className="flex items-start gap-3 text-white/40 mt-2">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
                <span className="text-sm leading-relaxed">
                  Rua Joaquim Marques Vieira, 119 - Centro<br />
                  Carandaí - MG, 36280-078
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <h4 className="text-white/90 font-bold uppercase tracking-[0.1em] text-xs mb-2">Presença</h4>
              <a 
                href="https://instagram.com/engefer.br" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-white/40 hover:text-[#F26522] transition-colors uppercase tracking-[0.1em] text-[0.7rem] font-bold"
              >
                Instagram: @engefer.br
              </a>
            </div>

          </div>

          <div className="border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 py-6 font-sans text-[0.7rem] text-white/40 uppercase tracking-[0.1em]">
            <p className="text-center md:text-left">
              &copy; {new Date().getFullYear()} ENGEFER Engenharia & Ferragem
            </p>
            <p>
              CNPJ protegido (Uso Interno)
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
