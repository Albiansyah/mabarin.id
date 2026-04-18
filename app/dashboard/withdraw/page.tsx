import { createClient } from '@/lib/supabase/server'
import { requestWithdrawal } from './actions'

export default async function WithdrawPage({ searchParams }: { searchParams: { success?: string, error?: string } }) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: profile } = await supabase.from('profiles').select('balance').eq('id', user?.id).single()
  const { data: history } = await supabase.from('withdrawals').select('*').eq('user_id', user?.id).order('created_at', { ascending: false })

  return (
    <div className="max-w-4xl mx-auto p-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Kolom Kiri: Form Request */}
        <div className="md:col-span-2 space-y-6">
          <div className="bg-white p-8 rounded-3xl border shadow-sm">
            <h2 className="text-2xl font-bold mb-6">Tarik Saldo</h2>
            <form action={requestWithdrawal} className="space-y-4">
              <div className="p-4 bg-slate-50 rounded-2xl mb-4 text-center">
                <p className="text-sm text-slate-500 font-medium">Saldo Tersedia</p>
                <h3 className="text-3xl font-black text-indigo-600">Rp {profile?.balance.toLocaleString('id-ID')}</h3>
              </div>

              <div className="grid grid-cols-1 gap-4">
                <input name="amount" type="number" placeholder="Nominal Penarikan" className="p-4 rounded-xl border outline-none focus:ring-2 focus:ring-indigo-500" required />
                <input name="bank_name" placeholder="Nama Bank (DANA, OVO, BCA, dll)" className="p-4 rounded-xl border outline-none focus:ring-2 focus:ring-indigo-500" required />
                <input name="account_number" placeholder="Nomor Rekening / HP" className="p-4 rounded-xl border outline-none focus:ring-2 focus:ring-indigo-500" required />
                <input name="account_holder" placeholder="Nama Pemilik Rekening" className="p-4 rounded-xl border outline-none focus:ring-2 focus:ring-indigo-500" required />
              </div>

              <button className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold hover:bg-indigo-600 transition shadow-lg">
                Ajukan Penarikan
              </button>
            </form>
            {searchParams.error && <p className="mt-4 text-red-500 text-center font-bold">{searchParams.error}</p>}
            {searchParams.success && <p className="mt-4 text-green-500 text-center font-bold">{searchParams.success}</p>}
          </div>
        </div>

        {/* Kolom Kanan: History */}
        <div className="space-y-6">
          <h3 className="text-lg font-bold">Riwayat Penarikan</h3>
          <div className="space-y-3">
            {history?.map((item) => (
              <div key={item.id} className="bg-white p-4 rounded-2xl border shadow-sm text-sm">
                <div className="flex justify-between items-center mb-1">
                  <span className="font-bold">Rp {item.amount.toLocaleString('id-ID')}</span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                    item.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                  }`}>
                    {item.status}
                  </span>
                </div>
                <p className="text-slate-400 text-[10px]">{new Date(item.created_at).toLocaleDateString('id-ID')}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}