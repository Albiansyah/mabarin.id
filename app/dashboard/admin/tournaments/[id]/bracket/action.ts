'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'


export async function initializeBracket(tournamentId: string) {
  const supabase = await createClient()

  // 1. Ambil semua peserta yang sudah BAYAR (PAID)
  const { data: participants, error: fetchError } = await supabase
    .from('participants')
    .select('id, team_name')
    .eq('tournament_id', tournamentId)
    .eq('payment_status', 'paid')

  if (fetchError || !participants || participants.length < 2) {
    return { error: 'Minimal butuh 2 peserta yang sudah lunas bayar.' }
  }

  // 2. Acak Urutan Peserta (Shuffle) biar adil
  const shuffled = [...participants].sort(() => Math.random() - 0.5)

  // 3. Tentukan Ukuran Bracket (Power of 2: 2, 4, 8, 16, 32, dst)
  // Peserta yang tidak punya lawan otomatis dapet BYE
  const bracketSize = Math.pow(2, Math.ceil(Math.log2(shuffled.length)))
  
  // 4. Buat Match Ronde 1
  const matches = []
  for (let i = 0; i < bracketSize; i += 2) {
    const team1 = shuffled[i] || { id: 'bye', team_name: 'BYE' }
    const team2 = shuffled[i + 1] || { id: 'bye', team_name: 'BYE' }

    matches.push({
      match_id: `r1-m${i / 2}`,
      team1: team1,
      team2: team2,
      // Jika lawan adalah BYE, maka team1 otomatis jadi winner_id
      winner_id: team2.id === 'bye' ? team1.id : null 
    })
  }

  const bracketData = {
    rounds: [
      { round_number: 1, title: 'Round 1', matches: matches }
    ]
  }

  // 5. Simpan ke database & tutup pendaftaran
  const { error: updateError } = await supabase
    .from('tournaments')
    .update({ 
      bracket_data: bracketData, 
      status: 'closed' 
    })
    .eq('id', tournamentId)

  if (updateError) return { error: 'Gagal menyimpan bagan turnamen.' }

  revalidatePath(`/tournaments/${tournamentId}`)
  revalidatePath(`/dashboard/admin/tournaments/${tournamentId}/bracket`)
  
  return { success: true }
}

/**
 * Fungsi untuk menentukan pemenang dalam sebuah match
 * dan mengupdate data di JSON bracket_data
 */
export async function updateMatchWinner(tournamentId: string, matchId: string, winnerId: string) {
  const supabase = await createClient()

  // 1. Tarik data bracket saat ini
  const { data: tournament, error: fetchError } = await supabase
    .from('tournaments')
    .select('bracket_data')
    .eq('id', tournamentId)
    .single()

  if (fetchError || !tournament) return { error: 'Data turnamen tidak ditemukan.' }

  let bracket = tournament.bracket_data
  
  // 2. Cari match berdasarkan matchId dan update winner_id-nya
  // Logic ini mengasumsikan kita sedang memproses Round 1
  if (bracket && bracket.rounds) {
    bracket.rounds[0].matches = bracket.rounds[0].matches.map((m: any) => 
      m.match_id === matchId ? { ...m, winner_id: winnerId } : m
    )

    // 3. Simpan kembali data bracket yang sudah diupdate ke database
    const { error: updateError } = await supabase
      .from('tournaments')
      .update({ bracket_data: bracket })
      .eq('id', tournamentId)

    if (updateError) return { error: 'Gagal mengupdate pemenang match.' }
  }

  // 4. Refresh tampilan supaya perubahan langsung kelihatan di sisi pemain
  revalidatePath(`/tournaments/${tournamentId}`)
  revalidatePath(`/dashboard/admin/tournaments/${tournamentId}/bracket`)

  return { success: true }
}