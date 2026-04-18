'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function submitMatchReport(formData: FormData) {
  const supabase = await createClient()
  
  const tournamentId = formData.get('tournament_id') as string
  const matchId = formData.get('match_id') as string
  const score = formData.get('score') as string
  const file = formData.get('screenshot') as File

  // 1. Upload Screenshot ke Supabase Storage
  const fileName = `${tournamentId}/${matchId}-${Date.now()}.png`
  const { data: uploadData } = await supabase.storage
    .from('match-proofs')
    .upload(fileName, file)

  const proofUrl = uploadData?.path

  // 2. Simpan Laporan
  await supabase.from('match_reports').insert({
    tournament_id: tournamentId,
    match_id: matchId,
    score_reported: score,
    proof_url: proofUrl,
    reporter_id: (await supabase.auth.getUser()).data.user?.id
  })

  revalidatePath(`/tournaments/${tournamentId}`)
}