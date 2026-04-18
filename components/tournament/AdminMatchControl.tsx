export default function AdminMatchControl({ match, reports }: any) {
  return (
    <div className="p-4 bg-white border rounded-2xl space-y-3">
      <p className="text-xs font-bold text-slate-400 uppercase">Match Control</p>
      
      {/* OPSI 1: Laporan dari Player (Jika ada) */}
      {reports && reports.length > 0 ? (
        <div className="bg-indigo-50 p-3 rounded-xl border border-indigo-100">
          <p className="text-[10px] font-bold text-indigo-600 mb-2">LAPORAN MASUK</p>
          <a href={reports[0].proof_url} target="_blank" className="text-xs underline text-indigo-500">Lihat Bukti SS</a>
          <button className="w-full mt-2 bg-indigo-600 text-white text-xs py-2 rounded-lg font-bold">
            Approve & Update Bracket
          </button>
        </div>
      ) : (
        <p className="text-[10px] text-slate-400 italic">Belum ada laporan pemain.</p>
      )}

      {/* OPSI 2: Update Manual (WhatsApp Style) */}
      <div className="pt-2 border-t">
        <p className="text-[10px] font-bold text-slate-500 mb-2">UPDATE MANUAL</p>
        <div className="flex gap-2">
          <button className="flex-1 bg-slate-100 text-[10px] py-2 rounded-lg font-bold hover:bg-slate-200">
            Tim A Menang
          </button>
          <button className="flex-1 bg-slate-100 text-[10px] py-2 rounded-lg font-bold hover:bg-slate-200">
            Tim B Menang
          </button>
        </div>
      </div>
    </div>
  )
}