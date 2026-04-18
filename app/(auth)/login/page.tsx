'use client'

import Link from 'next/link'
import { login } from '../action'
import { Mail, Lock, ChevronLeft, ArrowRight } from 'lucide-react'
import { useState } from 'react'

export default function LoginPage({
  searchParams,
}: {
  searchParams: { message?: string; ref?: string }
}) {
  const [focused, setFocused] = useState<string | null>(null)
  const f = (name: string) => ({
    onFocus: () => setFocused(name),
    onBlur: () => setFocused(null),
  })

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Space+Grotesk:wght@500;600;700&family=DM+Sans:wght@400;500&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .p {
          font-family: 'DM Sans', sans-serif;
          background: #07070d;
          height: 100svh;
          display: flex;
          overflow: hidden;
        }

        /* ─── LEFT DECORATIVE PANEL ─── */
        .lp {
          display: none;
          width: 42%;
          flex-shrink: 0;
          flex-direction: column;
          justify-content: space-between;
          background: #0b0b14;
          border-right: 1px solid rgba(255,255,255,0.05);
          padding: 40px 48px;
          position: relative;
          overflow: hidden;
        }
        @media (min-width: 860px) { .lp { display: flex; } }

        .lp-grid {
          position: absolute; inset: 0; pointer-events: none;
          background-image:
            linear-gradient(rgba(99,102,241,0.07) 1px, transparent 1px),
            linear-gradient(90deg, rgba(99,102,241,0.07) 1px, transparent 1px);
          background-size: 52px 52px;
        }
        .lp-glow {
          position: absolute; pointer-events: none;
          width: 420px; height: 420px;
          background: radial-gradient(circle, rgba(99,102,241,0.13) 0%, transparent 70%);
          top: 50%; left: 50%; transform: translate(-50%, -50%);
        }
        .lp-tl {
          position: absolute; top: 32px; left: 32px;
          width: 52px; height: 52px;
          border-top: 2px solid rgba(99,102,241,0.4);
          border-left: 2px solid rgba(99,102,241,0.4);
        }
        .lp-br {
          position: absolute; bottom: 32px; right: 32px;
          width: 52px; height: 52px;
          border-bottom: 2px solid rgba(99,102,241,0.4);
          border-right: 2px solid rgba(99,102,241,0.4);
        }

        .lp-logo {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 1.8rem; letter-spacing: 0.06em; color: #fff;
          position: relative; z-index: 1;
        }
        .lp-logo span { color: #6366f1; }

        .lp-mid { position: relative; z-index: 1; }
        .lp-eye {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 10px; font-weight: 600; letter-spacing: 0.18em;
          text-transform: uppercase; color: #6366f1; margin-bottom: 14px;
        }
        .lp-hl {
          font-family: 'Bebas Neue', sans-serif;
          font-size: clamp(3.2rem, 4.8vw, 5rem);
          line-height: 0.9; color: #fff; letter-spacing: 0.02em;
          margin-bottom: 18px;
        }
        .lp-hl em { color: #6366f1; font-style: normal; }
        .lp-desc { font-size: 13px; color: #4b5563; line-height: 1.7; max-width: 320px; }

        .lp-ticker-wrap {
          margin-top: 32px;
          border: 1px solid rgba(99,102,241,0.12);
          border-radius: 12px;
          overflow: hidden;
          background: rgba(99,102,241,0.04);
        }
        .lp-ticker-head {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 9px; font-weight: 600; letter-spacing: 0.15em;
          text-transform: uppercase; color: #374151;
          padding: 8px 14px; border-bottom: 1px solid rgba(99,102,241,0.1);
        }
        .lp-ticker-inner { padding: 10px 14px; overflow: hidden; }
        .lp-ticker-scroll {
          display: inline-flex; gap: 40px;
          animation: ticker 18s linear infinite;
          white-space: nowrap;
        }
        @keyframes ticker { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }
        .lp-ticker-item {
          display: flex; align-items: center; gap: 8px;
          font-size: 12px; color: #374151;
        }
        .lp-ticker-amt {
          font-family: 'Space Grotesk', sans-serif;
          font-weight: 700; color: #f59e0b; font-size: 12px;
        }
        .lp-ticker-dot { width: 4px; height: 4px; border-radius: 50%; background: #22c55e; }

        .lp-stats { display: flex; gap: 28px; margin-top: 28px; }
        .lp-stat-n {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 1.5rem; font-weight: 700; color: #fff; line-height: 1;
        }
        .lp-stat-l { font-size: 10px; color: #374151; margin-top: 3px; letter-spacing: 0.04em; }

        .lp-bot { position: relative; z-index: 1; }
        .lp-badge {
          display: inline-flex; align-items: center; gap: 8px;
          background: rgba(99,102,241,0.1); border: 1px solid rgba(99,102,241,0.2);
          border-radius: 100px; padding: 8px 16px;
          font-size: 11px; color: #818cf8; font-weight: 500;
        }
        .lp-live { width: 6px; height: 6px; border-radius: 50%; background: #22c55e; animation: blink 2s infinite; }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.4} }

        /* ─── RIGHT FORM PANEL ─── */
        .rp {
          flex: 1;
          display: flex; flex-direction: column;
          align-items: center; justify-content: center;
          padding: clamp(1.5rem, 4vw, 2.5rem) clamp(1rem, 4vw, 2.5rem);
          position: relative; overflow: hidden;
        }
        .rp-blob-a {
          position: absolute; pointer-events: none;
          top: -100px; right: -100px; width: 340px; height: 340px;
          background: radial-gradient(circle, rgba(99,102,241,0.07) 0%, transparent 70%);
          border-radius: 50%;
        }
        .rp-blob-b {
          position: absolute; pointer-events: none;
          bottom: -80px; left: -80px; width: 260px; height: 260px;
          background: radial-gradient(circle, rgba(139,92,246,0.05) 0%, transparent 70%);
          border-radius: 50%;
        }

        .back-lnk {
          position: absolute; top: 20px; left: 20px; z-index: 10;
          display: inline-flex; align-items: center; gap: 4px;
          font-family: 'Space Grotesk', sans-serif;
          font-size: 11px; font-weight: 600; letter-spacing: 0.08em;
          text-transform: uppercase; color: #374151; text-decoration: none;
          transition: color .18s;
        }
        .back-lnk:hover { color: #fff; }

        .fw {
          width: 100%; max-width: 400px;
          animation: fadeUp .45s ease-out both;
        }
        @keyframes fadeUp { from{opacity:0;transform:translateY(14px)} to{opacity:1;transform:translateY(0)} }

        /* mobile logo */
        .mob-logo { text-align: center; margin-bottom: 20px; }
        .mob-logo h1 {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 2rem; letter-spacing: 0.06em; color: #fff;
        }
        .mob-logo h1 span { color: #6366f1; }
        .mob-logo p { font-size: 11px; color: #374151; margin-top: 2px; }
        @media (min-width: 860px) { .mob-logo { display: none; } }

        .fh { margin-bottom: 20px; }
        .fh-title {
          font-family: 'Space Grotesk', sans-serif;
          font-size: clamp(1.3rem, 3vw, 1.6rem); font-weight: 700;
          color: #fff; margin-bottom: 4px;
        }
        .fh-sub { font-size: 12px; color: #374151; }

        .flds { display: flex; flex-direction: column; gap: 12px; margin-bottom: 14px; }
        .fld { display: flex; flex-direction: column; gap: 4px; }
        .lbl {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 9px; font-weight: 600;
          color: #374151; text-transform: uppercase; letter-spacing: 0.12em;
        }
        .iw { position: relative; }
        .iw svg { position: absolute; left: 12px; top: 50%; transform: translateY(-50%); color: #1f2937; transition: color .18s; pointer-events: none; }
        .iw.on svg { color: #818cf8; }
        .inp {
          width: 100%; background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.07); color: #f0eff8;
          border-radius: 10px; padding: 11px 12px 11px 38px;
          font-size: 13px; font-weight: 500; font-family: 'DM Sans', sans-serif;
          outline: none; transition: all .18s;
        }
        .inp::placeholder { color: #111827; }
        .inp:focus { border-color: rgba(99,102,241,0.5); background: rgba(99,102,241,0.04); box-shadow: 0 0 0 3px rgba(99,102,241,0.08); }

        .forgot {
          text-align: right; margin-top: -6px;
        }
        .forgot a {
          font-size: 11px; color: #374151; text-decoration: none;
          font-family: 'Space Grotesk', sans-serif; font-weight: 600;
          transition: color .18s;
        }
        .forgot a:hover { color: #818cf8; }

        .sbtn {
          width: 100%; padding: 12px 20px;
          background: #6366f1; border: none; border-radius: 10px;
          color: #fff; font-family: 'Space Grotesk', sans-serif;
          font-size: 13px; font-weight: 700; letter-spacing: 0.02em;
          cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 7px;
          transition: all .18s; position: relative; overflow: hidden;
          margin-bottom: 10px;
        }
        .sbtn::after { content:''; position:absolute; inset:0; background:linear-gradient(135deg,rgba(255,255,255,0.08) 0%,transparent 50%); pointer-events:none; }
        .sbtn:hover { background: #818cf8; transform: translateY(-1px); box-shadow: 0 6px 24px rgba(99,102,241,0.35); }
        .sbtn:active { transform: scale(0.98); }

        .divider {
          display: flex; align-items: center; gap: 10px; margin-bottom: 10px;
        }
        .divider-line { flex: 1; height: 1px; background: rgba(255,255,255,0.06); }
        .divider-txt { font-size: 10px; color: #1f2937; font-family: 'Space Grotesk', sans-serif; }

        .daftar-btn {
          display: flex; align-items: center; justify-content: center; gap: 6px;
          width: 100%; padding: 11px 20px;
          background: transparent; border: 1px solid rgba(99,102,241,0.2);
          border-radius: 10px; color: #818cf8;
          font-family: 'Space Grotesk', sans-serif;
          font-size: 13px; font-weight: 700;
          text-decoration: none; transition: all .18s;
        }
        .daftar-btn:hover { background: rgba(99,102,241,0.08); border-color: rgba(99,102,241,0.4); }

        .err-msg {
          background: rgba(239,68,68,0.08);
          border: 1px solid rgba(239,68,68,0.2);
          border-radius: 8px; padding: 10px 14px;
          font-size: 12px; color: #fca5a5;
          margin-bottom: 12px;
          font-family: 'DM Sans', sans-serif;
        }

        .foot {
          margin-top: 20px; text-align: center;
          font-size: 9px; color: #111827;
          letter-spacing: 0.1em; text-transform: uppercase;
          font-family: 'Space Grotesk', sans-serif;
        }
      `}</style>

      <div className="p">

        {/* LEFT */}
        <aside className="lp">
          <div className="lp-grid" />
          <div className="lp-glow" />
          <div className="lp-tl" />
          <div className="lp-br" />

          <div className="lp-logo">MABARIN<span>.ID</span></div>

          <div className="lp-mid">
            <p className="lp-eye">Selamat Datang Kembali</p>
            <h2 className="lp-hl">MASUK<br />KE<br /><em>ARENA</em></h2>
            <p className="lp-desc">
              Ratusan turnamen aktif menunggumu. Login dan langsung terjun ke pertandingan.
            </p>

            <div className="lp-ticker-wrap">
              <div className="lp-ticker-head">Hadiah Aktif</div>
              <div className="lp-ticker-inner">
                <div className="lp-ticker-scroll">
                  {[
                    { game: 'MLBB Cup', prize: 'Rp 5 Juta' },
                    { game: 'FF Classic', prize: 'Rp 3 Juta' },
                    { game: 'PUBG Pro', prize: 'Rp 8 Juta' },
                    { game: 'Valorant ID', prize: 'Rp 10 Juta' },
                    { game: 'MLBB Cup', prize: 'Rp 5 Juta' },
                    { game: 'FF Classic', prize: 'Rp 3 Juta' },
                    { game: 'PUBG Pro', prize: 'Rp 8 Juta' },
                    { game: 'Valorant ID', prize: 'Rp 10 Juta' },
                  ].map((t, i) => (
                    <span key={i} className="lp-ticker-item">
                      <span className="lp-ticker-dot" />
                      {t.game}
                      <span className="lp-ticker-amt">{t.prize}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="lp-stats">
              {[['12K+','Players'],['480+','Turnamen'],['99%','Uptime']].map(([n,l])=>(
                <div key={l}><div className="lp-stat-n">{n}</div><div className="lp-stat-l">{l}</div></div>
              ))}
            </div>
          </div>

          <div className="lp-bot">
            <div className="lp-badge"><span className="lp-live"/>480 player aktif sekarang</div>
          </div>
        </aside>

        {/* RIGHT */}
        <main className="rp">
          <div className="rp-blob-a" />
          <div className="rp-blob-b" />

          <Link href="/" className="back-lnk">
            <ChevronLeft size={13}/> Kembali
          </Link>

          <div className="fw">

            <div className="mob-logo">
              <h1>MABARIN<span>.ID</span></h1>
              <p>Platform turnamen e-sports terpercaya</p>
            </div>

            <div className="fh">
              <h2 className="fh-title">Masuk ke akun</h2>
              <p className="fh-sub">Belum punya akun? <Link href="/signup" style={{color:'#818cf8',textDecoration:'none',fontWeight:600}}>Daftar gratis</Link></p>
            </div>

            {searchParams?.message && (
              <div className="err-msg">{searchParams.message}</div>
            )}

            <form action={login}>
              <div className="flds">
                <div className="fld">
                  <span className="lbl">Email</span>
                  <div className={`iw ${focused==='email'?'on':''}`}>
                    <Mail size={13}/>
                    <input name="email" type="email" placeholder="nama@email.com" required className="inp" {...f('email')}/>
                  </div>
                </div>

                <div className="fld">
                  <span className="lbl">Password</span>
                  <div className={`iw ${focused==='pass'?'on':''}`}>
                    <Lock size={13}/>
                    <input name="password" type="password" placeholder="••••••••" required className="inp" {...f('pass')}/>
                  </div>
                </div>

                <div className="forgot">
                  <Link href="/forgot-password">Lupa password?</Link>
                </div>
              </div>

              <button type="submit" className="sbtn">
                Masuk Sekarang <ArrowRight size={14}/>
              </button>
            </form>

            <div className="divider">
              <div className="divider-line"/>
              <span className="divider-txt">atau</span>
              <div className="divider-line"/>
            </div>

            <Link href="/signup" className="daftar-btn">
              Buat Akun Baru <ArrowRight size={13}/>
            </Link>

            <p className="foot">© 2026 Mabarin.id · Safe & Instant</p>
          </div>
        </main>

      </div>
    </>
  )
}