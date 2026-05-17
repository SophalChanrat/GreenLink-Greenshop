import Image from 'next/image';
import {
  ArrowRight, FlaskConical, Flag, BarChart3, HandshakeIcon,
  ShieldCheck, Network, CheckCircle2, Globe
} from 'lucide-react';
import type { Page } from '../page';

interface AboutPageProps {
  onNavigate: (page: Page) => void;
}

const MISSION_CARDS = [
  { Icon: FlaskConical, title: 'Material Intelligence', desc: 'Every product classified through the NF5 framework — Nature, Function, Flow, Failure, Footprint. Real science, not marketing language.' },
  { Icon: Flag,         title: 'Cambodia-First',        desc: "We classify materials based on Cambodia's actual waste infrastructure — not European standards that don't apply here. PLA isn't eco here." },
  { Icon: BarChart3,    title: 'Transparent Impact',    desc: 'Every café partner sees real data: plastic avoided, CO₂ impact, product tier ratios. No vague claims — only numbers you can trust.' },
  { Icon: Globe,        title: 'Community Driven',      desc: 'GreenLink Verified badges recognize businesses making genuine sustainable choices. The community map shows who\'s leading by district.' },
  { Icon: ShieldCheck,  title: 'Supplier Accountability',desc: 'Suppliers must pass GreenLink verification before listing. Tier 3 products (PLA with no composting facility) are never listed.' },
  { Icon: Network,      title: 'Systems Thinking',      desc: "We connect material + infrastructure + behavior. That's how you move from 'eco packaging seller' to genuine waste intelligence platform." },
];

const STATS = [
  { val: 'NF5',  lbl: 'Classification standard', desc: 'Proprietary framework' },
  { val: '0',    lbl: 'Tier 3 products listed',   desc: 'Zero tolerance policy' },
  { val: '4.2t', lbl: 'Plastic avoided / month',  desc: 'Real measured impact' },
  { val: '12',   lbl: 'Districts in Phnom Penh',  desc: 'Community coverage' },
];

