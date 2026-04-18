// app/page.tsx  —  Mabarin.id Landing Page
// Next.js 14 App Router · Tailwind CSS · Supabase
// Tidak ada dependency tambahan selain lucide-react (opsional, diganti SVG inline)

import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'

// ─── Types ───────────────────────────────────────────────────────────────────
interface Tournament {
  id: string
  name: string
  game: string
  prize_pool: number
  entry_fee: number
  format: string
  max_teams: number
  registered_teams: number
  status: string
}

// ─── Data statis (fallback jika Supabase kosong) ──────────────────────────────
const FALLBACK_TOURNAMENTS: Tournament[] = [
  {
    id: '1',
    name: 'ML Bang Bang Cup #12',
    game: 'Mobile Legends',
    prize_pool: 5000000,
    entry_fee: 50000,
    format: 'Single Elimination',
    max_teams: 32,
    registered_teams: 24,
    status: 'open',
  },
  {
    id: '2',
    name: 'Garena FF Open Series',
    game: 'Free Fire',
    prize_pool: 3500000,
    entry_fee: 25000,
    format: 'Round Robin',
    max_teams: 64,
    registered_teams: 52,
    status: 'open',
  },
  {
    id: '3',
    name: 'PUBG Nusantara Invitational',
    game: 'PUBG Mobile',
    prize_pool: 7000000,
    entry_fee: 100000,
    format: 'Double Elimination',
    max_teams: 16,
    registered_teams: 12,
    status: 'open',
  },
]

// ─── Game config (warna & emoji per game) ─────────────────────────────────────
const GAME_CONFIG: Record<string, { banner: string; badge: string; emoji: string }> = {
  'Mobile Legends': {
    banner: 'from-purple-950 to-purple-900',
    badge: 'bg-purple-500/15 text-purple-300',
    emoji: '🏆',
  },
  'Free Fire': {
    banner: 'from-green-950 to-green-900',
    badge: 'bg-green-500/15 text-green-300',
    emoji: '🔥',
  },
  'PUBG Mobile': {
    banner: 'from-yellow-950 to-yellow-900',
    badge: 'bg-yellow-500/15 text-yellow-300',
    emoji: '🎯',
  },
}

