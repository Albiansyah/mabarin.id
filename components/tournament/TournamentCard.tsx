import Link from 'next/link'

interface TournamentProps {
  tournament: {
    id: string
    title: string
    game_type: string
    price_per_slot: number
    max_slots: number
    filled_slots: number
    banner_url?: string
  }
}

export default function TournamentCard({ tournament }: TournamentProps) {
  // Hitung persentase slot terisi
  const progress = (tournament.filled_slots / tournament.max_slots) * 100

  return (
    <Link href={`/tournaments/${tournament.id}`} className="group">
      <div className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
        {/* Banner Placeholder (Kalo lo blm pasang upload gambar) */}
        <div className="h-48 bg-slate-200 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          <div className="absolute top-4 left-4 bg-indigo-600 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest">
            {tournament.game_type}
          </div>
          <div className="absolute bottom-4 left-4 text-white">
            <p className="text-xs font-medium opacity-80 italic">Prize Pool Menanti</p>
          </div>
        </div>

        <div className="p-6">
          <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors">
            {tournament.title}
          </h3>
          
          <div className="flex justify-between items-center mb-4">
            <span className="text-lg font-black text-indigo-600">
              Rp {tournament.price_per_slot.toLocaleString('id-ID')}
            </span>
            <span className="text-xs font-bold text-slate-400">
              {tournament.filled_slots}/{tournament.max_slots} Slot
            </span>
          </div>

          {/* Slot Progress Bar */}
          <div className="w-full h-2 bg-slate-100 rounded-full mb-6 overflow-hidden">
            <div 
              className="h-full bg-indigo-500 rounded-full transition-all duration-500" 
              style={{ width: `${progress}%` }}
            ></div>
          </div>

          <button className="w-full py-3 bg-slate-900 text-white rounded-xl font-bold group-hover:bg-indigo-600 transition-colors">
            Lihat Detail
          </button>
        </div>
      </div>
    </Link>
  )
}