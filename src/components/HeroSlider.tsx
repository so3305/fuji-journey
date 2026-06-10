"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const slides = [
  {
    id: 0,
    image: "/images/hero-1.jpg",
    gradient: "linear-gradient(160deg, #0d2e1a 0%, #1b5c3a 50%, #3a9060 100%)",
    eyebrow: "SHIZUOKA WORLD HERITAGE",
    title: "世界遺産の地から、\n静岡の旅が始まる。",
    description: "三保の松原の松林越しに輝く富士山。\n悠久の歴史と自然が息づく、静岡へ。",
    cta: "旅をはじめる",
    ctaHref: "#area",
  },
  {
    id: 1,
    image: "/images/hero-2.jpg",
    gradient: "linear-gradient(160deg, #0a2e2e 0%, #1b4d4d 50%, #2d8b8b 100%)",
    eyebrow: "IZU PENINSULA",
    title: "伊豆の海が、\nあなたを待っている。",
    description: "断崖と碧い太平洋が生み出す、\n伊豆半島の絶景と温泉へ。",
    cta: "スポットを見る",
    ctaHref: "#spots",
  },
  {
    id: 2,
    image: "/images/hero-3.jpg",
    gradient: "linear-gradient(160deg, #1a2e0a 0%, #2d5a1e 50%, #4e8b3a 100%)",
    eyebrow: "SHIZUOKA TEA & MT.FUJI",
    title: "日本一の茶処で、\n富士山を見上げる。",
    description: "静岡が誇る緑の茶畑と雄大な富士山。\n日本ならではの美しい風景の中へ。",
    cta: "季節の見どころ",
    ctaHref: "#seasons",
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const slide = slides[current];

  return (
    <section className="relative h-screen min-h-[600px] overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('${slide.image}'), ${slide.gradient}`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1, ease: "easeInOut" }}
        />
      </AnimatePresence>

      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/10 to-black/60" />

      <div className="relative h-full flex items-center">
        <div className="max-w-7xl mx-auto px-6 w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              className="max-w-2xl"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.7, delay: 0.25 }}
            >
              <p className="text-white/60 text-[11px] md:text-xs tracking-[0.35em] uppercase font-sans mb-5">
                {slide.eyebrow}
              </p>
              <h1 className="text-white text-4xl md:text-6xl lg:text-7xl font-serif font-bold leading-tight mb-6">
                {slide.title.split("\n").map((line, i, arr) => (
                  <span key={i}>
                    {line}
                    {i < arr.length - 1 && <br />}
                  </span>
                ))}
              </h1>
              <p className="text-white/75 text-base md:text-lg leading-relaxed mb-8 whitespace-pre-line font-sans">
                {slide.description}
              </p>
              <a
                href={slide.ctaHref}
                className="inline-flex items-center gap-3 bg-fuji-red hover:bg-fuji-crimson text-white text-sm tracking-[0.15em] font-sans px-8 py-4 transition-colors duration-300"
              >
                {slide.cta}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-2.5">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`h-1 rounded-full transition-all duration-400 ${
              index === current ? "w-8 bg-white" : "w-3 bg-white/40 hover:bg-white/60"
            }`}
            aria-label={`スライド ${index + 1}`}
          />
        ))}
      </div>

      <div className="absolute bottom-10 right-8 hidden md:flex flex-col items-center gap-2.5 text-white/50">
        <span
          className="text-[10px] tracking-[0.3em] font-sans"
          style={{ writingMode: "vertical-rl" }}
        >
          SCROLL
        </span>
        <div className="w-px h-14 bg-white/20 overflow-hidden relative">
          <motion.div
            className="absolute top-0 left-0 w-full bg-white/70"
            style={{ height: "50%" }}
            animate={{ y: ["-100%", "200%"] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </div>
    </section>
  );
}
