import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import Link from 'next/link'

export default async function TournamentDetailPage({ params }: { params: { id: string } }) {
  const supabase = await createClient()

  // 1. Ambil data turnamen berdasarkan ID
  const { data: tournament } = await supabase
    .from('tournaments')
    .select('*')
    .eq('id', params.id)
    .single()

  if (!tournament) notFound()

  // 2. Cek apakah user sudah login
  const { data: { user } } = await supabase.auth.getUser()

  // 3. Cek apakah user sudah daftar & bayar di turnamen ini
  let participation = null
  if (user) {
    const { data: p } = await supabase
      .from('participants')
      .select('*')
      .eq('tournament_id', tournament.id)
      .eq('player_id', user.id)
      .single()
    participation = p
  }

  const isPaid = participation?.payment_status === 'paid'
  const isPending = participation?.payment_status === 'pending'
  const progress = (tournament.filled_slots / tournament.max_slots) * 100

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Header / Banner */}
      <div className="h-64 bg-indigo-900 relative">
        <div className="absolute inset-0 bg-gradient-to-t from-slate-50 to-transparent"></div>
        <div className="max-w-5xl mx-auto px-6 h-full flex items-end pb-8">
          <div className="bg-white p-2 rounded-2xl shadow-lg mb-[-20px] z-10">
             <div className="w-24 h-24 bg-indigo-100 rounded-xl flex items-center justify-center text-4xl">
               {tournament.game_type === 'MLBB' ? '🎮' : '🔫'}
             </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-3 gap-8 mt-12">
        {/* Kolom Kiri: Detail & Rules */}
        <div className="lg:col-span-2 space-y-8">
          <div>
            <h1 className="text-4xl font-black text-slate-900 mb-2">{tournament.title}</h1>
            <div className="flex items-center gap-3">
              <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                {tournament.game_type}
              </span>
              <span className="text-slate-400 text-sm font-medium">Diposting oleh Admin</span>
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
            <h2 className="text-xl font-bold mb-4">Deskripsi & Peraturan</h2>
            <div className="prose prose-slate max-w-none text-slate-600 whitespace-pre-wrap">
              {tournament.description || "Belum ada deskripsi tambahan dari penyelenggara."}
            </div>
          </div>

          {/* SECRET AREA: Link Koordinasi */}
          {isPaid ? (
            <div className="bg-emerald-50 border-2 border-emerald-200 p-8 rounded-3xl animate-in zoom-in duration-300">
              <h3 className="text-emerald-800 text-xl font-bold mb-2">✅ Kamu Sudah Terdaftar!</h3>
              <p className="text-emerald-600 mb-6">Silahkan bergabung ke grup koordinasi untuk info match dan update bracket.</p>
              <a 
                href={tournament.coordination_link} 
                target="_blank"
                className="inline-flex items-center gap-2 bg-emerald-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-emerald-700 transition shadow-lg shadow-emerald-200"
              >
                Gabung Grup WhatsApp / Discord
              </a>
            </div>
          ) : isPending ? (
            <div className="bg-amber-50 border-2 border-amber-200 p-8 rounded-3xl">
              <h3 className="text-amber-800 text-xl font-bold mb-2">Menunggu Pembayaran</h3>
              <p className="text-amber-600">Selesaikan pembayaran untuk melihat link koordinasi dan mengamankan slot.</p>
            </div>
          ) : null}
        </div>

        {/* Kolom Kanan: Pendaftaran & Status */}
        <div className="space-y-6">
          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-xl sticky top-8">
            <div className="mb-6">
              <p className="text-slate-400 text-sm font-bold uppercase tracking-widest mb-1">Biaya Daftar</p>
              <h3 className="text-3xl font-black text-indigo-600">
                Rp {tournament.price_per_slot.toLocaleString('id-ID')}
              </h3>
            </div>

            <div className="mb-8">
              <div className="flex justify-between text-sm mb-2">
                <span className="font-bold">Slot Terisi</span>
                <span className="text-slate-400">{tournament.filled_slots} / {tournament.max_slots}</span>
              </div>
              <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-indigo-500 rounded-full transition-all duration-1000"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>

            {!user ? (
              <Link href="/login" className="block w-full text-center bg-slate-900 text-white py-4 rounded-2xl font-bold hover:bg-slate-800 transition">
                Login untuk Daftar
              </Link>
            ) : !participation ? (
              <form action="/api/register-tournament" method="POST" className="space-y-4">
                <input type="hidden" name="tournament_id" value={tournament.id} />
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 ml-1 uppercase">Nama Tim / Nickname</label>
                  <input name="team_name" className="w-full p-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Masukkan nama tim" required />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 ml-1 uppercase">Game ID & Server</label>
                  <input name="game_id" className="w-full p-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Contoh: 12345678 (2012)" required />
                </div>
                <button type="submit" className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold hover:bg-indigo-700 transition shadow-lg shadow-indigo-100">
                  Daftar & Bayar Sekarang
                </button>
              </form>
            ) : (
              <div className="text-center py-4 px-6 bg-slate-100 rounded-2xl text-slate-500 font-bold">
                Status: {participation.payment_status.toUpperCase()}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}