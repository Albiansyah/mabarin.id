'use client'
import { updateMatchWinner } from './actions' // Kita buat di bawah

export default function AdminBracketEditor({ tournamentId, bracketData }: any) {
  if (!bracketData) return <p className="text-center p-10 text-slate-400">Bracket belum dibuat.</p>

  return (
    <div className="space-y-12 overflow-x-auto p-6">
      {bracketData.rounds.map((round: any, rIdx: number) => (
        <div key={rIdx} className="min-w-[300px]">
          <h3 className="text-lg font-bold mb-6 text-indigo-600">{round.title}</h3>
          <div className="grid gap-6">
            {round.matches.map((match: any) => (
              <div key={match.match_id} className="bg-white border rounded-2xl shadow-sm overflow-hidden w-64">
                {/* Team 1 */}
                <button 
                  onClick={() => updateMatchWinner(tournamentId, match.match_id, match.team1.id)}
                  className={`w-full p-4 text-left border-b hover:bg-slate-50 flex justify-between ${match.winner_id === match.team1.id ? 'bg-green-50 text-green-700' : ''}`}
                >
                  <span className="font-bold truncate">{match.team1.team_name}</span>
                  {match.winner_id === match.team1.id && <span>🏆</span>}
                </button>
                {/* Team 2 */}
                <button 
                  onClick={() => updateMatchWinner(tournamentId, match.match_id, match.team2.id)}
                  className={`w-full p-4 text-left hover:bg-slate-50 flex justify-between ${match.winner_id === match.team2.id ? 'bg-green-50 text-green-700' : ''}`}
                >
                  <span className="font-bold truncate">{match.team2.team_name}</span>
                  {match.winner_id === match.team2.id && <span>🏆</span>}
                </button>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}