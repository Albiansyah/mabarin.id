export default function BracketView({ matches }: { matches: any[] }) {
  return (
    <div className="flex flex-col gap-8 p-6 bg-slate-900 rounded-3xl text-white">
      <h3 className="text-xl font-bold border-b border-slate-700 pb-4">Bagan Turnamen (Round 1)</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {matches.map((match, idx) => (
          <div key={idx} className="bg-slate-800 border border-slate-700 rounded-xl overflow-hidden shadow-lg">
            <div className="p-1 bg-indigo-600 text-[10px] text-center font-bold uppercase tracking-widest">
              Match #{idx + 1}
            </div>
            <div className="p-4 space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-bold">{match.team1.team_name}</span>
                <span className="text-xs text-slate-400">VS</span>
                <span className="font-bold">{match.team2.team_name}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}