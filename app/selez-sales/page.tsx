"use client";

import Link from "next/link";
import { ArrowLeft, ShieldCheck, CheckCircle2 } from "lucide-react";
import { WebGLShader } from "@/components/ui/web-gl-shader";

export default function SelezSalesPage() {
  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-blue-600 selection:text-white px-6 md:px-20 py-16 relative overflow-hidden">
      
      {/* Arka Planda WebGL Shader Akışı */}
      <div className="fixed inset-0 z-0 pointer-events-none">
         <WebGLShader />
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <Link href="/" className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-mono text-white/50 hover:text-white transition-colors mb-12">
          <ArrowLeft size={14} />
          <span>Ana Sayfaya Dön</span>
        </Link>

        {/* Simgesiz / Minimal Başlık Alanı */}
        <div className="mb-6">
          <span className="font-mono text-xs tracking-[0.3em] text-blue-400 uppercase font-bold">03 / CRM & SATIŞ OTOMASYONU</span>
        </div>

        <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-8 uppercase" style={{ fontFamily: "Impact, 'Arial Black', sans-serif", fontStretch: "condensed" }}>
          Selez Sales ile <br />
          <span className="italic font-normal tracking-normal text-white drop-shadow-[0_0_25px_rgba(255,255,255,0.7)]">
            Satışları Hızlandırın.
          </span>
        </h1>

        <p className="text-white/70 text-lg md:text-xl leading-relaxed mb-12 font-light">
          Gelen potansiyel müşterileri anlık takip eden, müşteri ilişkilerini kusursuz yöneten ve satış kapanış oranlarını en üst seviyeye çıkaran akıllı CRM altyapısı.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <div className="p-8 rounded-3xl bg-black/30 backdrop-blur-xl border border-white/10 shadow-2xl">
            <h3 className="text-xl font-medium mb-3 text-white">Akıllı CRM Yönetimi</h3>
            <p className="text-white/60 text-sm font-light leading-relaxed">
              Müşterilerinizin geçmişini, taleplerini ve satın alma aşamalarını tek bir merkezi ekranda toplayarak satış ekibinizin verimliliğini maksimuma çıkarıyoruz.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-black/30 backdrop-blur-xl border border-white/10 shadow-2xl">
            <h3 className="text-xl font-medium mb-3 text-white">Oto-Takip ve Hatırlatıcılar</h3>
            <p className="text-white/60 text-sm font-light leading-relaxed">
              Hiçbir müşterinin unutulmadığı, doğru zamanda doğru teklifin sunulduğu otomatik tetikleyicilerle satış kaçırma ihtimalini sıfıra indiriyoruz.
            </p>
          </div>
        </div>

        <div className="p-8 md:p-10 rounded-3xl bg-black/40 backdrop-blur-2xl border border-white/10 mb-12 shadow-2xl">
          <h3 className="text-xl font-medium mb-6 flex items-center gap-2">
            <ShieldCheck size={20} className="text-blue-400" />
            <span>Altyapı ve Sistem Özellikleri</span>
          </h3>
          <ul className="flex flex-col gap-4 text-white/70 text-sm md:text-base font-light">
            <li className="flex items-start gap-3">
              <CheckCircle2 size={18} className="text-blue-400 mt-1 shrink-0" />
              <span>Satış hunisi (sales funnel) aşamalarının tam otomasyonu ve yönetimi</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 size={18} className="text-blue-400 mt-1 shrink-0" />
              <span>Tek tıkla profesyonel teklif, sözleşme ve faturalandırma entegrasyonları</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 size={18} className="text-blue-400 mt-1 shrink-0" />
              <span>Ekip performans ve satış kapanış hızı analiz raporları</span>
            </li>
          </ul>
        </div>

        <Link href="/#iletisim" className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.2em] font-bold text-black bg-white px-8 py-4 rounded-full hover:bg-blue-500 hover:text-white transition-all duration-300 shadow-xl">
          <span>Satış Altyapısı İçin Görüşelim</span>
        </Link>
      </div>
    </div>
  );
}