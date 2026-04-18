'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function updateUserRole(userId: string, newRole: 'admin' | 'reseller' | 'player') {
  const supabase = await createClient()

  const { error } = await supabase
    .from('profiles')
    .update({ role: newRole })
    .eq('id', userId)

  // Kalau dipromosikan jadi Reseller, buatkan data di tabel resellers
  if (newRole === 'reseller') {
    const refCode = Math.random().toString(36).substring(2, 8).toUpperCase()
    await supabase.from('resellers').upsert({
      id: userId,
      referral_code: refCode
    })
  }

  revalidatePath('/super-admin')
  return { success: true }
}