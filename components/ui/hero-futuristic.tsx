"use client";

import { WebGLShader } from "@/components/ui/web-gl-shader";
import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { User, ArrowRight } from "lucide-react";
import Link from "next/link";

export const HeroFuturistic = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const revealRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(revealRef.current, 
        { filter: "blur(12px)", opacity: 0, y: 15 },
        { filter: "blur(0px)", opacity: 1, y: 0, duration: 1.4, ease: "expo.out" }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative min-h-screen w-full bg-black flex flex-col justify-between selection:bg-blue-600 selection:text-white overflow-hidden px-6 md:px-20 py-8">
      
      {/* WebGL Arka Plan */}
      <div className="fixed inset-0 z-0 pointer-events-none">
         <WebGLShader />
      </div>

      {/* Üst Menü / Logo */}
      <nav className="relative z-20 w-full max-w-[1400px] mx-auto flex justify-between items-center py-6">
        <Link href="/" className="flex items-center group">
          <img 
            src="/selez-logo.jpg" 
            alt="Selez Digital" 
            style={{ imageRendering: 'auto' }}
            className="h-16 md:h-24 w-auto object-contain transition-transform duration-300 group-hover:scale-105 filter contrast-125" 
          />
        </Link>

        <div className="hidden md:flex items-center gap-12">
          <div className="flex gap-10 text-xs md:text-sm tracking-[0.2em] uppercase font-bold text-white/70">
            <Link href="#hizmetler" className="hover:text-white transition-colors">Hizmetler</Link>
            <Link href="#hakkimizda" className="hover:text-white transition-colors">Hakkımızda</Link>
            <Link href="#iletisim" className="hover:text-white transition-colors">İletişim</Link>
          </div>
          <Link href="https://app.selezdigital.com/login" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 text-xs md:text-sm tracking-[0.15em] uppercase font-bold border border-white/30 px-8 py-3.5 rounded-full bg-white/[0.04] hover:bg-white hover:text-black hover:border-white transition-all duration-300 backdrop-blur-md">
            <User size={15} />
            <span>Giriş Yap</span>
          </Link>
        </div>
      </nav>

      {/* Ana İçerik */}
      <div ref={revealRef} className="relative z-10 w-full max-w-[1400px] mx-auto flex flex-col justify-center my-auto py-12">
        
        <div className="absolute -inset-16 bg-black/50 blur-3xl -z-10 rounded-full pointer-events-none" />

        <div className="mb-6 flex items-center gap-3">
          <div className="h-[2px] w-10 bg-blue-500 rounded-full" />
          <span className="font-mono text-xs tracking-[0.3em] text-blue-400 uppercase font-bold">
            AI Automation // Growth Engineering // Digital Systems
          </span>
        </div>

        <div className="w-full mb-6">
          <h1 className="text-[clamp(3.2rem,7.5vw,8rem)] font-black tracking-tighter text-white leading-[0.95] uppercase" style={{ fontFamily: "Impact, 'Arial Black', sans-serif", fontStretch: "condensed" }}>
            Dijital sistemlerle <br />
            <span className="italic font-normal tracking-normal text-white drop-shadow-[0_0_25px_rgba(255,255,255,0.7)]">
              büyüyoruz.
            </span>
          </h1>
        </div>

        <div className="max-w-2xl mb-8">
          <p className="text-white/70 text-base md:text-lg font-normal leading-relaxed">
            Selez Digital; yapay zekâ otomasyonu, <span className="text-white font-medium underline underline-offset-4 decoration-blue-500">lead generation</span>, CRM ve satış altyapılarıyla markanızı geleceğe taşır.
          </p>
        </div>

        <div>
          <Link href="#iletisim" className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.2em] font-bold text-white border border-white/20 px-7 py-3.5 rounded-full bg-white/[0.04] backdrop-blur-md hover:bg-white hover:text-black hover:border-white transition-all duration-300 group">
            <span>İletişime Geç</span>
            <ArrowRight size={14} className="transform transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

      </div>

      <div className="relative z-20 w-full max-w-[1400px] mx-auto flex justify-between items-center text-[11px] font-mono text-white/30 uppercase tracking-widest pt-4 border-t border-white/5">
        <span>© 2026 Selez Digital</span>
        <span>All Rights Reserved</span>
      </div>

    </section>
  );
};