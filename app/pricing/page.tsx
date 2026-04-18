export default function PricingPage() {
  return (
    <div className="py-24 bg-slate-50 min-h-screen">
      <div className="container mx-auto px-6 text-center mb-16">
        <h1 className="text-5xl font-black text-slate-900 mb-4 tracking-tight">Pilih Paket TO Kamu</h1>
        <p className="text-slate-500 font-medium text-lg">Tingkatkan kredibilitas turnamen lo dengan fitur Pro.</p>
      </div>

      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl">
        {/* FREE PLAN */}
        <div className="bg-white p-10 rounded-[40px] border-2 border-transparent shadow-sm flex flex-col">
          <h3 className="text-2xl font-bold mb-2">Newbie TO</h3>
          <p className="text-slate-400 mb-6 font-medium">Cocok buat turnamen iseng.</p>
          <div className="text-4xl font-black mb-8">Rp 0 <span className="text-lg text-slate-400">/bulan</span></div>
          
          <ul className="space-y-4 mb-10 flex-1">
            <li className="flex items-center gap-3 text-slate-600 font-medium">✅ Auto-Payment Pakasir</li>
            <li className="flex items-center gap-3 text-slate-600 font-medium">✅ Auto-Bracket Generator</li>
            <li className="flex items-center gap-3 text-slate-600 font-medium">❌ Potongan Fee Rp 1.000/player</li>
            <li className="flex items-center gap-3 text-slate-400 font-medium line-through">❌ Verified Badge</li>
          </ul>

          <button className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 transition">
            Pilih Paket Gratis
          </button>
        </div>

        {/* PRO PLAN */}
        <div className="bg-white p-10 rounded-[40px] border-2 border-indigo-500 shadow-2xl shadow-indigo-100 flex flex-col relative overflow-hidden">
          <div className="absolute top-8 right-[-35px] bg-indigo-600 text-white px-10 py-1 rotate-45 font-bold text-xs">BEST VALUE</div>
          <h3 className="text-2xl font-bold mb-2 text-indigo-600">Pro Organizer</h3>
          <p className="text-slate-400 mb-6 font-medium">Untuk komunitas e-sports serius.</p>
          <div className="text-4xl font-black mb-8">Rp 99.000 <span className="text-lg text-slate-400">/bulan</span></div>
          
          <ul className="space-y-4 mb-10 flex-1">
            <li className="flex items-center gap-3 text-slate-600 font-medium">✅ Semua fitur Newbie</li>
            <li className="flex items-center gap-3 text-slate-600 font-medium">✅ <span className="text-indigo-600 font-bold">Potongan Fee Rp 500/player</span></li>
            <li className="flex items-center gap-3 text-slate-600 font-medium">✅ <span className="text-indigo-600 font-bold font-bold">Verified Badge</span></li>
            <li className="flex items-center gap-3 text-slate-600 font-medium">✅ Custom Banner Turnamen</li>
          </ul>

          <button className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 shadow-lg shadow-indigo-100 transition">
            Berlangganan Sekarang
          </button>
        </div>
      </div>
    </div>
  )
}