import Image from 'next/image';
import {
  ArrowRight, CheckCircle2, Building2, Recycle, Wind,
  Microscope, Zap, Droplets, AlertTriangle, BarChart3,
  ChevronRight,
} from 'lucide-react';
import type { Page } from '../page';

interface HomePageProps {
  onNavigate: (page: Page) => void;
}

const NF5_ITEMS = [
  { letter: 'N', label: 'Nature',    Icon: Microscope,  heading: 'What is it made of?',  desc: 'Composition, origin & chemistry — not marketing claims' },
  { letter: 'F', label: 'Function',  Icon: Zap,         heading: 'What is it used for?', desc: 'Performance matched to use case: hot, cold, oily, liquid' },
  { letter: 'F', label: 'Flow',      Icon: Droplets,    heading: 'Where does it go?',    desc: 'Infrastructure-aware: compost, recycle, or landfill reality' },
  { letter: 'F', label: 'Failure',   Icon: AlertTriangle,heading: 'Where does it break?',desc: 'Risk modes: mold, contamination, microplastics exposed' },
  { letter: 'F', label: 'Footprint', Icon: BarChart3,   heading: 'What is the impact?',  desc: 'Carbon, pollution persistence, resource renewability' },
];

const SOLUTIONS = [
  {
    num: '01',
    title: 'Verified Eco-Packaging Marketplace',
    desc: 'Only suppliers meeting GreenLink verification tiers. Every product scored across Nature, Function, Flow, Failure & Footprint using the NF5 framework.',
    link: 'Explore Shop',
    page: 'shop' as Page,
    accent: 'from-green-500 to-teal-500',
  },
  {
    num: '02',
    title: 'Material Intelligence Engine',
    desc: 'Every product linked to real end-of-life outcomes. See intended flow vs. actual Cambodia disposal reality. No greenwashing — infrastructure-aware only.',
    link: 'View NF5 Framework',
    page: null,
    accent: 'from-teal-500 to-cyan-500',
  },
  {
    num: '03',
    title: 'Impact Transparency',
    desc: 'Businesses see real plastic avoided and CO₂ impact. ESG-ready reporting for café partners, restaurants, and corporate buyers.',
    link: 'View Community',
    page: 'community' as Page,
    accent: 'from-emerald-500 to-green-500',
  },
  {
    num: '04',
    title: 'GreenLink Verified Badge',
    desc: 'Credible sustainability recognition. Earn your badge by meeting verified purchasing thresholds. Displayed in the community map by district.',
    link: 'Explore Community',
    page: 'community' as Page,
    accent: 'from-green-600 to-teal-600',
  },
];

const STATS = [
  { Icon: CheckCircle2, val: '247',  lbl: 'NF5-verified products', color: 'text-green-400' },
  { Icon: Building2,    val: '84',   lbl: 'Verified businesses',   color: 'text-teal-400' },
  { Icon: Recycle,      val: '4.2t', lbl: 'Plastic avoided / mo',  color: 'text-green-300' },
  { Icon: Wind,         val: '0',    lbl: 'Tier 3 products listed', color: 'text-teal-300' },
];

