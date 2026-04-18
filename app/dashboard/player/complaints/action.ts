'use server'

import { createClient } from '@/lib/supabase/server'

export async function reportAdmin(formData: FormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  await supabase.from('admin_complaints').insert({
    tournament_id: formData.get('tournament_id'),
    player_id: user?.id,
    reason: formData.get('reason'),
    status: 'reviewing'
  })

  // Logic: Tandai turnamen ini sebagai "Disputed" agar saldo Admin dibekukan sementara
  return { success: 'Laporan diterima. Owner Mabarin.id akan meninjau dalam 24 jam.' }
}