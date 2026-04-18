'use client'

import { signup } from '../action'
import { ArrowRight, User, Trophy, Rocket, Users, Mail, Phone, Lock, ChevronLeft, Zap, Shield, Star } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

export default function SignUpPage() {
  const [selectedRole, setSelectedRole] = useState('player')
  const [focused, setFocused] = useState<string | null>(null)

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Bebas+Neue&family=DM+Sans:wght@300;400;500&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .su-root {
          font-family: 'DM Sans', sans-serif;
          background: #060608;
          min-height: 100svh;
          display: flex;
          overflow: hidden;
        }

        /* ── LEFT PANEL ── */
        .su-left {
          display: none;
          width: 44%;
          flex-shrink: 0;
          position: relative;
          overflow: hidden;
          background: #0c0c14;
          border-right: 1px solid rgba(255,255,255,0.04);
        }
        @media (min-width: 900px) { .su-left { display: flex; flex-direction: column; justify-content: space-between; } }

        .su-left-grid {
          position: absolute; inset: 0;
          background-image:
            linear-gradient(rgba(99,102,241,0.06) 1px, transparent 1px),
            linear-gradient(90deg, rgba(99,102,241,0.06) 1px, transparent 1px);
          background-size: 60px 60px;
        }
        .su-left-glow {
          position: absolute;
          width: 420px; height: 420px;
          background: radial-gradient(circle, rgba(99,102,241,0.18) 0%, transparent 70%);
          top: 50%; left: 50%; transform: translate(-50%, -50%);
          pointer-events: none;
        }
        .su-left-corner-tl {
          position: absolute; top: 40px; left: 40px;
          width: 80px; height: 80px;
          border-top: 2px solid rgba(99,102,241,0.4);
          border-left: 2px solid rgba(99,102,241,0.4);
        }
        .su-left-corner-br {
          position: absolute; bottom: 40px; right: 40px;
          width: 80px; height: 80px;
          border-bottom: 2px solid rgba(99,102,241,0.4);
          border-right: 2px solid rgba(99,102,241,0.4);
        }

        .su-left-top { position: relative; z-index: 2; padding: 48px 48px 0; }
        .su-left-logo {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 2rem; letter-spacing: 0.05em;
          color: #fff;
        }
        .su-left-logo span { color: #6366f1; }

        .su-left-mid {
          position: relative; z-index: 2;
          padding: 0 48px;
          flex: 1; display: flex; flex-direction: column; justify-content: center;
        }
        .su-left-eyebrow {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 11px; font-weight: 600;
          letter-spacing: 0.2em; text-transform: uppercase;
          color: #6366f1; margin-bottom: 16px;
        }
        .su-left-headline {
          font-family: 'Bebas Neue', sans-serif;
          font-size: clamp(3.5rem, 5vw, 5rem);
          line-height: 0.95;
          color: #fff;
          letter-spacing: 0.02em;
          margin-bottom: 20px;
        }
        .su-left-headline em { color: #6366f1; font-style: normal; }
        .su-left-desc {
          font-size: 0.9rem; color: #64748b; line-height: 1.7; max-width: 340px;
        }

        .su-stats {
          display: flex; gap: 32px; margin-top: 40px;
        }
        .su-stat-num {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 1.6rem; font-weight: 700; color: #fff; line-height: 1;
        }
        .su-stat-label { font-size: 11px; color: #475569; margin-top: 4px; letter-spacing: 0.05em; }

        .su-features { margin-top: 40px; display: flex; flex-direction: column; gap: 12px; }
        .su-feature {
          display: flex; align-items: center; gap: 12px;
          font-size: 0.85rem; color: #64748b;
        }
        .su-feature-dot {
          width: 6px; height: 6px; border-radius: 50%;
          background: #6366f1; flex-shrink: 0;
        }

        .su-left-bottom { position: relative; z-index: 2; padding: 0 48px 48px; }
        .su-badge {
          display: inline-flex; align-items: center; gap: 8px;
          background: rgba(99,102,241,0.1);
          border: 1px solid rgba(99,102,241,0.2);
          border-radius: 100px; padding: 8px 16px;
          font-size: 12px; color: #818cf8; font-weight: 500;
        }
        .su-badge-dot { width: 6px; height: 6px; border-radius: 50%; background: #22c55e; animation: pulse-dot 2s infinite; }
        @keyframes pulse-dot {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(0.8); }
        }

        /* ── RIGHT PANEL ── */
        .su-right {
          flex: 1;
          display: flex; flex-direction: column;
          align-items: center; justify-content: center;
          padding: clamp(1.5rem, 5vw, 3rem) clamp(1rem, 5vw, 3rem);
          position: relative; overflow-y: auto; overflow-x: hidden;
        }

        .su-right-bg-blob {
          position: absolute; pointer-events: none;
          border-radius: 50%;
        }
        .su-blob-a {
          top: -80px; right: -80px;
          width: 300px; height: 300px;
          background: radial-gradient(circle, rgba(99,102,241,0.08) 0%, transparent 70%);
        }
        .su-blob-b {
          bottom: -60px; left: -60px;
          width: 240px; height: 240px;
          background: radial-gradient(circle, rgba(139,92,246,0.05) 0%, transparent 70%);
        }

        .su-back {
          position: absolute; top: clamp(16px, 3vw, 28px); left: clamp(16px, 3vw, 28px);
          display: inline-flex; align-items: center; gap: 6px;
          font-size: 12px; font-weight: 600; color: #475569;
          text-decoration: none; letter-spacing: 0.05em; text-transform: uppercase;
          transition: color 0.2s; z-index: 10;
          font-family: 'Space Grotesk', sans-serif;
        }
        .su-back:hover { color: #fff; }

        .su-form-wrap {
          width: 100%; max-width: 440px;
          animation: fadeUp 0.5s ease-out both;
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }

        /* Mobile-only logo */
        .su-mobile-logo {
          text-align: center; margin-bottom: 2rem;
        }
        .su-mobile-logo h1 {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 2.2rem; letter-spacing: 0.05em; color: #fff;
        }
        .su-mobile-logo h1 span { color: #6366f1; }
        .su-mobile-logo p { font-size: 13px; color: #475569; margin-top: 4px; }
        @media (min-width: 900px) { .su-mobile-logo { display: none; } }

        /* Form heading */
        .su-form-head { margin-bottom: 28px; }
        .su-form-title {
          font-family: 'Space Grotesk', sans-serif;
          font-size: clamp(1.4rem, 4vw, 1.75rem);
          font-weight: 700; color: #fff; line-height: 1.2;
          margin-bottom: 6px;
        }
        .su-form-sub { font-size: 13px; color: #475569; }

        /* Step bar */
        .su-step-bar {
          display: flex; align-items: center; gap: 8px;
          margin-bottom: 28px;
        }
        .su-step-seg {
          flex: 1; height: 3px; border-radius: 100px;
          background: rgba(255,255,255,0.07);
          transition: background 0.3s;
        }
        .su-step-seg.active { background: #6366f1; }
        .su-step-seg.done { background: rgba(99,102,241,0.4); }
        .su-step-label {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 10px; color: #475569; letter-spacing: 0.1em; text-transform: uppercase;
          white-space: nowrap;
        }

        /* Fields */
        .su-fields { display: flex; flex-direction: column; gap: 14px; margin-bottom: 20px; }
        .su-field { display: flex; flex-direction: column; gap: 6px; }
        .su-label {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 10px; font-weight: 600;
          color: #475569; text-transform: uppercase; letter-spacing: 0.12em;
        }
        .su-input-wrap {
          position: relative;
        }
        .su-input-icon {
          position: absolute; left: 14px; top: 50%; transform: translateY(-50%);
          color: #334155; pointer-events: none; transition: color 0.2s;
          display: flex;
        }
        .su-input-wrap.focused .su-input-icon { color: #818cf8; }
        .su-input {
          width: 100%;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.07);
          color: #f0eff8;
          border-radius: 12px;
          padding: 13px 14px 13px 42px;
          font-size: 14px; font-weight: 500;
          font-family: 'DM Sans', sans-serif;
          outline: none; transition: all 0.2s;
        }
        .su-input::placeholder { color: #1e293b; }
        .su-input:focus {
          border-color: rgba(99,102,241,0.5);
          background: rgba(99,102,241,0.04);
          box-shadow: 0 0 0 4px rgba(99,102,241,0.08);
        }

        .su-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
        @media (max-width: 400px) { .su-row { grid-template-columns: 1fr; } }

        /* Roles */
        .su-role-title {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 10px; font-weight: 600;
          color: #475569; text-transform: uppercase; letter-spacing: 0.12em;
          margin-bottom: 8px;
        }
        .su-roles { display: grid; grid-template-columns: repeat(3,1fr); gap: 8px; }
        .su-role-label { cursor: pointer; user-select: none; }
        .su-role-input { display: none; }
        .su-role-box {
          display: flex; flex-direction: column; align-items: center; justify-content: center;
          padding: clamp(10px,2.5vw,16px) 8px;
          border-radius: 12px;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.07);
          transition: all 0.2s; gap: 6px;
          position: relative; overflow: hidden;
        }
        .su-role-box::before {
          content: '';
          position: absolute; inset: 0;
          background: linear-gradient(135deg, rgba(99,102,241,0.08) 0%, transparent 60%);
          opacity: 0; transition: opacity 0.2s;
        }
        .su-role-input:checked + .su-role-box {
          border-color: rgba(99,102,241,0.45);
          background: rgba(99,102,241,0.08);
        }
        .su-role-input:checked + .su-role-box::before { opacity: 1; }
        .su-role-input:checked + .su-role-box .su-role-icon { color: #818cf8; }
        .su-role-input:checked + .su-role-box .su-role-name { color: #a5b4fc; }
        .su-role-label:hover .su-role-box:not(.active) { background: rgba(255,255,255,0.05); }
        .su-role-icon { color: #334155; transition: color 0.2s; display: flex; }
        .su-role-name {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 10px; font-weight: 700;
          text-transform: uppercase; letter-spacing: 0.08em;
          color: #334155; transition: color 0.2s;
        }
        .su-role-check {
          position: absolute; top: 6px; right: 6px;
          width: 14px; height: 14px; border-radius: 50%;
          background: #6366f1;
          display: flex; align-items: center; justify-content: center;
          opacity: 0; transition: opacity 0.15s;
        }
        .su-role-input:checked + .su-role-box .su-role-check { opacity: 1; }

        /* Divider */
        .su-divider {
          display: flex; align-items: center; gap: 12px; margin: 20px 0;
        }
        .su-divider-line { flex: 1; height: 1px; background: rgba(255,255,255,0.06); }
        .su-divider-text { font-size: 11px; color: #334155; white-space: nowrap; }

        /* Submit */
        .su-btn {
          width: 100%; padding: 15px 24px;
          background: #6366f1;
          border: none; border-radius: 12px;
          color: #fff; font-family: 'Space Grotesk', sans-serif;
          font-size: 15px; font-weight: 700; letter-spacing: 0.02em;
          cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 10px;
          transition: all 0.2s; position: relative; overflow: hidden;
        }
        .su-btn::after {
          content: '';
          position: absolute; inset: 0;
          background: linear-gradient(135deg, rgba(255,255,255,0.1) 0%, transparent 50%);
          pointer-events: none;
        }
        .su-btn:hover { background: #818cf8; transform: translateY(-1px); box-shadow: 0 8px 32px rgba(99,102,241,0.35); }
        .su-btn:active { transform: translateY(0) scale(0.98); }

        /* Social proof mini */
        .su-social-proof {
          margin-top: 20px;
          display: flex; align-items: center; justify-content: center; gap: 10px;
          font-size: 12px; color: #334155;
        }
        .su-avatars { display: flex; }
        .su-avatar {
          width: 24px; height: 24px; border-radius: 50%;
          border: 2px solid #060608;
          margin-left: -6px; display: flex; align-items: center; justify-content: center;
          font-size: 9px; font-weight: 700; color: #fff;
          font-family: 'Space Grotesk', sans-serif;
        }
        .su-avatar:first-child { margin-left: 0; }

        /* Login link */
        .su-login {
          text-align: center; margin-top: 24px;
          font-size: 13px; color: #334155;
        }
        .su-login a { color: #818cf8; text-decoration: none; font-weight: 600; transition: color 0.2s; }
        .su-login a:hover { color: #c7d2fe; }

        /* Footer */
        .su-footer {
          margin-top: 28px; text-align: center;
          font-size: 10px; color: #1e293b;
          letter-spacing: 0.1em; text-transform: uppercase;
          font-family: 'Space Grotesk', sans-serif;
        }
      `}</style>

      <div className="su-root">

        {/* ── LEFT DECORATIVE PANEL ── */}
        <aside className="su-left">
          <div className="su-left-grid" />
          <div className="su-left-glow" />
          <div className="su-left-corner-tl" />
          <div className="su-left-corner-br" />

          <div className="su-left-top">
            <div className="su-left-logo">MABARIN<span>.ID</span></div>
          </div>

          <div className="su-left-mid">
            <p className="su-left-eyebrow">E-Sports Platform</p>
            <h2 className="su-left-headline">
              DOMINATE<br />
              THE<br />
              <em>ARENA</em>
            </h2>
            <p className="su-left-desc">
              Platform turnamen e-sports terpercaya di Indonesia. Daftar, bertarung, dan raih kemenangan bersama ribuan player lainnya.
            </p>

            <div className="su-stats">
              <div>
                <div className="su-stat-num">12K+</div>
                <div className="su-stat-label">Active Players</div>
              </div>
              <div>
                <div className="su-stat-num">480+</div>
                <div className="su-stat-label">Tournaments</div>
              </div>
              <div>
                <div className="su-stat-num">99%</div>
                <div className="su-stat-label">Uptime</div>
              </div>
            </div>

            <div className="su-features">
              {[
                'Pembayaran instan & aman',
                'Turnamen berlangsung 24/7',
                'Support real-time via WhatsApp',
              ].map(f => (
                <div key={f} className="su-feature">
                  <div className="su-feature-dot" />
                  {f}
                </div>
              ))}
            </div>
          </div>

          <div className="su-left-bottom">
            <div className="su-badge">
              <span className="su-badge-dot" />
              480 players aktif sekarang
            </div>
          </div>
        </aside>

        {/* ── RIGHT FORM PANEL ── */}
        <main className="su-right">
          <div className="su-right-bg-blob su-blob-a" />
          <div className="su-right-bg-blob su-blob-b" />

          <Link href="/" className="su-back">
            <ChevronLeft size={14} /> Kembali
          </Link>

          <div className="su-form-wrap">

            {/* Mobile logo */}
            <div className="su-mobile-logo">
              <h1>MABARIN<span>.ID</span></h1>
              <p>Platform turnamen e-sports terpercaya</p>
            </div>

            {/* Form heading */}
            <div className="su-form-head">
              <h2 className="su-form-title">Buat akun baru</h2>
              <p className="su-form-sub">Gratis selamanya · Setup dalam 60 detik</p>
            </div>

            {/* Step indicator */}
            <div className="su-step-bar">
              <div className="su-step-seg done" />
              <div className="su-step-seg active" />
              <div className="su-step-seg" />
              <span className="su-step-label">Langkah 1 dari 3</span>
            </div>

            <form action={signup}>
              <div className="su-fields">

                {/* Full Name */}
                <div className="su-field">
                  <span className="su-label">Nama Lengkap</span>
                  <div className={`su-input-wrap ${focused === 'name' ? 'focused' : ''}`}>
                    <span className="su-input-icon"><User size={15} /></span>
                    <input
                      name="full_name" type="text" placeholder="Nama asli kamu"
                      required className="su-input"
                      onFocus={() => setFocused('name')} onBlur={() => setFocused(null)}
                    />
                  </div>
                </div>

                {/* Email & WA */}
                <div className="su-row">
                  <div className="su-field">
                    <span className="su-label">Email</span>
                    <div className={`su-input-wrap ${focused === 'email' ? 'focused' : ''}`}>
                      <span className="su-input-icon"><Mail size={14} /></span>
                      <input
                        name="email" type="email" placeholder="mail@example.com"
                        required className="su-input"
                        onFocus={() => setFocused('email')} onBlur={() => setFocused(null)}
                      />
                    </div>
                  </div>
                  <div className="su-field">
                    <span className="su-label">WhatsApp</span>
                    <div className={`su-input-wrap ${focused === 'phone' ? 'focused' : ''}`}>
                      <span className="su-input-icon"><Phone size={14} /></span>
                      <input
                        name="phone" type="tel" placeholder="0812xxxx"
                        required className="su-input"
                        onFocus={() => setFocused('phone')} onBlur={() => setFocused(null)}
                      />
                    </div>
                  </div>
                </div>

                {/* Password */}
                <div className="su-field">
                  <span className="su-label">Password</span>
                  <div className={`su-input-wrap ${focused === 'pass' ? 'focused' : ''}`}>
                    <span className="su-input-icon"><Lock size={15} /></span>
                    <input
                      name="password" type="password" placeholder="Min. 8 karakter"
                      required className="su-input"
                      onFocus={() => setFocused('pass')} onBlur={() => setFocused(null)}
                    />
                  </div>
                </div>

              </div>

              {/* Role */}
              <div style={{ marginBottom: '20px' }}>
                <p className="su-role-title">Daftar Sebagai</p>
                <div className="su-roles">
                  {[
                    { id: 'player', label: 'Player', icon: <Trophy size={18} /> },
                    { id: 'admin', label: 'Admin', icon: <Rocket size={18} /> },
                    { id: 'reseller', label: 'Reseller', icon: <Users size={18} /> },
                  ].map(r => (
                    <label key={r.id} className="su-role-label">
                      <input
                        type="radio" name="role" value={r.id}
                        className="su-role-input"
                        defaultChecked={r.id === 'player'}
                        onChange={() => setSelectedRole(r.id)}
                      />
                      <div className="su-role-box">
                        <span className="su-role-icon">{r.icon}</span>
                        <span className="su-role-name">{r.label}</span>
                        <span className="su-role-check">
                          <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                            <polyline points="1.5,4 3.2,6 6.5,2" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Submit */}
              <button type="submit" className="su-btn">
                Buat Akun Sekarang <ArrowRight size={17} />
              </button>

              {/* Social proof */}
              <div className="su-social-proof">
                <div className="su-avatars">
                  {['#6366f1','#8b5cf6','#ec4899','#f59e0b','#22c55e'].map((c,i) => (
                    <div key={i} className="su-avatar" style={{ background: c }}>
                      {['AJ','RD','SI','MK','YP'][i]}
                    </div>
                  ))}
                </div>
                <span>+12.000 player sudah bergabung</span>
              </div>

            </form>

            {/* Login link */}
            <p className="su-login">
              Sudah punya akun? <Link href="/login">Masuk sekarang</Link>
            </p>

            <p className="su-footer">© 2026 Mabarin.id · Safe & Instant</p>
          </div>
        </main>
      </div>
    </>
  )
}