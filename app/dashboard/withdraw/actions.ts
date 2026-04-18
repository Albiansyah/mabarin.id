'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function requestWithdrawal(formData: FormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const amount = Number(formData.get('amount'))
  const bank_name = formData.get('bank_name') as string
  const account_number = formData.get('account_number') as string
  const account_holder = formData.get('account_holder') as string

  // 1. Ambil saldo user saat ini
  const { data: profile } = await supabase
    .from('profiles')
    .select('balance')
    .eq('id', user.id)
    .single()

  if (!profile || profile.balance < amount) {
    redirect('/dashboard/withdraw?error=Saldo tidak cukup, bro.')
  }

  // 2. Buat record penarikan
  const { error: withdrawError } = await supabase.from('withdrawals').insert({
    user_id: user.id,
    amount,
    bank_name,
    account_number,
    account_holder,
    status: 'pending'
  })

  if (withdrawError) redirect('/dashboard/withdraw?error=Gagal buat request')

  // 3. Potong saldo user sementara (Escrow)
  await supabase
    .from('profiles')
    .update({ balance: profile.balance - amount })
    .eq('id', user.id)

  revalidatePath('/dashboard/withdraw')
  redirect('/dashboard/withdraw?success=Permintaan penarikan dikirim! Tunggu proses admin ya.')
}