function getGameConfig(game: string) {
  return (
    GAME_CONFIG[game] ?? {
      banner: 'from-slate-900 to-slate-800',
      badge: 'bg-slate-500/15 text-slate-300',
      emoji: '🎮',
    }
  )
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
function formatRupiah(amount: number): string {
  if (amount >= 1_000_000) return `Rp ${(amount / 1_000_000).toFixed(amount % 1_000_000 === 0 ? 0 : 1)} Juta`
  if (amount >= 1_000) return `Rp ${(amount / 1_000).toFixed(0)}rb`
  return `Rp ${amount.toLocaleString('id-ID')}`
}

// ─── Testimonials data ────────────────────────────────────────────────────────
interface Testimonial {
  name: string
  role: string
  game: string
  avatar: string
  text: string
  rating: number
}

const TESTIMONIALS_ROW1: Testimonial[] = [
  {
    name: 'Rizky Aditya',
    role: 'Tournament Organizer',
    game: 'Mobile Legends',
    avatar: 'RA',
    text: 'Dulu ngatur pendaftaran manual lewat Google Form, sekarang semua otomatis. Bayar QRIS langsung masuk, slot langsung tertutup. Hemat 3 jam per turnamen!',
    rating: 5,
  },
  {
    name: 'Sinta Dewi',
    role: 'Pro Player',
    game: 'Free Fire',
    avatar: 'SD',
    text: 'Pernah kena tipu TO nakal sekali. Sejak pake Mabarin.id ada rekber-nya, gak khawatir lagi duit pendaftaran hilang. Aman banget!',
    rating: 5,
  },
  {
    name: 'Bagas Prasetyo',
    role: 'Reseller',
    game: 'PUBG Mobile',
    avatar: 'BP',
    text: 'Lumayan banget jadi reseller, sebulan bisa dapet Rp 800rb cuma dari share link ke grup-grup gaming. Modal cuma kuota doang haha.',
    rating: 5,
  },
  {
    name: 'Fajar Nugroho',
    role: 'Tournament Organizer',
    game: 'Valorant',
    avatar: 'FN',
    text: 'Bracket otomatis itu fitur tergokil. Dulu bikin bracket manual di Excel sampe jam 2 malem. Sekarang 1 klik, jadi. Luar biasa!',
    rating: 5,
  },
  {
    name: 'Anisa Rahma',
    role: 'Pro Player',
    game: 'Mobile Legends',
    avatar: 'AR',
    text: 'Tampilan web-nya bersih dan enak dipake di HP. Daftar turnamen sambil rebahan, bayar OVO langsung konfirmasi. Mantap jiwa!',
    rating: 5,
  },
]

const TESTIMONIALS_ROW2: Testimonial[] = [
  {
    name: 'Dimas Santoso',
    role: 'Community Manager',
    game: 'PUBG Mobile',
    avatar: 'DS',
    text: 'Komunitas gaming saya pake Mabarin buat rutinitas turnamen mingguan. Member makin aktif karena sistemnya gampang dan transparan.',
    rating: 5,
  },
  {
    name: 'Putri Wulandari',
    role: 'Streamer & TO',
    game: 'Free Fire',
    avatar: 'PW',
    text: 'Saya TO sekaligus streamer. Mabarin.id bantu saya fokus ke konten, bukan urus admin. Penonton juga bisa liat bracket live!',
    rating: 5,
  },
  {
    name: 'Hendra Kurniawan',
    role: 'Pro Player',
    game: 'Valorant',
    avatar: 'HK',
    text: 'Udah ikut 7 turnamen di Mabarin.id. Semuanya lancar, hadiah cair tepat waktu. Ini baru platform yang bisa dipercaya!',
    rating: 5,
  },
  {
    name: 'Mega Fitriani',
    role: 'Reseller',
    game: 'Mobile Legends',
    avatar: 'MF',
    text: 'Awalnya coba-coba jadi reseller, eh ternyata cuan beneran. Dashboard-nya jelas banget, bisa liat komisi real-time. Gak nyangka semudah ini.',
    rating: 5,
  },
  {
    name: 'Yogi Pratama',
    role: 'Tournament Organizer',
    game: 'PUBG Mobile',
    avatar: 'YP',
    text: 'Support-nya responsif banget, chat dibalas cepet. Pas ada masalah teknis langsung dibantu. Ngerasa diapresiasi sebagai pengguna.',
    rating: 5,
  },
]

// ─── Page ────────────────────────────────────────────────────────────────────
export default async function LandingPage() {
  // Fetch turnamen dari Supabase, fallback ke data statis
  let featured: Tournament[] = FALLBACK_TOURNAMENTS
  try {
    const supabase = await createClient()
    const { data } = await supabase
      .from('tournaments')
      .select('*')
      .eq('status', 'open')
      .order('prize_pool', { ascending: false })
      .limit(3)
    if (data && data.length > 0) featured = data
  } catch {
    // gunakan FALLBACK_TOURNAMENTS
  }

  return (
    <div className="bg-[#0A0A0F] text-[#F0EFF8] font-sans min-h-screen overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <LiveTicker />
      <FeaturesSection />
      <HowItWorksSection />
      <TournamentsSection tournaments={featured} />
      <TestimonialsSection />
      <ResellerSection />
      <Footer />
    </div>
  )
}

// ─── Navbar ───────────────────────────────────────────────────────────────────
function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 bg-[#0A0A0F]/85 backdrop-blur-xl border-b border-white/[0.06]">
      <Logo />
      <ul className="hidden md:flex items-center gap-6 list-none">
        <li><NavLink href="#fitur">Fitur</NavLink></li>
        <li><NavLink href="#cara-kerja">Cara Kerja</NavLink></li>
        <li><NavLink href="#explore">Turnamen</NavLink></li>
        <li><NavLink href="#reseller">Reseller</NavLink></li>
        <li>
          <Link
            href="/login"
            className="bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors duration-200"
          >
            Daftar Gratis
          </Link>
        </li>
      </ul>
      {/* Mobile: hanya tombol CTA */}
      <Link
        href="/login"
        className="md:hidden bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
      >
        Masuk
      </Link>
    </nav>
  )
}

function Logo() {
  return (
    <span className="font-black text-xl tracking-tight">
      Mabarin<span className="text-indigo-400">.id</span>
    </span>
  )
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} className="text-sm font-medium text-slate-400 hover:text-white transition-colors duration-150">
      {children}
    </a>
  )
}