export default function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className="">

      {/* ─── HERO ──────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-green-950 via-green-900 to-teal-900">
        {/* Background texture */}
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, #22c55e 0%, transparent 50%), radial-gradient(circle at 80% 20%, #0d9488 0%, transparent 40%)' }}
        />
        <div className="absolute inset-0">
          <Image
            src="/hero.png"
            alt="Eco-packaging products"
            fill
            className="object-cover opacity-20 mix-blend-luminosity"
            priority
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-12 md:pt-40 md:pb-24 grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Left content */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/15 border border-green-400/25 text-green-300 text-xs font-semibold tracking-wide mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              Cambodia&apos;s First Verified Eco-Packaging Platform
            </div>

            <h1 className="font-display text-5xl lg:text-7xl font-bold text-white leading-[1.08] mb-6">
              Packaging<br />
              that&apos;s{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-teal-400 italic">
                actually
              </span>
              <br />good for KH
            </h1>

            <p className="text-green-200/70 text-lg leading-relaxed max-w-lg mb-10">
              GreenLink verifies eco-packaging and measures real environmental impact within Cambodia&apos;s
              waste system — not just marketing claims.
            </p>

            <div className="flex gap-4 flex-wrap">
              <button
                onClick={() => onNavigate('shop')}
                className="flex items-center gap-2 px-7 py-3.5 bg-green-500 hover:bg-green-400 text-white font-semibold rounded-full shadow-xl shadow-green-500/30 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-green-400/40"
              >
                Explore Green Shop
                <ArrowRight size={16} />
              </button>
              <button
                onClick={() => onNavigate('community')}
                className="flex items-center gap-2 px-7 py-3.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold rounded-full transition-all duration-200 backdrop-blur-sm"
              >
                View Community
              </button>
            </div>
          </div>

          {/* Right — stat cards (Bento Style) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="sm:col-span-2 bg-gradient-to-br from-white/10 to-white/5 border border-white/10 rounded-[32px] p-8 md:p-10 backdrop-blur-md hover:bg-white/15 transition-all duration-500 hover:-translate-y-1.5 shadow-2xl shadow-green-950/50 group relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-[100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
              <div className="font-display text-6xl font-bold text-white mb-2 tracking-tight">247</div>
              <div className="text-lg font-semibold text-green-300 mb-2">NF5 Verified Products</div>
              <div className="text-sm text-white/50 font-mono">Classified & physically audited in Cambodia</div>
            </div>
            
            <div className="bg-white/5 border border-white/10 rounded-[28px] p-7 backdrop-blur-md hover:bg-white/10 transition-all duration-300 hover:-translate-y-1 hover:border-green-400/30">
              <div className="font-display text-4xl font-bold text-white mb-1">84</div>
              <div className="text-sm font-semibold text-green-300 mb-1">Green Businesses</div>
              <div className="text-xs text-white/40 font-mono">Phnom Penh verified</div>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-[28px] p-7 backdrop-blur-md hover:bg-white/10 transition-all duration-300 hover:-translate-y-1 hover:border-teal-400/30">
              <div className="font-display text-4xl font-bold text-white mb-1">4.2t</div>
              <div className="text-sm font-semibold text-teal-300 mb-1">Plastic Avoided</div>
              <div className="text-xs text-white/40 font-mono">This month alone</div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30">
          <span className="text-xs font-mono tracking-widest uppercase">Scroll</span>
          <div className="w-px h-10 bg-gradient-to-b from-white/30 to-transparent" />
        </div>
      </section>

      {/* ─── STATS STRIP ───────────────────────────── */}
      <section className="bg-green-600 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {STATS.map(({ Icon, val, lbl, color }, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center flex-shrink-0">
                  <Icon size={18} className="text-white" />
                </div>
                <div>
                  <div className="font-display text-3xl font-bold text-white">{val}</div>
                  <div className="text-xs text-green-100/70 font-mono uppercase tracking-wide mt-0.5">{lbl}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SOLUTIONS ─────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-xs font-semibold tracking-widest uppercase text-green-600 font-mono mb-4">Our Platform</p>
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-green-950 mb-4">
              Four solutions.<br />
              <em className="text-green-600">One mission.</em>
            </h2>
            <p className="text-gray-500 text-lg">
              Real circularity tracking built for Cambodia&apos;s infrastructure reality — not theoretical eco-claims.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SOLUTIONS.map((s, i) => (
              <div
                key={i}
                onClick={s.page ? () => onNavigate(s.page!) : undefined}
                className={`group relative bg-gray-50 border border-gray-100 rounded-2xl p-8 overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-green-100/60 hover:-translate-y-1 ${s.page ? 'cursor-pointer' : ''}`}
              >
                {/* Gradient accent bar */}
                <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${s.accent} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-400 origin-left`} />

                <div className="text-xs font-mono font-medium text-gray-300 mb-4 tracking-widest">{s.num}</div>
                <h3 className="font-display text-xl font-bold text-green-950 mb-3 leading-snug">{s.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">{s.desc}</p>

                {s.page ? (
                  <div className="inline-flex items-center gap-2 text-green-700 text-sm font-semibold group-hover:gap-3 transition-all duration-200">
                    {s.link}
                    <ChevronRight size={15} />
                  </div>
                ) : (
                  <span className="text-gray-400 text-sm font-medium">{s.link}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── NF5 FRAMEWORK ─────────────────────────── */}
      <section className="py-24 bg-green-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-xs font-semibold tracking-widest uppercase text-green-600 font-mono mb-4">How It Works</p>
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-green-950 mb-4">
              The <em className="text-green-600">NF5</em> standard
            </h2>
            <p className="text-gray-500 text-lg">
              Every product is classified through five material intelligence lenses before it reaches the marketplace.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {NF5_ITEMS.map((n, i) => {
              const Icon = n.Icon;
              return (
                <div
                  key={i}
                  className="group bg-white border border-green-100 rounded-2xl p-6 text-center hover:shadow-lg hover:shadow-green-100/80 hover:-translate-y-2 transition-all duration-300"
                >
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-green-500 to-teal-600 flex items-center justify-center mx-auto mb-5 shadow-lg shadow-green-500/25 group-hover:scale-110 transition-transform duration-300">
                    <Icon size={22} className="text-white" strokeWidth={1.8} />
                  </div>
                  <div className="font-mono text-xs font-semibold text-green-600 uppercase tracking-widest mb-1">{n.label}</div>
                  <div className="font-display text-4xl font-bold text-green-200 mb-3">{n.letter}</div>
                  <div className="text-sm font-semibold text-green-950 mb-2 leading-snug">{n.heading}</div>
                  <div className="text-xs text-gray-400 leading-relaxed">{n.desc}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── FEATURED SPLIT ────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-xs font-semibold tracking-widest uppercase text-green-600 font-mono mb-4">Why GreenLink</p>
              <h2 className="font-display text-4xl lg:text-5xl font-bold text-green-950 mb-6">
                Real products.<br /><em className="text-green-600">Real impact.</em>
              </h2>
              <p className="text-gray-500 text-lg leading-relaxed mb-4">
                Every item in our marketplace has been physically verified and classified. We work directly
                with suppliers in Cambodia to ensure authenticity and environmental accuracy.
              </p>
              <p className="text-gray-500 leading-relaxed mb-8">
                No theoretical claims. No greenwashing shortcuts. Just honest material intelligence built for
                Cambodia&apos;s waste reality.
              </p>
              <div className="flex gap-4 flex-wrap">
                <button
                  onClick={() => onNavigate('shop')}
                  className="flex items-center gap-2 px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-full shadow-md shadow-green-600/25 transition-all duration-200 hover:-translate-y-0.5"
                >
                  Browse Products
                  <ArrowRight size={15} />
                </button>
                <button
                  onClick={() => onNavigate('about')}
                  className="flex items-center gap-2 px-6 py-3 border-2 border-green-200 text-green-700 font-semibold rounded-full hover:border-green-400 hover:bg-green-50 transition-all duration-200"
                >
                  Learn More
                </button>
              </div>
            </div>

            <div className="relative h-[480px] rounded-3xl overflow-hidden shadow-2xl shadow-green-900/20">
              <Image
                src="/products.png"
                alt="Eco-friendly packaging product range"
                fill
                className="object-cover"
              />
              {/* Floating badge */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md rounded-2xl px-5 py-4 border border-green-100 shadow-lg flex items-center justify-between">
                <div>
                  <div className="text-xs text-gray-400 font-mono uppercase tracking-wide">Products available</div>
                  <div className="font-display text-2xl font-bold text-green-800">247 verified</div>
                </div>
                <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
                  <CheckCircle2 size={20} className="text-green-600" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CTA BANNER ────────────────────────────── */}
      <section className="py-20 bg-gradient-to-r from-green-700 via-green-600 to-teal-600">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-white mb-4">
            Ready to go green?
          </h2>
          <p className="text-green-100/80 text-lg mb-10 max-w-xl mx-auto">
            Join 84 verified businesses across Phnom Penh already making the switch.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <button
              onClick={() => onNavigate('shop')}
              className="flex items-center gap-2 px-8 py-4 bg-white text-green-700 font-bold rounded-full shadow-xl hover:shadow-2xl hover:-translate-y-0.5 transition-all duration-200"
            >
              Explore the Shop
              <ArrowRight size={16} />
            </button>
            <button
              onClick={() => onNavigate('community')}
              className="flex items-center gap-2 px-8 py-4 bg-white/15 border border-white/30 text-white font-semibold rounded-full hover:bg-white/25 transition-all duration-200 backdrop-blur-sm"
            >
              Join Community
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
