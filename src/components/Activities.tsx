"use client";

import { motion } from "framer-motion";

const activities = [
  {
    name: "シーカヤック",
    description:
      "伊豆の断崖に囲まれた透明な入り江をシーカヤックで探索。静岡の海は透明度が高く、海底の岩礁まで見える美しさ。初心者向けガイドツアーも充実。",
    gradient: "linear-gradient(160deg, #0d2e4a 0%, #1a7080 100%)",
    image: "/images/activity-canoe.jpg",
  },
  {
    name: "トレッキング",
    description:
      "天城山の深い森やわさび田が広がる清流沿いのコースなど、静岡の山々には変化に富んだトレッキングルートが豊富。四季折々の自然を五感で楽しめる。",
    gradient: "linear-gradient(160deg, #1a3a0d 0%, #2d6a2a 100%)",
    image: "/images/activity-hiking.jpg",
  },
  {
    name: "キャンプ",
    description:
      "富士山を正面に望む絶好のロケーションでのキャンプ。満天の星空と夜明けの富士山——日常では味わえない贅沢な自然体験が静岡で叶う。",
    gradient: "linear-gradient(160deg, #2a1a0d 0%, #6a3d1a 100%)",
    image: "/images/activity-camping.jpg",
  },
  {
    name: "温泉",
    description:
      "熱海・修善寺・伊東など全国有数の温泉地が集まる静岡。山の渓谷を望む露天風呂、海を一望するリゾート温泉など、個性豊かな湯処で旅の疲れを癒せる。",
    gradient: "linear-gradient(160deg, #3a0d0d 0%, #8a2a1a 100%)",
    image: "/images/activity-onsen.jpg",
  },
];

export default function Activities() {
  return (
    <section id="activities" className="py-24 md:py-32 bg-fuji-snow">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-fuji-red text-[11px] tracking-[0.35em] uppercase font-sans mb-3">
            ACTIVITIES
          </p>
          <h2 className="text-fuji-navy text-3xl md:text-4xl font-serif font-bold mb-4">
            体験・アクティビティ
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto font-sans text-sm">
            海・山・温泉——静岡だからこそ体験できる、多彩なアクティビティ。
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {activities.map((activity, index) => (
            <motion.div
              key={activity.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div
                className="h-44 relative"
                style={{
                  backgroundImage: `url('${activity.image}'), ${activity.gradient}`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />
              <div className="p-5">
                <h3 className="text-fuji-navy text-lg font-serif font-bold mb-2">
                  {activity.name}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed font-sans">
                  {activity.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
