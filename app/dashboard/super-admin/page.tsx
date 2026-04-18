import { createClient } from '@/lib/supabase/server'
import { Users, Trophy, DollarSign, AlertCircle, ShieldCheck } from 'lucide-react'
import Link from 'next/link'

export default async function SuperAdminDashboard() {
  const supabase = await createClient()

  // Ambil data dari View yang kita buat
  const { data: stats } = await supabase.from('super_admin_stats').select('*').single()
  
  // Ambil 5 user terbaru
  const { data: recentUsers } = await supabase
    .from('profiles')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(5)

  // Ambil keluhan pemain yang belum diproses
  const { data: complaints } = await supabase
    .from('admin_complaints')
    .select('*, profiles(full_name), tournaments(title)')
    .eq('status', 'reviewing')

  return (
    <div className="p-8 bg-slate-50 min-h-screen space-y-8">
      <header>
        <h1 className="text-4xl font-black text-slate-900">Owner Command Center</h1>
        <p className="text-slate-500 font-medium">Pantau pertumbuhan dan cuan mabarin.id hari ini.</p>
      </header>

      {/* Grid Statistik Utama */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total User" value={stats?.total_users || 0} icon={<Users />} color="bg-blue-500" />
        <StatCard title="Turnamen Aktif" value={stats?.active_tournaments || 0} icon={<Trophy />} color="bg-purple-500" />
        <StatCard title="Profit Owner" value={`Rp ${stats?.total_owner_profit?.toLocaleString()}`} icon={<DollarSign />} color="bg-emerald-500" />
        <StatCard title="Laporan Pending" value={complaints?.length || 0} icon={<AlertCircle />} color="bg-rose-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Kolom Kiri: Manajemen User */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-[32px] p-8 shadow-sm border border-slate-100">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold">User Terbaru</h2>
              <Link href="/super-admin/users" className="text-indigo-600 text-sm font-bold">Lihat Semua</Link>
            </div>
            <div className="divide-y">
              {recentUsers?.map((user) => (
                <div key={user.id} className="py-4 flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center font-bold text-slate-400 uppercase">
                      {user.full_name?.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-slate-800">{user.full_name}</p>
                      <p className="text-xs text-slate-400 uppercase tracking-widest">{user.role}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                     <button className="px-4 py-1.5 bg-slate-100 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-200">Manage</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Kolom Kanan: Pusat Laporan Keamanan */}
        <div className="space-y-6">
          <div className="bg-slate-900 rounded-[32px] p-8 text-white shadow-xl">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <ShieldCheck className="text-emerald-400" /> Laporan Fraud
            </h2>
            <div className="space-y-4">
              {complaints && complaints.length > 0 ? complaints.map((c) => (
                <div key={c.id} className="bg-white/5 border border-white/10 p-4 rounded-2xl">
                  <p className="text-xs font-bold text-rose-400 mb-1">DILAPORKAN: {c.tournaments?.title}</p>
                  <p className="text-sm text-slate-300 italic mb-3">"{c.reason}"</p>
                  <Link href={`/super-admin/dispute/${c.id}`} className="block text-center bg-white text-slate-900 text-xs py-2 rounded-lg font-bold">
                    Investigasi
                  </Link>
                </div>
              )) : (
                <p className="text-slate-500 text-center py-4 italic">Semua aman, nggak ada laporan.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function StatCard({ title, value, icon, color }: any) {
  return (
    <div className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm flex items-center gap-5">
      <div className={`${color} p-4 rounded-2xl text-white`}>
        {icon}
      </div>
      <div>
        <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">{title}</p>
        <p className="text-2xl font-black text-slate-900">{value}</p>
      </div>
    </div>
  )
}