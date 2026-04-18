import { createClient } from '@/lib/supabase/server'

export default async function ResellerDashboard() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  // Ambil data reseller
  const { data: reseller } = await supabase
    .from('resellers')
    .select('*')
    .eq('id', user?.id)
    .single()

  const refLink = `https://mabarin.id/login?ref=${reseller?.referral_code}`

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="bg-indigo-600 rounded-3xl p-8 text-white mb-8 shadow-xl">
        <p className="text-indigo-200 font-bold uppercase tracking-wider text-sm mb-2">Total Komisi</p>
        <h1 className="text-5xl font-black mb-6">Rp {reseller?.commission_balance.toLocaleString('id-ID')}</h1>
        
        <div className="bg-white/10 p-4 rounded-2xl flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex-1">
            <p className="text-xs text-indigo-100 mb-1">Link Referral Lo:</p>
            <code className="text-sm font-bold bg-white/20 px-2 py-1 rounded">{refLink}</code>
          </div>
          <button className="bg-white text-indigo-600 px-6 py-2 rounded-xl font-bold text-sm">Salin Link</button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white p-6 rounded-2xl border shadow-sm">
          <h4 className="text-slate-400 text-sm mb-1">Total Orang Diajak</h4>
          <p className="text-2xl font-black">{reseller?.total_referrals} User</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border shadow-sm">
          <h4 className="text-slate-400 text-sm mb-1">Status Akun</h4>
          <p className="text-2xl font-black text-green-500">Aktif</p>
        </div>
      </div>
    </div>
  )
}