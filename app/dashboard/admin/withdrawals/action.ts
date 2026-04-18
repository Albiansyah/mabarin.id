'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { sendWA } from '@/lib/wablas' // Pastikan helper ini sudah ada di lib/wablas.ts

/**
 * Fungsi untuk memproses penarikan dana oleh Super Admin (Owner)
 * @param id - ID dari baris tabel withdrawals
 * @param action - 'approve' untuk menyelesaikan, 'reject' untuk menolak & refund
 */
export async function processWithdrawal(id: string, action: 'approve' | 'reject') {
  const supabase = await createClient()

  // 1. Ambil detail penarikan beserta data profil user (saldo & nomor HP)
  const { data: withdraw, error: fetchError } = await supabase
    .from('withdrawals')
    .select(`
      *,
      profiles (
        balance,
        phone,
        full_name
      )
    `)
    .eq('id', id)
    .single()

  if (fetchError || !withdraw) {
    return { error: 'Data penarikan tidak ditemukan.' }
  }

  const userPhone = withdraw.profiles?.phone
  const amountFormatted = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(withdraw.amount)

  try {
    if (action === 'approve') {
      // --- LOGIC APPROVE ---
      // 2. Ubah status menjadi 'completed'
      const { error: updateError } = await supabase
        .from('withdrawals')
        .update({ status: 'completed' })
        .eq('id', id)

      if (updateError) throw new Error('Gagal update status approve')

      // 3. Kirim Notifikasi WA Sukses via Wablas
      if (userPhone) {
        const msgSuccess = `💸 *DANA SUDAH CAIR!* \n\nHalo *${withdraw.profiles.full_name}*, permintaan penarikan dana kamu sebesar *${amountFormatted}* telah sukses diproses dan ditransfer ke rekening tujuan.\n\nSilahkan cek saldo kamu ya. Makasih udah pake *mabarin.id*! 🚀`
        await sendWA(userPhone, msgSuccess)
      }

    } else {
      // --- LOGIC REJECT ---
      // 4. Hitung balik saldo (Refund)
      const currentBalance = Number(withdraw.profiles.balance || 0)
      const refundAmount = Number(withdraw.amount)

      // 5. Kembalikan saldo ke user
      const { error: refundError } = await supabase
        .from('profiles')
        .update({ balance: currentBalance + refundAmount })
        .eq('id', withdraw.user_id)

      if (refundError) throw new Error('Gagal refund saldo user')

      // 6. Ubah status menjadi 'rejected'
      const { error: statusError } = await supabase
        .from('withdrawals')
        .update({ status: 'rejected' })
        .eq('id', id)

      if (statusError) throw new Error('Gagal update status reject')

      // 7. Kirim Notifikasi WA Penolakan via Wablas
      if (userPhone) {
        const msgReject = `❌ *PENARIKAN DITOLAK* \n\nHalo *${withdraw.profiles.full_name}*, maaf permintaan penarikan dana kamu sebesar *${amountFormatted}* tidak dapat kami proses.\n\n*Saldo telah dikembalikan* ke akun mabarin.id kamu. Silahkan cek kembali data rekening atau hubungi Admin jika ada kendala.`
        await sendWA(userPhone, msgReject)
      }
    }

    // 8. Revalidate agar tampilan Dashboard Admin & User langsung update
    revalidatePath('/dashboard/admin/withdrawals')
    revalidatePath('/dashboard/withdraw') // Halaman riwayat user
    
    return { success: true }

  } catch (error: any) {
    console.error('Withdrawal Process Error:', error)
    return { error: error.message || 'Terjadi kesalahan sistem.' }
  }
}