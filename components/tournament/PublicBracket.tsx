export default function PublicBracket({ bracketData }: any) {
  if (!bracketData) return null

  return (
    <div className="bg-slate-900 p-10 rounded-[40px] text-white">
      <h2 className="text-2xl font-black mb-10 text-center">Bagan Pertandingan</h2>
      <div className="flex gap-12 overflow-x-auto pb-6">
        {bracketData.rounds.map((round: any) => (
          <div key={round.round_number} className="flex flex-col gap-6 min-w-[200px]">
            <p className="text-center font-bold text-indigo-400 uppercase tracking-widest text-xs">{round.title}</p>
            {round.matches.map((m: any) => (
              <div key={m.match_id} className="relative">
                <div className="bg-slate-800 rounded-xl border border-slate-700 p-4 space-y-3">
                  <div className={`flex justify-between ${m.winner_id === m.team1.id ? 'text-indigo-400 font-bold' : 'text-slate-400'}`}>
                    <span>{m.team1.team_name}</span>
                  </div>
                  <div className="h-[1px] bg-slate-700 w-full"></div>
                  <div className={`flex justify-between ${m.winner_id === m.team2.id ? 'text-indigo-400 font-bold' : 'text-slate-400'}`}>
                    <span>{m.team2.team_name}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}