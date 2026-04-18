import { createClient } from '@/lib/supabase/server'
import { processWithdrawal } from './actions'

export default async function AdminWithdrawalManager() {
  const supabase = await createClient()

  // Ambil semua request withdrawal, prioritaskan yang 'pending'
  const { data: withdrawals } = await supabase
    .from('withdrawals')
    .select('*, profiles(full_name, email)')
    .order('created_at', { ascending: false })

  return (
    <div className="p-10 bg-slate-50 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-black mb-2">Manajemen Penarikan Dana</h1>
        <p className="text-slate-500 mb-8">Proses permintaan pencairan uang dari TO dan Reseller.</p>

        <div className="bg-white rounded-3xl shadow-xl border overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-900 text-white text-sm uppercase tracking-widest">
              <tr>
                <th className="p-5">User / Email</th>
                <th className="p-5">Nominal</th>
                <th className="p-5">Tujuan Transfer</th>
                <th className="p-5">Status</th>
                <th className="p-5 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {withdrawals?.map((w) => (
                <tr key={w.id} className="hover:bg-slate-50 transition">
                  <td className="p-5">
                    <p className="font-bold text-slate-800">{w.profiles?.full_name || 'User'}</p>
                    <p className="text-xs text-slate-400">{w.profiles?.email}</p>
                  </td>
                  <td className="p-5 font-black text-indigo-600">
                    Rp {w.amount.toLocaleString('id-ID')}
                  </td>
                  <td className="p-5">
                    <p className="text-sm font-bold">{w.bank_name}</p>
                    <p className="text-sm">{w.account_number}</p>
                    <p className="text-[10px] text-slate-400 uppercase italic">an. {w.account_holder}</p>
                  </td>
                  <td className="p-5">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${
                      w.status === 'completed' ? 'bg-green-100 text-green-700' : 
                      w.status === 'rejected' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'
                    }`}>
                      {w.status}
                    </span>
                  </td>
                  <td className="p-5">
                    {w.status === 'pending' ? (
                      <div className="flex gap-2 justify-center">
                        <form action={async () => {
                          'use server'
                          await processWithdrawal(w.id, 'approve')
                        }}>
                          <button className="bg-emerald-500 text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-emerald-600 shadow-md shadow-emerald-100">
                            Selesai
                          </button>
                        </form>
                        <form action={async () => {
                          'use server'
                          await processWithdrawal(w.id, 'reject')
                        }}>
                          <button className="bg-rose-500 text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-rose-600 shadow-md shadow-rose-100">
                            Tolak
                          </button>
                        </form>
                      </div>
                    ) : (
                      <p className="text-center text-[10px] text-slate-300 font-medium italic">Telah Diproses</p>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {withdrawals?.length === 0 && (
            <div className="p-20 text-center text-slate-400 italic">Antrean kosong, aman bro!</div>
          )}
        </div>
      </div>
    </div>
  )
}