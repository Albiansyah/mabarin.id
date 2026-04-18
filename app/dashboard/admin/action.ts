'use server'

import { createClient } from '../../../lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function createTournament(formData: FormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const { error } = await supabase.from('tournaments').insert([{
    admin_id: user.id,
    title: formData.get('title') as string,
    game_type: formData.get('game_type') as string,
    price_per_slot: Number(formData.get('price_per_slot')),
    max_slots: Number(formData.get('max_slots')),
    coordination_link: formData.get('coordination_link') as string,
    description: formData.get('description') as string,
  }])

  if (error) redirect('/dashboard/admin?error=Gagal posting turnamen. Coba cek koneksi lo.')

  revalidatePath('/dashboard/admin')
  redirect('/dashboard/admin?success=Turnamen lo udah tayang di Mabarin.id!')
}