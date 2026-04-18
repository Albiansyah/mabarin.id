import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  const supabase = await createClient()
  const formData = await request.formData()
  
  const tournament_id = formData.get('tournament_id') as string
  const team_name = formData.get('team_name') as string
  const game_id = formData.get('game_id') as string

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  // 1. Ambil info harga turnamen
  const { data: tournament } = await supabase
    .from('tournaments')
    .select('price_per_slot')
    .eq('id', tournament_id)
    .single()

  if (!tournament) return NextResponse.json({ error: 'Tournament not found' }, { status: 404 })

  // 2. Buat ID Transaksi Unik
  const orderId = `MBR-${Date.now()}`
  const amount = tournament.price_per_slot + 1000 // Biaya turnamen + Service Fee lo

  // 3. Simpan data participant dengan status PENDING
  await supabase.from('participants').insert({
    tournament_id,
    player_id: user.id,
    team_name,
    game_id,
    payment_status: 'pending',
    order_id: orderId
  })

  // 4. Generate URL Pakasir (Metode B)
  const slug = process.env.PAKASIR_SLUG
  const redirectUrl = `${request.headers.get('origin')}/tournaments/${tournament_id}`
  
  // URL: https://app.pakasir.com/pay/{slug}/{amount}?order_id={order_id}&redirect={url}
  const pakasirUrl = `https://app.pakasir.com/pay/${slug}/${amount}?order_id=${orderId}&redirect=${encodeURIComponent(redirectUrl)}&qris_only=1`

  return NextResponse.redirect(pakasirUrl, 303)
}