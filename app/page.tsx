"use client"

import { HeroFuturistic } from "@/components/ui/hero-futuristic"
import { ArrowRight, User, Send } from "lucide-react"
import Link from "next/link"
import React, { useState } from "react"

export default function Home() {
  const [formStatus, setFormStatus] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus(true);
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-blue-600 selection:text-white overflow-x-hidden">
      
      {/* Fütüristik WebGL Hero Alanı (Logosu ve Menüsü İçinde Tertemiz Gelir) */}
      <HeroFuturistic />

      {/* 2. Selez Digital Hizmetler Alanı (Mavi Parıltılı Cam Kartlar) */}
      <section id="hizmetler" className="px-6 md:px-16 py-32 max-w-[1400px] mx-auto relative z-10 bg-transparent">
        <div className="mb-16">
          <p className="text-[0.65rem] tracking-[0.35em] uppercase text-blue-400 font-bold mb-4 font-mono">02 / Neler Yapıyoruz</p>
          <h2 className="text-4xl md:text-5xl font-light tracking-tight mb-6 text-white" style={{ fontFamily: "Impact, 'Arial Black', sans-serif", fontStretch: "condensed" }}>
            Büyüme için inşa edilen <br/>
            <em className="text-blue-400 italic font-normal">dijital sistemler.</em>
          </h2>
          <p className="text-white/60 max-w-lg text-[1.05rem] font-light leading-relaxed">
            Selez Digital, AI otomasyon ve satış sistemlerini tek bir dijital altyapıda birleştirir.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
          {[
            { id: "01", slug: "selez-ai", name: "Selez AI", type: "AI OTOMASYON", desc: "Tekrarlayan işleri otomasyona bırakıyor, yapay zekâyı günlük süreçlerine entegre ediyoruz." },
            { id: "02", slug: "selez-growth", name: "Selez Growth", type: "LEAD GENERATION", desc: "Doğru müşterilere ulaşan, nitelikli lead üreten ve büyümenizi hızlandıran sistemler." },
            { id: "03", slug: "selez-sales", name: "Selez Sales", type: "CRM & OTOMASYON", desc: "Gelen potansiyel müşterileri düzenli takip eden ve satış sürecini otomatikleştiren altyapı." },
            { id: "04", slug: "selez-social", name: "Selez Social", type: "SOCIAL MEDIA", desc: "Markanızın dijital görünürlüğünü güçlendiren, stratejik sosyal medya yönetim sistemleri." }
          ].map((srv) => (
            <Link 
              href={`/${srv.slug}`} 
              target="_blank"
              rel="noopener noreferrer"
              key={srv.id} 
              className="p-12 md:p-16 flex flex-col justify-between min-h-[350px] group block rounded-3xl bg-black/30 backdrop-blur-xl border border-white/10 hover:border-blue-500/80 hover:shadow-[0_0_40px_rgba(37,99,235,0.25)] hover:bg-blue-950/10 transition-all duration-500 shadow-2xl relative overflow-hidden"
            >
              {/* Kart Arkası Mavi Işıma Efekti */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/[0.08] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <div className="relative z-10">
                <span className="text-[0.65rem] tracking-[0.25em] font-mono font-bold text-white/40 mb-3 block group-hover:text-blue-400 transition-colors">{srv.id} — {srv.type}</span>
                <h3 className="text-3xl md:text-4xl font-normal text-white mb-6 tracking-tight group-hover:text-blue-200 transition-colors">{srv.name}</h3>
                <p className="text-white/50 text-[0.95rem] leading-relaxed max-w-sm font-light group-hover:text-white/90 transition-colors">{srv.desc}</p>
              </div>

              <div className="mt-12 flex items-center justify-between border-t border-white/10 pt-8 relative z-10 group-hover:border-blue-500/50 transition-colors">
                <span className="text-[0.65rem] tracking-[0.2em] font-mono uppercase text-white/40 group-hover:text-blue-400 transition-colors font-medium">Hizmeti Keşfet</span>
                <ArrowRight size={16} className="text-white/40 transform transition-all duration-500 group-hover:translate-x-2 group-hover:text-blue-400" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. İletişim Formu Alanı */}
      <section id="iletisim" className="px-6 md:px-16 py-32 max-w-5xl mx-auto relative z-10">
        <div className="p-8 md:p-16 rounded-3xl bg-black/40 backdrop-blur-2xl border border-white/10 relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/[0.05] to-transparent pointer-events-none" />
          
          <div className="max-w-xl mb-12 relative z-10">
            <p className="text-[0.65rem] tracking-[0.35em] uppercase text-blue-400 font-bold mb-3 font-mono">03 / İletişime Geçin</p>
            <h2 className="text-3xl md:text-4xl font-light tracking-tight text-white mb-4" style={{ fontFamily: "Impact, 'Arial Black', sans-serif", fontStretch: "condensed" }}>
              Projeyi birlikte <em className="text-blue-400 italic font-normal">başlatalım.</em>
            </h2>
            <p className="text-white/60 text-sm font-light">Formu doldurun, dijital sistemlerinizi kuralım.</p>
          </div>

          {formStatus ? (
            <div className="relative z-10 p-8 rounded-2xl bg-blue-500/10 border border-blue-500/30 text-center">
              <h3 className="text-xl font-medium text-white mb-2">Mesajınız Alındı!</h3>
              <p className="text-white/60 text-sm">En kısa sürede sizinle iletişime geçeceğiz.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="relative z-15 flex flex-col gap-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-xs uppercase tracking-wider text-white/50 font-mono">Adınız / Şirketiniz</label>
                  <input required type="text" placeholder="Selez Digital" className="bg-white/[0.03] border border-white/10 rounded-xl px-5 py-4 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs uppercase tracking-wider text-white/50 font-mono">E-Posta Adresi</label>
                  <input required type="email" placeholder="ornek@selezdigital.com" className="bg-white/[0.03] border border-white/10 rounded-xl px-5 py-4 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors" />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase tracking-wider text-white/50 font-mono">Proje Detayları</label>
                <textarea required rows={4} placeholder="AI otomasyonu veya büyüme altyapısı hakkında..." className="bg-white/[0.03] border border-white/10 rounded-xl px-5 py-4 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors resize-none"></textarea>
              </div>
              <div>
                <button type="submit" className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.2em] font-bold text-black bg-white px-8 py-4 rounded-full hover:bg-blue-500 hover:text-white transition-all duration-300 shadow-xl cursor-pointer">
                  <span>Gönder</span>
                  <Send size={14} />
                </button>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* Footer / Alt Bilgi */}
      <footer className="px-6 md:px-16 py-8 max-w-[1400px] mx-auto flex justify-between items-center text-[11px] font-mono text-white/30 uppercase tracking-widest border-t border-white/5 relative z-10">
        <span>© 2026 Selez Digital</span>
        <span>All Rights Reserved</span>
      </footer>

    </div>
  )
}