"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "3,776", unit: "m", label: "富士山の標高" },
  { value: "約20", unit: "か所", label: "温泉地" },
  { value: "四季", unit: "", label: "年間を通じた絶景" },
];

export default function About() {
  return (
    <section id="area" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-fuji-red text-[11px] tracking-[0.3em] uppercase font-sans mb-4">
              ABOUT SHIZUOKA
            </p>
            <h2 className="text-fuji-navy text-3xl md:text-4xl font-serif font-bold leading-snug mb-6">
              静岡県の魅力を、
              <br />
              ひとつひとつ。
            </h2>
            <div className="w-12 h-0.5 bg-fuji-red mb-6" />
            <p className="text-gray-600 leading-loose font-sans mb-4 text-sm md:text-base">
              日本の象徴・富士山から、温泉と自然の宝庫・伊豆半島、ウナギで有名な浜名湖まで。静岡県は東西約155kmに多彩な観光資源が詰まった魅力の地です。
            </p>
            <p className="text-gray-600 leading-loose font-sans text-sm md:text-base">
              東京から約90分のアクセスで、世界文化遺産の富士山・三保の松原、歴史的な城下町、そして豊かな海と山の自然が一度に楽しめます。
            </p>

            <div className="mt-10 grid grid-cols-3 gap-6">
              {stats.map((stat) => (
                <div key={stat.label} className="border-l-2 border-fuji-red pl-4">
                  <div className="flex items-baseline gap-1 text-fuji-navy">
                    <span className="text-2xl md:text-3xl font-serif font-bold">
                      {stat.value}
                    </span>
                    {stat.unit && (
                      <span className="text-xs font-sans">{stat.unit}</span>
                    )}
                  </div>
                  <p className="text-gray-400 text-xs mt-1 font-sans">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div
              className="w-full aspect-[4/3] rounded-2xl overflow-hidden"
              style={{
                backgroundImage:
                  "url('/images/about.jpg'), linear-gradient(135deg, #1b3a5c 0%, #3b6ea5 50%, #7aaed0 100%)",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <div className="w-full h-full flex items-end p-6 bg-gradient-to-t from-black/50 to-transparent">
                <div className="text-white">
                  <p className="text-[10px] tracking-[0.3em] font-sans mb-1 text-white/70">
                    静岡県
                  </p>
                  <p className="text-lg font-serif font-bold">日本平 展望台</p>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-6 -left-6 bg-fuji-navy text-white px-6 py-5 rounded-xl shadow-xl">
              <p className="text-[10px] tracking-[0.2em] font-sans text-white/50 mb-1">
                WORLD HERITAGE
              </p>
              <p className="text-sm font-serif font-bold">富士山・三保の松原</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
