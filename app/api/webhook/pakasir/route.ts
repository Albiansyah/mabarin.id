import { createClient } from '@supabase/supabase-js'
import { NextResponse } from 'next/server'
import { sendWA } from '@/lib/wablas' // Pastikan file lib/wablas.ts sudah lo buat

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { order_id, status, amount } = body

    // 1. Validasi: Hanya proses jika status 'completed'
    if (status !== 'completed') {
      return NextResponse.json({ message: 'Status ignored' })
    }

    // 2. Tarik data lengkap (Join: Participant + Tournament + Player Profile)
    const { data: participant, error: fetchError } = await supabaseAdmin
      .from('participants')
      .select(`
        *,
        tournaments (*),
        profiles (*)
      `)
      .eq('order_id', order_id)
      .single()

    if (fetchError || !participant) {
      console.error('Data tidak ditemukan:', fetchError)
      return NextResponse.json({ error: 'Order ID not found' }, { status: 404 })
    }

    const { tournaments, profiles, team_name, player_id } = participant

    // 3. Update Status Pembayaran & Tambah Slot (RPC)
    await supabaseAdmin
      .from('participants')
      .update({ payment_status: 'paid' })
      .eq('order_id', order_id)

    await supabaseAdmin.rpc('increment_slot', { t_id: participant.tournament_id })

    // 4. LOGIC BAGI HASIL (REVENUE SHARE)
    // Asumsi: Fee platform Rp 1.000 sudah termasuk di 'amount'
    const adminShare = tournaments.price_per_slot
    let platformFee = 1000
    let resellerShare = 200 // Jatah reseller jika ada

    // Cek apakah player ini diajak oleh Reseller
    const { data: referral } = await supabaseAdmin
      .from('referrals')
      .select('reseller_id')
      .eq('referred_user_id', player_id)
      .single()

    // A. Update Saldo Admin (TO)
    const { data: adminProfile } = await supabaseAdmin
      .from('profiles')
      .select('balance, phone')
      .eq('id', tournaments.admin_id)
      .single()

    await supabaseAdmin
      .from('profiles')
      .update({ balance: (adminProfile?.balance || 0) + adminShare })
      .eq('id', tournaments.admin_id)

    // B. Update Saldo Reseller (Jika ada)
    if (referral) {
      const { data: resellerProfile } = await supabaseAdmin
        .from('profiles')
        .select('balance, phone')
        .eq('id', referral.reseller_id)
        .single()

      if (resellerProfile) {
        await supabaseAdmin
          .from('profiles')
          .update({ balance: (resellerProfile.balance || 0) + resellerShare })
          .eq('id', referral.reseller_id)

        // Kirim WA ke Reseller
        const msgReseller = `💸 *KOMISI MASUK!* \n\nHalo! User yang kamu ajak baru saja daftar di turnamen *${tournaments.title}*. \nKomisi *Rp ${resellerShare}* telah ditambahkan ke saldo kamu. \n\nTerus semangat promoin mabarin.id! 🚀`
        await sendWA(resellerProfile.phone, msgReseller)
      }
    }

    // 5. KIRIM NOTIFIKASI WHATSAPP VIA WABLAS

    // A. Ke Pemain (Kirim Link Grup WA)
    if (profiles.phone) {
      const msgPlayer = `🔥 *PEMBAYARAN BERHASIL!* \n\nHalo, tim *${team_name}*! Slot kamu di turnamen *${tournaments.title}* sudah aman.\n\nSilahkan gabung ke grup koordinasi: \n${tournaments.coordination_link}\n\nGood luck, have fun! 🎮`
      await sendWA(profiles.phone, msgPlayer)
    }

    // B. Ke Admin TO (Laporan Pendaftaran)
    if (adminProfile?.phone) {
      const msgAdmin = `💰 *ADA PENDAFTAR BARU!* \n\nTim *${team_name}* sukses membayar dan masuk ke turnamen *${tournaments.title}*. \nSaldo pendaftaran *Rp ${adminShare.toLocaleString('id-ID')}* telah masuk ke akun kamu. \n\nCek dashboard admin lo buat detailnya!`
      await sendWA(adminProfile.phone, msgAdmin)
    }

    return NextResponse.json({ message: 'Webhook Processed & Notified' })

  } catch (error) {
    console.error('Webhook Error:', error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}