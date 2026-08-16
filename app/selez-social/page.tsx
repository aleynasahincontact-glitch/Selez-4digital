"use client";

import Link from "next/link";
import { ArrowLeft, Sparkles, CheckCircle2 } from "lucide-react";
import { WebGLShader } from "@/components/ui/web-gl-shader";

export default function SelezSocialPage() {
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
          <span className="font-mono text-xs tracking-[0.3em] text-blue-400 uppercase font-bold">04 / SOCIAL MEDIA MANAGEMENT</span>
        </div>

        <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-8 uppercase" style={{ fontFamily: "Impact, 'Arial Black', sans-serif", fontStretch: "condensed" }}>
          Selez Social ile <br />
          <span className="italic font-normal tracking-normal text-white drop-shadow-[0_0_25px_rgba(255,255,255,0.7)]">
            Güçlü Dijital Duruş.
          </span>
        </h1>

        <p className="text-white/70 text-lg md:text-xl leading-relaxed mb-12 font-light">
          Markanızın sosyal medyadaki kimliğini profesyonel, estetik ve stratejik yönetim sistemleriyle zirveye taşıyor; kitlenizle kalıcı bir bağ kuruyoruz.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <div className="p-8 rounded-3xl bg-black/30 backdrop-blur-xl border border-white/10 shadow-2xl">
            <h3 className="text-xl font-medium mb-3 text-white">Stratejik Marka İletişimi</h3>
            <p className="text-white/60 text-sm font-light leading-relaxed">
              Rastgele gönderiler yerine markanızın vizyonunu yansıtan, hedef kitlenin dilinden anlayan profesyonel içerik takvimi ve kurgu yönetimi.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-black/30 backdrop-blur-xl border border-white/10 shadow-2xl">
            <h3 className="text-xl font-medium mb-3 text-white">Yüksek Etkileşim Kurguları</h3>
            <p className="text-white/60 text-sm font-light leading-relaxed">
              Algoritmaların severek öne çıkardığı, estetik ve modern görsel dille tasarlanmış, marka sadakati yaratan yaratıcı sosyal medya dinamikleri.
            </p>
          </div>
        </div>

        <div className="p-8 md:p-10 rounded-3xl bg-black/40 backdrop-blur-2xl border border-white/10 mb-12 shadow-2xl">
          <h3 className="text-xl font-medium mb-6 flex items-center gap-2">
            <Sparkles size={20} className="text-blue-400" />
            <span>Yönetim ve Optimizasyon Kapsamı</span>
          </h3>
          <ul className="flex flex-col gap-4 text-white/70 text-sm md:text-base font-light">
            <li className="flex items-start gap-3">
              <CheckCircle2 size={18} className="text-blue-400 mt-1 shrink-0" />
              <span>Kurumsal kimliğe tam uyumlu, estetik görsel ve metin tasarımı</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 size={18} className="text-blue-400 mt-1 shrink-0" />
              <span>Topluluk yönetimi, etkileşim artırma ve aktif geri dönüş stratejileri</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 size={18} className="text-blue-400 mt-1 shrink-0" />
              <span>Aylık büyüme, erişim ve etkileşim analiz raporlamaları</span>
            </li>
          </ul>
        </div>

        <Link href="/#iletisim" className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.2em] font-bold text-black bg-white px-8 py-4 rounded-full hover:bg-blue-500 hover:text-white transition-all duration-300 shadow-xl">
          <span>Sosyal Medya İçin Görüşelim</span>
        </Link>
      </div>
    </div>
  );
}