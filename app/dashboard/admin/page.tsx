'use client'

import { createTournament } from './action'
import { logout } from '../../(auth)/action'
import { useSearchParams, useRouter } from 'next/navigation'
import { useState, useEffect, useTransition, Suspense } from 'react'
import {
  Trophy, Plus, Calculator, Play,
  CheckCircle2, AlertCircle, Wallet, LogOut,
  History, LayoutDashboard, ArrowUpRight, Building2,
  Smartphone, X, Loader2
} from 'lucide-react'

const BANK_LIST = [
  "BCA", "Mandiri", "BNI", "BRI", "BSI (Bank Syariah Indonesia)",
  "CIMB Niaga", "Permata", "BTN", "Danamon", "Bank Jago",
  "SeaBank", "Allo Bank", "BNC (Neo Commerce)"
]

const EWALLET_LIST = [
  "DANA", "OVO", "GoPay", "ShopeePay", "LinkAja", "AstraPay"
]

function AdminContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [isPending, startTransition] = useTransition()

  const [activeTab, setActiveTab] = useState('dashboard')
  const [wdMethod, setWdMethod] = useState('ewallet')
  const [showAlert, setShowAlert] = useState(false)

  const [price, setPrice] = useState(0)
  const [slots, setSlots] = useState(0)
  const [manualPrize, setManualPrize] = useState(0)

  const grossRevenue = price * slots
  const platformFee = slots * 1000
  const netProfitTO = grossRevenue - platformFee - manualPrize

  useEffect(() => {
    if (searchParams.get('success') || searchParams.get('error')) {
      setShowAlert(true)
      const timer = setTimeout(() => setShowAlert(false), 5000)
      return () => clearTimeout(timer)
    }
  }, [searchParams])

  return (
    <div className="root">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Syne:wght@700;800&family=DM+Sans:wght@400;500;700&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; outline: none; }
        ::selection { background: #6366f1; color: #fff; }

        .root {
          font-family: 'DM Sans', sans-serif;
          background: #07070d;
          min-height: 100vh;
          color: #c8c7de;
          position: relative;
          overflow-x: hidden;
        }
        .root-bg {
          position: fixed; inset: 0; pointer-events: none; z-index: 0;
          background-image:
            linear-gradient(rgba(99,102,241,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(99,102,241,0.04) 1px, transparent 1px);
          background-size: 60px 60px;
        }
        .root-glow {
          position: fixed; top: -200px; right: -200px; pointer-events: none; z-index: 0;
          width: 700px; height: 700px; border-radius: 50%;
          background: radial-gradient(circle, rgba(99,102,241,0.07) 0%, transparent 65%);
        }
        .root-glow2 {
          position: fixed; bottom: -150px; left: -150px; pointer-events: none; z-index: 0;
          width: 500px; height: 500px; border-radius: 50%;
          background: radial-gradient(circle, rgba(139,92,246,0.04) 0%, transparent 65%);
        }

        .nav {
          position: sticky; top: 0; z-index: 100;
          background: rgba(7,7,13,0.88);
          backdrop-filter: blur(24px) saturate(1.4);
          border-bottom: 1px solid rgba(99,102,241,0.1);
        }
        .nav-inner {
          max-width: 1180px; margin: 0 auto;
          padding: 0 clamp(16px,4vw,32px);
          height: 68px;
          display: flex; align-items: center; justify-content: space-between; gap: 16px;
        }
        .logo {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 1.7rem; letter-spacing: 0.06em;
          color: #fff; cursor: pointer; flex-shrink: 0;
          border: none; background: none;
        }
        .logo em { color: #6366f1; font-style: normal; }

        .nav-tabs {
          display: flex; align-items: center; gap: 3px;
          overflow-x: auto; scrollbar-width: none;
        }
        .nav-tabs::-webkit-scrollbar { display: none; }

        .nav-tab {
          display: flex; align-items: center; gap: 7px;
          padding: 8px 14px; border-radius: 10px; border: none;
          background: transparent; cursor: pointer; white-space: nowrap;
          font-family: 'Syne', sans-serif; font-size: 12px; font-weight: 700;
          color: #374151; letter-spacing: 0.02em;
          transition: all .2s;
        }
        .nav-tab:hover { color: #818cf8; background: rgba(99,102,241,0.06); }
        .nav-tab.on { color: #c7d2fe; background: rgba(99,102,241,0.12); }
        .nav-tab.danger:hover { color: #fca5a5; background: rgba(239,68,68,0.06); }

        .ldot { width: 5px; height: 5px; border-radius: 50%; background: #22c55e; animation: blink 2s ease-in-out infinite; flex-shrink: 0; }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:.3} }

        .toast-wrap { position: fixed; top: 84px; right: clamp(16px,4vw,32px); z-index: 200; width: clamp(280px, 90vw, 380px); }
        .toast { background: #10101c; border: 1px solid rgba(255,255,255,0.08); border-radius: 18px; padding: 16px 18px; display: flex; align-items: flex-start; gap: 13px; box-shadow: 0 24px 48px rgba(0,0,0,0.5), 0 0 0 1px rgba(99,102,241,0.1); transition: transform .45s cubic-bezier(.175,.885,.32,1.275), opacity .3s; }
        .toast.hidden { transform: translateX(110%); opacity: 0; pointer-events: none; }
        .toast.visible { transform: translateX(0); opacity: 1; }
        .toast-icon { width: 38px; height: 38px; border-radius: 11px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; }
        .toast-ok  { background: rgba(34,197,94,0.12); color: #4ade80; }
        .toast-err { background: rgba(239,68,68,0.12); color: #fca5a5; }
        .toast-close { margin-left: auto; background: none; border: none; color: #374151; cursor: pointer; padding: 2px; border-radius: 6px; transition: color .15s; }
        .toast-close:hover { color: #9ca3af; }

        .page { position: relative; z-index: 1; max-width: 1180px; margin: 0 auto; padding: clamp(24px,4vw,48px) clamp(16px,4vw,32px); }

        .ph { margin-bottom: 32px; }
        .ph-eye { font-family: 'Syne', sans-serif; font-size: 10px; font-weight: 700; letter-spacing: .2em; text-transform: uppercase; color: #6366f1; margin-bottom: 6px; }
        .ph-title { font-family: 'Bebas Neue', sans-serif; font-size: clamp(2.6rem, 6vw, 4rem); line-height: .92; color: #fff; letter-spacing: .02em; }
        .ph-title em { color: #6366f1; font-style: normal; }
        .ph-sub { font-size: 13px; color: #374151; margin-top: 10px; }

        .stat-strip { display: grid; grid-template-columns: repeat(auto-fit, minmax(130px,1fr)); gap: 12px; margin-bottom: 24px; }
        .stat-tile { background: #0b0b16; border: 1px solid rgba(255,255,255,0.05); border-radius: 18px; padding: 18px 20px; position: relative; overflow: hidden; transition: border-color .2s; }
        .stat-tile:hover { border-color: rgba(99,102,241,0.25); }
        .stat-tile::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px; }
        .st1::before { background: #6366f1; }
        .st2::before { background: #818cf8; }
        .st3::before { background: #22c55e; }
        .st4::before { background: #f59e0b; }
        .stat-n { font-family: 'Syne', sans-serif; font-size: 1.7rem; font-weight: 800; color: #fff; line-height: 1; }
        .stat-l { font-size: 9px; color: #374151; margin-top: 5px; letter-spacing: .04em; text-transform: uppercase; }

        .card { background: #0b0b16; border: 1px solid rgba(255,255,255,0.05); border-radius: 26px; padding: clamp(20px,3vw,30px); position: relative; overflow: hidden; transition: border-color .25s; }
        .card:hover { border-color: rgba(99,102,241,0.15); }
        .card::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px; background: linear-gradient(90deg, #6366f1 0%, #818cf8 60%, transparent 100%); }
        .card::after { content: ''; position: absolute; top: 14px; right: 14px; width: 26px; height: 26px; border-top: 1.5px solid rgba(99,102,241,0.3); border-right: 1.5px solid rgba(99,102,241,0.3); }

        .card-eye { font-family: 'Syne', sans-serif; font-size: 10px; font-weight: 700; letter-spacing: .2em; text-transform: uppercase; color: #6366f1; margin-bottom: 5px; }
        .card-title { font-family: 'Bebas Neue', sans-serif; font-size: 1.7rem; letter-spacing: .02em; color: #fff; margin-bottom: 22px; }

        .dash-grid { display: grid; grid-template-columns: 1fr; gap: 20px; }
        @media (min-width: 900px) { .dash-grid { grid-template-columns: 1fr 360px; } }

        .fg { display: grid; grid-template-columns: 1fr; gap: 13px; }
        @media (min-width: 500px) { .fg { grid-template-columns: 1fr 1fr; } }
        .ff { grid-column: 1 / -1; }

        .lbl { display: block; font-family: 'Syne', sans-serif; font-size: 9px; font-weight: 700; letter-spacing: .16em; text-transform: uppercase; color: #6366f1; margin-bottom: 7px; }

        .inp, .sel, .ta { width: 100%; background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.08); border-radius: 12px; padding: 12px 14px; color: #e8e7f8; font-size: 13px; font-family: 'DM Sans', sans-serif; font-weight: 500; transition: all .2s; appearance: none; }
        .inp::placeholder, .ta::placeholder { color: #1f2937; }
        .inp:focus, .sel:focus, .ta:focus { border-color: rgba(99,102,241,.55); background: rgba(99,102,241,.04); box-shadow: 0 0 0 3px rgba(99,102,241,.1); }
        .inp-gold { border-left: 3px solid #f59e0b !important; }
        .inp-date { color-scheme: dark; }
        .sel { cursor: pointer; }
        .sel option { background: #0b0b16; color: #e8e7f8; }

        .calc-box { background: rgba(99,102,241,.05); border: 1px solid rgba(99,102,241,.15); border-radius: 16px; padding: 18px 20px; }
        .calc-badge { display: inline-flex; align-items: center; gap: 6px; font-family: 'Syne', sans-serif; font-size: 9px; font-weight: 700; letter-spacing: .15em; text-transform: uppercase; color: #818cf8; background: rgba(99,102,241,.12); border-radius: 7px; padding: 3px 9px; margin-bottom: 14px; }
        .calc-row { display: flex; justify-content: space-between; align-items: center; font-size: 12px; margin-bottom: 7px; }
        .calc-lbl { color: #374151; }
        .calc-neg { color: #fca5a5; font-weight: 700; }
        .calc-sep { height: 1px; background: rgba(255,255,255,.05); margin: 10px 0; }
        .calc-total { display: flex; justify-content: space-between; align-items: center; }
        .calc-total-lbl { font-family: 'Syne', sans-serif; font-size: 11px; font-weight: 700; color: #818cf8; }
        .calc-total-val { font-family: 'Syne', sans-serif; font-size: 16px; font-weight: 800; color: #4ade80; }

        .btn-main { width: 100%; padding: 14px 20px; background: #6366f1; border: none; border-radius: 13px; color: #fff; font-family: 'Syne', sans-serif; font-size: 13px; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 9px; transition: all .2s; position: relative; overflow: hidden; }
        .btn-main::after { content: ''; position: absolute; inset: 0; background: linear-gradient(135deg, rgba(255,255,255,.1) 0%, transparent 60%); pointer-events: none; }
        .btn-main:hover:not(:disabled) { background: #818cf8; transform: translateY(-2px); box-shadow: 0 10px 28px rgba(99,102,241,.4); }
        .btn-main:active:not(:disabled) { transform: scale(.98); }
        .btn-main:disabled { opacity: .5; cursor: not-allowed; }

        .right-col { display: flex; flex-direction: column; gap: 20px; }

        .analytics-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
        .a-label { font-size: 9px; color: #374151; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; margin-bottom: 4px; }
        .a-val { font-family: 'Syne', sans-serif; font-size: 1.55rem; font-weight: 800; color: #fff; }

        .trn-row { display: flex; align-items: center; gap: 12px; padding: 13px 14px; border-radius: 14px; background: rgba(255,255,255,.02); border: 1px solid rgba(255,255,255,.04); margin-bottom: 10px; transition: border-color .2s; }
        .trn-row:last-child { margin-bottom: 0; }
        .trn-row:hover { border-color: rgba(99,102,241,.2); }
        .trn-ico { width: 34px; height: 34px; border-radius: 10px; flex-shrink: 0; background: rgba(99,102,241,.1); border: 1px solid rgba(99,102,241,.18); display: flex; align-items: center; justify-content: center; color: #818cf8; }
        .trn-info { flex: 1; min-width: 0; }
        .trn-name { font-size: 13px; font-weight: 700; color: #e0dff8; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .trn-meta { font-size: 10px; color: #374151; margin-top: 2px; }
        .trn-action { background: rgba(99,102,241,.08); border: 1px solid rgba(99,102,241,.15); border-radius: 9px; padding: 7px 10px; color: #818cf8; cursor: pointer; transition: all .18s; display: flex; align-items: center; }
        .trn-action:hover { background: rgba(99,102,241,.18); }

        .wd-wrap { max-width: 640px; margin: 0 auto; }
        .balance-hero { text-align: center; padding: 20px 0 28px; }
        .balance-icon { width: 64px; height: 64px; border-radius: 20px; margin: 0 auto 14px; background: rgba(99,102,241,.1); border: 1px solid rgba(99,102,241,.2); display: flex; align-items: center; justify-content: center; color: #818cf8; }
        .balance-label { font-family: 'Syne', sans-serif; font-size: 9px; font-weight: 700; letter-spacing: .18em; text-transform: uppercase; color: #374151; margin-bottom: 6px; }
        .balance-amt { font-family: 'Bebas Neue', sans-serif; font-size: clamp(2.4rem, 7vw, 3.4rem); color: #fff; letter-spacing: .02em; line-height: 1; }

        .method-toggle { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; background: rgba(255,255,255,.02); border: 1px solid rgba(255,255,255,.06); border-radius: 18px; padding: 6px; margin-bottom: 22px; }
        .mtoggle { padding: 13px; border-radius: 13px; border: none; background: transparent; color: #374151; font-family: 'Syne', sans-serif; font-size: 12px; font-weight: 800; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 8px; transition: all .25s; letter-spacing: .04em; }
        .mtoggle.on { background: #6366f1; color: #fff; box-shadow: 0 4px 18px rgba(99,102,241,.35); }

        .wd-form { display: grid; gap: 16px; }
        .wd-row { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
        @media (max-width: 480px) { .wd-row { grid-template-columns: 1fr; } }

        .anim-up { animation: animUp .5s cubic-bezier(.22,1,.36,1) both; }
        @keyframes animUp { from { opacity:0; transform:translateY(22px); } to { opacity:1; transform:translateY(0); } }

        .animate-spin { animation: spin 1s linear infinite; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }

        .footer { position: relative; z-index: 1; text-align: center; padding: 40px 0 24px; font-family: 'Syne', sans-serif; font-size: 9px; letter-spacing: .18em; text-transform: uppercase; color: #1a1a2e; }
      `}</style>

      {/* BG */}
      <div className="root-bg" />
      <div className="root-glow" />
      <div className="root-glow2" />

      {/* TOAST */}
      <div className="toast-wrap">
        <div className={`toast ${showAlert ? 'visible' : 'hidden'}`}>
          <div className={`toast-icon ${searchParams.get('success') ? 'toast-ok' : 'toast-err'}`}>
            {searchParams.get('success') ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
          </div>
          <div style={{ flex: 1 }}>
            <p style={{ fontSize: '13px', fontWeight: 700, color: '#fff', marginBottom: '2px' }}>
              {searchParams.get('success') ? 'Berhasil!' : 'Oops, Terjadi Kesalahan'}
            </p>
            <p style={{ fontSize: '11px', color: '#4b5563' }}>
              {searchParams.get('success') || searchParams.get('error')}
            </p>
          </div>
          <button className="toast-close" onClick={() => setShowAlert(false)}><X size={15} /></button>
        </div>
      </div>

      {/* NAV */}
      <nav className="nav">
        <div className="nav-inner">
          <button className="logo" onClick={() => setActiveTab('dashboard')}>
            MABARIN<em>.ID</em>
          </button>
          <div className="nav-tabs">
            <button className={`nav-tab ${activeTab === 'dashboard' ? 'on' : ''}`} onClick={() => setActiveTab('dashboard')}>
              <LayoutDashboard size={14} /> Dashboard
            </button>
            <button className={`nav-tab ${activeTab === 'withdraw' ? 'on' : ''}`} onClick={() => setActiveTab('withdraw')}>
              <Wallet size={14} /> Withdraw
            </button>
            <button className={`nav-tab ${activeTab === 'history' ? 'on' : ''}`} onClick={() => setActiveTab('history')}>
              <History size={14} /> Riwayat
            </button>
            <form action={logout} style={{ display: 'contents' }}>
              <button type="submit" className="nav-tab danger">
                <LogOut size={14} /> Keluar
              </button>
            </form>
          </div>
        </div>
      </nav>

      {/* DASHBOARD */}
      {activeTab === 'dashboard' && (
        <div className="page anim-up">
          <div className="ph">
            <p className="ph-eye">Panel Admin</p>
            <h1 className="ph-title">ARENA<br /><em>CONTROL</em></h1>
            <p className="ph-sub">Posting dan pantau turnamen e-sports yang lo kelola.</p>
          </div>

          <div className="stat-strip">
            <div className="stat-tile st1"><div className="stat-n">Rp 12.8M</div><div className="stat-l">Total Revenue</div></div>
            <div className="stat-tile st2"><div className="stat-n">14</div><div className="stat-l">Match Aktif</div></div>
            <div className="stat-tile st3"><div className="stat-n">1.2K</div><div className="stat-l">Total Peserta</div></div>
            <div className="stat-tile st4"><div className="stat-n">99%</div><div className="stat-l">Uptime</div></div>
          </div>

          <div className="dash-grid">

            {/* FORM */}
            <div className="card">
              <p className="card-eye">Formulir Baru</p>
              <h2 className="card-title">POSTING ARENA BARU</h2>

              <form action={createTournament} className="fg">
                <div className="ff">
                  <label className="lbl">Judul Turnamen</label>
                  <input name="title" className="inp" placeholder="MLBB Championship S1" required />
                </div>
                <div>
                  <label className="lbl">Poster URL</label>
                  <input name="poster_url" className="inp" placeholder="https://..." />
                </div>
                <div>
                  <label className="lbl">Waktu Mulai</label>
                  <input name="start_date" type="datetime-local" className="inp inp-date" required />
                </div>
                <div>
                  <label className="lbl">Harga / Slot (IDR)</label>
                  <input type="number" name="price_per_slot" className="inp" placeholder="50000" onChange={(e) => setPrice(Number(e.target.value))} required />
                </div>
                <div>
                  <label className="lbl">Total Slot</label>
                  <input type="number" name="max_slots" className="inp" placeholder="32" onChange={(e) => setSlots(Number(e.target.value))} required />
                </div>
                <div className="ff">
                  <label className="lbl">Prize Pool Hadiah (IDR)</label>
                  <input type="number" name="prize_pool" className="inp inp-gold" placeholder="Total hadiah untuk peserta" onChange={(e) => setManualPrize(Number(e.target.value))} required />
                </div>

                <div className="ff">
                  <div className="calc-box">
                    <div className="calc-badge"><Calculator size={10} /> Profit Calculator</div>
                    <div className="calc-row">
                      <span className="calc-lbl">Pendapatan Kotor</span>
                      <span style={{ fontWeight: 700, color: '#e0dff8' }}>Rp {grossRevenue.toLocaleString('id-ID')}</span>
                    </div>
                    <div className="calc-row">
                      <span className="calc-lbl">Biaya Platform</span>
                      <span className="calc-neg">- Rp {platformFee.toLocaleString('id-ID')}</span>
                    </div>
                    <div className="calc-row" style={{ marginBottom: 0 }}>
                      <span className="calc-lbl">Total Hadiah</span>
                      <span className="calc-neg">- Rp {manualPrize.toLocaleString('id-ID')}</span>
                    </div>
                    <div className="calc-sep" />
                    <div className="calc-total">
                      <span className="calc-total-lbl">Estimasi Profit Bersih</span>
                      <span className="calc-total-val">Rp {netProfitTO.toLocaleString('id-ID')}</span>
                    </div>
                  </div>
                </div>

                <div className="ff">
                  <button type="submit" className="btn-main" disabled={isPending}>
                    {isPending ? <Loader2 size={16} className="animate-spin" /> : <Plus size={16} />}
                    Publish Turnamen
                  </button>
                </div>
              </form>
            </div>

            {/* RIGHT */}
            <div className="right-col">
              <div className="card">
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
                  <span className="ldot" />
                  <span style={{ fontFamily: 'Syne,sans-serif', fontSize: '9px', fontWeight: 700, letterSpacing: '.16em', textTransform: 'uppercase', color: '#22c55e' }}>Live Analytics</span>
                </div>
                <div className="analytics-grid">
                  <div><p className="a-label">Total Revenue</p><p className="a-val">Rp 12.8M</p></div>
                  <div><p className="a-label">Active Match</p><p className="a-val">14</p></div>
                </div>
              </div>

              <div className="card">
                <p className="card-eye">Berjalan</p>
                <h3 className="card-title" style={{ fontSize: '1.4rem' }}>TURNAMEN AKTIF</h3>
                {[1, 2].map((i) => (
                  <div key={i} className="trn-row">
                    <div className="trn-ico"><Trophy size={15} /></div>
                    <div className="trn-info">
                      <p className="trn-name">MLBB Pro S{i}</p>
                      <p className="trn-meta">32/32 Slot &nbsp;·&nbsp; 25 Apr 2026</p>
                    </div>
                    <button type="button" className="trn-action"><Play size={12} /></button>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      )}

      {/* WITHDRAW */}
      {activeTab === 'withdraw' && (
        <div className="page anim-up">
          <div className="ph">
            <p className="ph-eye">Finansial</p>
            <h1 className="ph-title">TARIK<br /><em>DANA</em></h1>
          </div>

          <div className="wd-wrap">
            <div className="card">
              <div className="balance-hero">
                <div className="balance-icon"><Wallet size={28} /></div>
                <p className="balance-label">Saldo Tersedia</p>
                <p className="balance-amt">Rp 4.250.000</p>
              </div>

              <div className="method-toggle">
                <button type="button" className={`mtoggle ${wdMethod === 'ewallet' ? 'on' : ''}`} onClick={() => setWdMethod('ewallet')}>
                  <Smartphone size={15} /> E-Wallet
                </button>
                <button type="button" className={`mtoggle ${wdMethod === 'bank' ? 'on' : ''}`} onClick={() => setWdMethod('bank')}>
                  <Building2 size={15} /> Rekening Bank
                </button>
              </div>

              <form className="wd-form">
                <div>
                  <label className="lbl">Nominal Tarik (Min Rp 50.000)</label>
                  <input type="number" className="inp" placeholder="Masukkan jumlah penarikan" required />
                </div>

                {wdMethod === 'ewallet' ? (
                  <div className="wd-row">
                    <div>
                      <label className="lbl">Pilih E-Wallet</label>
                      <select className="sel" required>
                        {EWALLET_LIST.map((item) => <option key={item} value={item}>{item}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="lbl">Nomor HP</label>
                      <input type="tel" className="inp" placeholder="08123xxxx" required />
                    </div>
                  </div>
                ) : (
                  <>
                    <div>
                      <label className="lbl">Pilih Bank</label>
                      <select className="sel" required>
                        {BANK_LIST.map((item) => <option key={item} value={item}>{item}</option>)}
                      </select>
                    </div>
                    <div className="wd-row">
                      <div>
                        <label className="lbl">Nomor Rekening</label>
                        <input type="text" className="inp" placeholder="Masukkan nomor rekening" required />
                      </div>
                      <div>
                        <label className="lbl">Nama Pemilik</label>
                        <input type="text" className="inp" placeholder="Sesuai buku tabungan" required />
                      </div>
                    </div>
                  </>
                )}

                <button type="submit" className="btn-main" style={{ marginTop: '6px' }}>
                  Ajukan Penarikan Dana <ArrowUpRight size={16} />
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      <footer className="footer">MABARIN.ID ARENA PANEL &nbsp;·&nbsp; PRODUCTION READY v3.0</footer>
    </div>
  )
}

export default function AdminDashboardPage() {
  return (
    <Suspense fallback={<div style={{ background: '#07070d', minHeight: '100vh' }} />}>
      <AdminContent />
    </Suspense>
  )
}