// ─── Hero ────────────────────────────────────────────────────────────────────
function HeroSection() {
  return (
    <section className="relative flex flex-col items-center justify-center min-h-screen px-6 pt-24 pb-20 text-center overflow-hidden">
      {/* Grid background */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 20%, transparent 80%)',
        }}
      />
      {/* Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-3xl mx-auto">
        <LiveBadge />

        <h1 className="mt-7 text-5xl sm:text-6xl md:text-7xl font-black tracking-tight leading-[1.04]">
          Gelar Turnamen,
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-violet-300">
            Bukan Urusan Ribet.
          </span>
        </h1>

        <p className="mt-6 text-lg text-slate-400 max-w-xl mx-auto leading-relaxed">
          Dari pendaftaran, QRIS otomatis, sampai bagan bracket — semua beres dalam satu platform.
          Fokus aja ke game-nya.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/login"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-base px-8 py-4 rounded-xl transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-indigo-500/25"
          >
            <IconRocket />
            Buat Turnamen Sekarang
          </Link>
          <a
            href="#explore"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-slate-300 font-semibold text-base px-8 py-4 rounded-xl border border-white/10 hover:bg-white/[0.04] hover:border-white/20 transition-all duration-200"
          >
            <IconSearch />
            Cari Turnamen
          </a>
        </div>

        <HeroStats />
      </div>
    </section>
  )
}

function LiveBadge() {
  return (
    <span className="inline-flex items-center gap-2 bg-indigo-600/10 border border-indigo-500/25 text-indigo-300 text-xs font-bold tracking-widest uppercase px-4 py-2 rounded-full">
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
        <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400" />
      </span>
      Platform #1 Turnamen E-Sports Indonesia
    </span>
  )
}

function HeroStats() {
  const stats = [
    { value: '2.4rb+', label: 'Turnamen Selesai' },
    { value: '58rb+', label: 'Pemain Terdaftar' },
    { value: 'Rp 1.2M', label: 'Total Hadiah Tersalurkan' },
  ]
  return (
    <div className="mt-16 flex flex-wrap items-center justify-center gap-x-8 gap-y-6">
      {stats.map((s, i) => (
        <div key={i} className="text-center">
          <div className="text-3xl font-black tracking-tight">{s.value}</div>
          <div className="mt-1 text-xs text-slate-500 uppercase tracking-wider">{s.label}</div>
        </div>
      ))}
    </div>
  )
}

// ─── Ticker ───────────────────────────────────────────────────────────────────
const TICKER_ITEMS = [
  { game: 'Mobile Legends Cup', prize: 'Rp 5 Juta', emoji: '🏆' },
  { game: 'Free Fire Championship', prize: 'Rp 3.5 Juta', emoji: '🔥' },
  { game: 'PUBG Mobile Invitational', prize: 'Rp 7 Juta', emoji: '🎯' },
  { game: 'Valorant Open Series', prize: 'Rp 2 Juta', emoji: '⚔️' },
  { game: 'Genshin Speedrun Cup', prize: 'Rp 1.5 Juta', emoji: '🎮' },
]

function LiveTicker() {
  // Duplikat agar looping mulus
  const items = [...TICKER_ITEMS, ...TICKER_ITEMS]
  return (
    <div className="border-y border-white/[0.06] bg-[#111118] py-3 overflow-hidden">
      <div
        className="flex gap-12 whitespace-nowrap"
        style={{ animation: 'ticker 28s linear infinite' }}
      >
        {items.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-2 text-sm text-slate-500 flex-shrink-0">
            <span>{item.emoji}</span>
            <span className="font-semibold text-slate-300">{item.game}</span>
            <span>·</span>
            <span className="font-bold text-yellow-400">{item.prize}</span>
          </span>
        ))}
      </div>
      <style>{`
        @keyframes ticker {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  )
}

// ─── Features ─────────────────────────────────────────────────────────────────
function FeaturesSection() {
  const features = [
    {
      emoji: '⚡',
      title: 'Bayar via QRIS & E-Wallet',
      desc: 'Integrasi Pakasir bikin pemain bisa bayar kapanpun. Slot otomatis terisi, TO gak perlu cek mutasi manual.',
      tag: 'GoPay · OVO · Dana · QRIS',
      tagClass: 'bg-yellow-500/10 text-yellow-300',
      topLine: 'from-yellow-400/60 to-transparent',
      iconBg: 'bg-yellow-500/10',
    },
    {
      emoji: '🛡️',
      title: 'Dana Aman Sistem Rekber',
      desc: 'Uang pendaftaran disimpan di sistem Mabarin.id sampai turnamen selesai. Proteksi penuh dari TO nakal.',
      tag: '100% Terlindungi',
      tagClass: 'bg-green-500/10 text-green-300',
      topLine: 'from-green-400/60 to-transparent',
      iconBg: 'bg-green-500/10',
    },
    {
      emoji: '🏆',
      title: 'Bagan Bracket Otomatis',
      desc: 'Single/double elimination atau round-robin — bracket tersedia otomatis. Tinggal main dan buktikan siapa yang terbaik.',
      tag: 'Auto-generate',
      tagClass: 'bg-indigo-500/10 text-indigo-300',
      topLine: 'from-indigo-400/60 to-transparent',
      iconBg: 'bg-indigo-500/10',
    },
  ]

  return (
    <section id="fitur" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          label="Kenapa Mabarin.id?"
          title={<>Semua yang TO butuhkan,<br />udah ada di sini.</>}
          sub="Gak perlu tools lain. Dari pendaftaran sampai pembayaran hadiah, satu platform cukup."
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-12">
          {features.map((f, i) => (
            <div
              key={i}
              className="relative bg-[#111118] border border-white/[0.06] rounded-2xl p-7 overflow-hidden group hover:border-white/[0.12] hover:-translate-y-1 transition-all duration-200"
            >
              {/* Top accent line */}
              <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${f.topLine} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
              <div className={`inline-flex items-center justify-center w-11 h-11 rounded-xl text-xl mb-5 ${f.iconBg}`}>
                {f.emoji}
              </div>
              <h3 className="text-lg font-bold mb-3 tracking-tight">{f.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed mb-5">{f.desc}</p>
              <span className={`inline-block text-xs font-bold uppercase tracking-wide px-3 py-1 rounded-full ${f.tagClass}`}>
                {f.tag}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── How It Works ─────────────────────────────────────────────────────────────
function HowItWorksSection() {
  const steps = [
    { num: '1', title: 'Buat Turnamen', desc: 'Isi nama, game, format, dan hadiah. Selesai dalam 5 menit.' },
    { num: '2', title: 'Share Link', desc: 'Sebar link ke komunitas, WhatsApp, atau Discord.' },
    { num: '3', title: 'Pemain Daftar & Bayar', desc: 'Pembayaran QRIS/e-wallet otomatis terkonfirmasi.' },
    { num: '4', title: 'Main & Menang', desc: 'Bracket otomatis terbentuk. Hadiah cair setelah selesai.' },
  ]

  return (
    <section id="cara-kerja" className="py-24 px-6 bg-[#0D0D13] border-y border-white/[0.06]">
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          label="Cara Kerja"
          title="Mulai turnamen dalam hitungan menit"
          center
        />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
          {steps.map((s, i) => (
            <div key={i} className="text-center px-4">
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-[#18181F] border border-white/10 flex items-center justify-center font-black text-lg text-indigo-400">
                {s.num}
              </div>
              <h4 className="font-bold text-sm mb-2">{s.title}</h4>
              <p className="text-xs text-slate-500 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Tournaments ──────────────────────────────────────────────────────────────
function TournamentsSection({ tournaments }: { tournaments: Tournament[] }) {
  return (
    <section id="explore" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-indigo-400 mb-2">Lagi Berlangsung</p>
            <h2 className="text-4xl font-black tracking-tight">Turnamen Unggulan</h2>
          </div>
          <Link
            href="/explore"
            className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-400 border border-indigo-500/25 bg-indigo-600/[0.07] hover:bg-indigo-600/[0.12] px-4 py-2 rounded-lg transition-colors"
          >
            Lihat Semua →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {tournaments.map((t) => (
            <TournamentCard key={t.id} tournament={t} />
          ))}
        </div>
      </div>
    </section>
  )
}

function TournamentCard({ tournament: t }: { tournament: Tournament }) {
  const cfg = getGameConfig(t.game)
  const slotsLeft = t.max_teams - t.registered_teams
  const fillPct = Math.round((t.registered_teams / t.max_teams) * 100)

  return (
    <div className="bg-[#111118] border border-white/[0.06] rounded-2xl overflow-hidden hover:border-white/[0.12] hover:-translate-y-1 transition-all duration-200">
      {/* Banner */}
      <div className={`h-24 bg-gradient-to-br ${cfg.banner} flex items-center justify-center text-4xl`}>
        {cfg.emoji}
      </div>

      <div className="p-5">
        <span className={`inline-block text-xs font-bold uppercase tracking-wide px-2 py-1 rounded ${cfg.badge} mb-3`}>
          {t.game}
        </span>
        <h3 className="font-bold text-base leading-snug mb-1">{t.name}</h3>
        <p className="text-xs text-slate-500 mb-4">{t.format}</p>

        {/* Meta grid */}
        <div className="grid grid-cols-3 gap-2 py-4 border-t border-white/[0.06] text-center">
          <div>
            <div className="text-xs text-slate-500 mb-1">Hadiah</div>
            <div className="text-sm font-bold text-yellow-400">{formatRupiah(t.prize_pool)}</div>
          </div>
          <div>
            <div className="text-xs text-slate-500 mb-1">Format</div>
            <div className="text-sm font-bold leading-tight">{t.format.split(' ')[0]}</div>
          </div>
          <div>
            <div className="text-xs text-slate-500 mb-1">Daftar</div>
            <div className="text-sm font-bold">{formatRupiah(t.entry_fee)}</div>
          </div>
        </div>

        {/* Slot progress */}
        <div className="mt-3">
          <div className="flex justify-between text-xs mb-1.5">
            <span className="text-slate-500">Slot tersisa</span>
            <span className={slotsLeft <= 4 ? 'text-red-400 font-bold' : 'text-green-400 font-bold'}>
              {slotsLeft} / {t.max_teams}
            </span>
          </div>
          <div className="h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
            <div
              className="h-full bg-indigo-500 rounded-full transition-all"
              style={{ width: `${fillPct}%` }}
            />
          </div>
        </div>

        <Link
          href={`/tournament/${t.id}`}
          className="mt-4 w-full flex items-center justify-center bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold py-2.5 rounded-lg transition-colors duration-200"
        >
          Daftar Sekarang
        </Link>
      </div>
    </div>
  )
}

// ─── Testimonials ─────────────────────────────────────────────────────────────
const AVATAR_COLORS: Record<string, string> = {
  RA: 'bg-purple-900 text-purple-300',
  SD: 'bg-green-900 text-green-300',
  BP: 'bg-yellow-900 text-yellow-300',
  FN: 'bg-blue-900 text-blue-300',
  AR: 'bg-pink-900 text-pink-300',
  DS: 'bg-orange-900 text-orange-300',
  PW: 'bg-teal-900 text-teal-300',
  HK: 'bg-red-900 text-red-300',
  MF: 'bg-indigo-900 text-indigo-300',
  YP: 'bg-cyan-900 text-cyan-300',
}

function TestimonialCard({ t }: { t: Testimonial }) {
  const colorClass = AVATAR_COLORS[t.avatar] ?? 'bg-slate-800 text-slate-300'
  return (
    <div className="flex-shrink-0 w-72 bg-[#111118] border border-white/[0.06] rounded-2xl p-5 mx-2">
      {/* Stars */}
      <div className="flex gap-0.5 mb-3">
        {Array.from({ length: t.rating }).map((_, i) => (
          <svg key={i} width="13" height="13" viewBox="0 0 24 24" fill="#F5C842" className="flex-shrink-0">
            <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
          </svg>
        ))}
      </div>
      {/* Text */}
      <p className="text-sm text-slate-300 leading-relaxed mb-4">"{t.text}"</p>
      {/* Author */}
      <div className="flex items-center gap-3 pt-4 border-t border-white/[0.06]">
        <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-black flex-shrink-0 ${colorClass}`}>
          {t.avatar}
        </div>
        <div>
          <div className="text-sm font-bold leading-tight">{t.name}</div>
          <div className="text-xs text-slate-500 mt-0.5">{t.role} · {t.game}</div>
        </div>
      </div>
    </div>
  )
}

function TestimonialsSection() {
  // Duplikat untuk looping mulus
  const row1 = [...TESTIMONIALS_ROW1, ...TESTIMONIALS_ROW1]
  const row2 = [...TESTIMONIALS_ROW2, ...TESTIMONIALS_ROW2]

  return (
    <section className="py-24 overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 mb-12 text-center">
        <p className="text-xs font-bold uppercase tracking-widest text-indigo-400 mb-3">Testimoni</p>
        <h2 className="text-3xl md:text-4xl font-black tracking-tight">
          Dipercaya ribuan gamer<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-violet-300">
            di seluruh Indonesia.
          </span>
        </h2>
        <p className="mt-3 text-base text-slate-400 max-w-md mx-auto">
          Dari Sabang sampai Merauke, TO dan pemain sudah merasakan bedanya.
        </p>
      </div>

      {/* Row 1 — bergerak ke kiri */}
      <div className="relative mb-4">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#0A0A0F] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#0A0A0F] to-transparent z-10 pointer-events-none" />
        <div
          className="flex"
          style={{ animation: 'scroll-left 40s linear infinite' }}
        >
          {row1.map((t, i) => (
            <TestimonialCard key={`r1-${i}`} t={t} />
          ))}
        </div>
      </div>

      {/* Row 2 — bergerak ke kanan (berlawanan) */}
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#0A0A0F] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#0A0A0F] to-transparent z-10 pointer-events-none" />
        <div
          className="flex"
          style={{ animation: 'scroll-right 40s linear infinite' }}
        >
          {row2.map((t, i) => (
            <TestimonialCard key={`r2-${i}`} t={t} />
          ))}
        </div>
      </div>

      <style>{`
        @keyframes scroll-left {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes scroll-right {
          0%   { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
      `}</style>
    </section>
  )
}

// ─── Reseller CTA ─────────────────────────────────────────────────────────────
function ResellerSection() {
  return (
    <section id="reseller" className="px-6 pb-24">
      <div className="max-w-5xl mx-auto">
        <div className="relative bg-[#111118] border border-indigo-500/20 rounded-2xl px-8 md:px-12 py-12 overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Decorative */}
          <div className="absolute -right-10 -top-10 text-[180px] font-black text-indigo-600/[0.04] select-none pointer-events-none leading-none">
            Rp
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/[0.04] to-transparent pointer-events-none" />

          <div className="relative max-w-lg">
            <p className="text-xs font-bold uppercase tracking-widest text-indigo-400 mb-3">Program Reseller</p>
            <h2 className="text-3xl md:text-4xl font-black tracking-tight leading-tight mb-4">
              Cuan dari Rumah,{' '}
              <span className="text-indigo-400">Rp200 per Pendaftar.</span>
            </h2>
            <p className="text-slate-400 leading-relaxed">
              Jadi reseller Mabarin.id, promosiin turnamen ke komunitas kamu, dan dapat komisi setiap ada yang daftar lewat link-mu.
              Gak ada modal, gak ada risiko.
            </p>
          </div>

          <div className="relative flex-shrink-0">
            <Link
              href="/reseller"
              className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-8 py-4 rounded-xl transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-indigo-500/25 text-base"
            >
              Gabung Jadi Reseller →
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="border-t border-white/[0.06] px-6 py-8">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <Logo />
        <p className="text-xs text-slate-600">© 2025 Mabarin.id · Platform Turnamen E-Sports Indonesia</p>
        <ul className="flex gap-5 list-none">
          {[['Privasi', '/privacy'], ['Syarat & Ketentuan', '/terms'], ['Kontak', '/kontak']].map(([label, href]) => (
            <li key={href}>
              <Link href={href} className="text-xs text-slate-600 hover:text-slate-400 transition-colors">{label}</Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}

// ─── Shared Components ────────────────────────────────────────────────────────
function SectionHeader({
  label,
  title,
  sub,
  center = false,
}: {
  label: string
  title: React.ReactNode
  sub?: string
  center?: boolean
}) {
  return (
    <div className={center ? 'text-center' : ''}>
      <p className="text-xs font-bold uppercase tracking-widest text-indigo-400 mb-3">{label}</p>
      <h2 className="text-3xl md:text-4xl font-black tracking-tight leading-tight">{title}</h2>
      {sub && (
        <p className={`mt-3 text-base text-slate-400 leading-relaxed ${center ? 'max-w-xl mx-auto' : 'max-w-lg'}`}>
          {sub}
        </p>
      )}
    </div>
  )
}

// ─── SVG Icons (inline, tidak butuh lucide-react) ─────────────────────────────
function IconRocket() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/>
      <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/>
      <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/>
      <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>
    </svg>
  )
}

function IconSearch() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8"/>
      <path d="m21 21-4.35-4.35"/>
    </svg>
  )
}