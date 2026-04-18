'use server'

import { createClient } from '../../lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

/**
 * LOGIC LOGIN
 */
export async function login(formData: FormData) {
  const supabase = await createClient()
  const email    = formData.get('email')    as string
  const password = formData.get('password') as string

  // 1. Sign In ke Supabase Auth
  const { data, error } = await supabase.auth.signInWithPassword({ 
    email, 
    password 
  })

  if (error) {
    const msg = translateAuthError(error.message)
    // Gunakan return redirect untuk menghentikan eksekusi
    return redirect(`/login?message=${encodeURIComponent(msg)}`)
  }

  // 2. Ambil Role dari tabel profiles untuk menentukan arah dashboard
  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', data.user.id)
    .single()

  revalidatePath('/', 'layout')

  // 3. Redirect berdasarkan Role
  if (profile?.role === 'admin') {
    redirect('/dashboard/admin')
  } else if (profile?.role === 'reseller') {
    redirect('/dashboard/reseller')
  } else {
    redirect('/dashboard/player')
  }
}

/**
 * LOGIC SIGNUP
 */
export async function signup(formData: FormData) {
  const supabase = await createClient()

  const full_name = formData.get('full_name') as string
  const email     = formData.get('email')     as string
  const phone     = formData.get('phone')     as string
  const password  = formData.get('password')  as string
  const role      = (formData.get('role') as string) ?? 'player'
  const ref_code  = formData.get('ref_code')  as string | null

  // 1. Daftarkan user ke Supabase Auth
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      // Simpan data tambahan di metadata auth
      data: { full_name, phone, role },
    },
  })

  if (error) {
    const msg = translateAuthError(error.message)
    return redirect(`/signup?message=${encodeURIComponent(msg)}`)
  }

  const userId = data.user?.id

  if (userId) {
    // 2. Simpan data lengkap ke tabel public.profiles
    const { error: profileError } = await supabase.from('profiles').upsert({
      id: userId,
      email,
      full_name,
      phone,
      role,
      balance: 0, // Inisialisasi saldo 0
      created_at: new Date().toISOString(),
    })

    if (profileError) {
      console.error("Error creating profile:", profileError.message)
    }

    // 3. Handle Referral (Jika pendaftar menggunakan link reseller)
    if (ref_code) {
      const { data: reseller } = await supabase
        .from('resellers')
        .select('id')
        .eq('referral_code', ref_code)
        .single()

      if (reseller) {
        await supabase.from('referrals').insert({
          reseller_id: reseller.id,
          referred_user_id: userId,
        })
      }
    }
  }

  // Redirect ke login dengan instruksi verifikasi email
  redirect('/login?message=Akun berhasil dibuat! Silakan cek email kamu untuk verifikasi sebelum login.')
}

/**
 * LOGIC LOGOUT
 */
export async function logout() {
  const supabase = await createClient()
  await supabase.auth.signOut()
  
  revalidatePath('/', 'layout')
  redirect('/login')
}

/**
 * HELPER: TERJEMAHAN ERROR AUTH
 */
function translateAuthError(msg: string): string {
  const lowMsg = msg.toLowerCase()
  if (lowMsg.includes('invalid login credentials')) return 'Email atau password salah, bro.'
  if (lowMsg.includes('email not confirmed'))       return 'Email lo belum diverifikasi. Cek inbox ya!'
  if (lowMsg.includes('user already registered'))   return 'Email ini sudah terdaftar. Langsung login aja.'
  if (lowMsg.includes('password should be at least')) return 'Password minimal harus 6 karakter.'
  if (lowMsg.includes('rate limit'))                return 'Sabar, lo terlalu cepet kliknya. Tunggu sebentar.'
  return msg
}