export default function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="">

      {/* ─── HERO ──────────────────────────────── */}
      <section className="relative min-h-[75vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/about-team.png"
            alt="GreenLink team in Cambodia"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-green-950 via-green-950/70 to-green-900/30" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20 md:pt-40 w-full">
          <p className="text-xs font-semibold tracking-widest uppercase text-green-400 font-mono mb-4">About GreenLink</p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-7xl font-bold text-white mb-6 max-w-3xl leading-[1.08]">
            Packaging that&apos;s{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-teal-400 italic">honest</span>
            <br />about its footprint
          </h1>
          <p className="text-green-200/70 text-lg max-w-xl leading-relaxed mb-10">
            We&apos;re not a greenwashing platform. GreenLink builds material intelligence for
            Cambodia&apos;s actual waste infrastructure — because good intentions aren&apos;t enough.
          </p>
          <div className="flex gap-4 flex-wrap">
            <button
              onClick={() => onNavigate('shop')}
              className="flex items-center gap-2 px-7 py-3.5 bg-green-500 hover:bg-green-400 text-white font-semibold rounded-full shadow-xl shadow-green-500/30 transition-all duration-200 hover:-translate-y-0.5"
            >
              Explore the Shop
              <ArrowRight size={16} />
            </button>
            <button
              onClick={() => onNavigate('community')}
              className="flex items-center gap-2 px-7 py-3.5 bg-white/10 border border-white/25 text-white font-semibold rounded-full hover:bg-white/20 transition-all duration-200 backdrop-blur-sm"
            >
              Join the Community
            </button>
          </div>
        </div>
      </section>

      {/* ─── MISSION CARDS ─────────────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-xs font-semibold tracking-widest uppercase text-green-600 font-mono mb-4">Our Principles</p>
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-green-950 mb-4">
              What we stand <em className="text-green-600">for</em>
            </h2>
            <p className="text-gray-500 text-lg">
              Six core commitments that differentiate GreenLink from every other &quot;eco&quot; platform.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MISSION_CARDS.map((card, i) => {
              const Icon = card.Icon;
              return (
                <div
                  key={i}
                  className="group bg-gray-50 border border-gray-100 rounded-2xl p-7 hover:shadow-xl hover:shadow-green-900/8 hover:-translate-y-1.5 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-2xl bg-green-50 border border-green-100 flex items-center justify-center mb-5 text-green-700 group-hover:bg-gradient-to-br group-hover:from-green-600 group-hover:to-teal-600 group-hover:text-white group-hover:border-transparent group-hover:shadow-lg group-hover:shadow-green-500/25 transition-all duration-300">
                    <Icon size={20} strokeWidth={1.8} />
                  </div>
                  <h3 className="font-display text-lg font-bold text-green-950 mb-3">{card.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{card.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── STATS STRIP ───────────────────────── */}
      <section className="py-16 bg-green-600">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {STATS.map((s, i) => (
              <div key={i} className="text-center">
                <div className="font-display text-5xl font-bold text-white mb-2">{s.val}</div>
                <div className="text-sm font-semibold text-green-100 mb-1">{s.lbl}</div>
                <div className="text-xs text-green-200/50 font-mono">{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── STORY SPLIT ───────────────────────── */}
      <section className="py-24 bg-green-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl shadow-green-900/20 order-2 lg:order-1">
              <Image src="/about-team.png" alt="GreenLink team" fill className="object-cover" />
            </div>

            <div className="order-1 lg:order-2">
              <p className="text-xs font-semibold tracking-widest uppercase text-green-600 font-mono mb-4">Our Story</p>
              <h2 className="font-display text-4xl lg:text-5xl font-bold text-green-950 mb-6">
                Built in <em className="text-green-600">Cambodia</em>,<br />for Cambodia
              </h2>
              <p className="text-gray-500 leading-relaxed mb-5">
                GreenLink was born from a simple frustration: &quot;eco-friendly&quot; products being sold
                in Phnom Penh that would take 500 years to break down in Cambodia&apos;s actual landfills.
              </p>
              <p className="text-gray-500 leading-relaxed mb-8">
                We built the NF5 framework to provide honest, infrastructure-aware classification.
                Not European composting standards. Not theoretical carbon math. Real answers for
                Cambodia&apos;s waste reality.
              </p>

              {/* Principles list */}
              <div className="space-y-3 mb-10">
                {[
                  'Infrastructure-aware material classification',
                  'Real end-of-life outcome tracking',
                  'Zero tolerance for Tier 3 greenwashing',
                  'Verified supplier accountability',
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm text-gray-600">
                    <CheckCircle2 size={16} className="text-green-600 flex-shrink-0" strokeWidth={2.2} />
                    {item}
                  </div>
                ))}
              </div>

              <button
                onClick={() => onNavigate('shop')}
                className="flex items-center gap-2 px-7 py-3.5 bg-green-700 hover:bg-green-800 text-white font-semibold rounded-full shadow-md shadow-green-700/25 transition-all duration-200 hover:-translate-y-0.5"
              >
                See Verified Products
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ─── NF5 TEASER ────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-gradient-to-br from-green-950 to-teal-900 rounded-3xl overflow-hidden">
            <div className="p-12 lg:p-16">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <p className="text-xs font-mono font-semibold tracking-widest uppercase text-green-400 mb-4">The NF5 Framework</p>
                  <h2 className="font-display text-4xl font-bold text-white mb-5">
                    Five lenses.<br />
                    <span className="text-green-400">One honest score.</span>
                  </h2>
                  <p className="text-green-200/65 leading-relaxed mb-8">
                    Every product is evaluated across Nature, Function, Flow, Failure, and Footprint —
                    before it&apos;s ever listed on GreenLink. No shortcuts. No exceptions.
                  </p>
                  <button
                    onClick={() => onNavigate('shop')}
                    className="flex items-center gap-2 px-6 py-3 bg-green-500 hover:bg-green-400 text-white font-semibold rounded-full transition-all duration-200 hover:-translate-y-0.5 shadow-lg shadow-green-500/30"
                  >
                    See Products in Action
                    <ArrowRight size={15} />
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-3">
                  {[
                    { letter: 'N', name: 'Nature',    q: 'What is it made of?' },
                    { letter: 'F', name: 'Function',  q: 'What is it used for?' },
                    { letter: 'F', name: 'Flow',      q: 'Where does it go?' },
                    { letter: 'F', name: 'Failure',   q: 'Where does it break?' },
                    { letter: 'F', name: 'Footprint', q: 'What is the impact?' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-4 bg-white/8 border border-white/10 rounded-xl px-4 py-3 hover:bg-white/12 transition-colors">
                      <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-green-500 to-teal-500 flex items-center justify-center flex-shrink-0">
                        <span className="font-display text-white font-bold text-base">{item.letter}</span>
                      </div>
                      <div>
                        <div className="text-xs font-mono font-semibold text-green-400 uppercase tracking-wide">{item.name}</div>
                        <div className="text-sm text-white/80">{item.q}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
