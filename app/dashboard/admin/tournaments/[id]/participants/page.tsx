import { createClient } from '@/lib/supabase/server'

export default async function ParticipantsPage({ params }: { params: { id: string } }) {
  const supabase = await createClient()

  // Ambil data peserta yang ikut turnamen ini
  const { data: participants } = await supabase
    .from('participants')
    .select('*')
    .eq('tournament_id', params.id)
    .order('created_at', { ascending: false })

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Daftar Peserta</h1>
      
      <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b">
            <tr>
              <th className="p-4 font-bold">Nama Tim</th>
              <th className="p-4 font-bold">Game ID</th>
              <th className="p-4 font-bold">Status</th>
              <th className="p-4 font-bold">Waktu Daftar</th>
            </tr>
          </thead>
          <tbody>
            {participants?.map((p) => (
              <tr key={p.id} className="border-b last:border-0">
                <td className="p-4 font-medium">{p.team_name}</td>
                <td className="p-4 text-slate-500">{p.game_id}</td>
                <td className="p-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    p.payment_status === 'paid' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                  }`}>
                    {p.payment_status.toUpperCase()}
                  </span>
                </td>
                <td className="p-4 text-sm text-slate-400">
                  {new Date(p.created_at).toLocaleDateString('id-ID')}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {participants?.length === 0 && (
          <p className="p-10 text-center text-slate-400">Belum ada peserta yang daftar, bro.</p>
        )}
      </div>
    </div>
  )
}