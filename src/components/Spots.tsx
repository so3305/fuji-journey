"use client";

import { motion } from "framer-motion";

const spots = [
  {
    id: 1,
    name: "三保の松原",
    nameEn: "MIHO NO MATSUBARA",
    tagline: "世界文化遺産の白砂青松",
    description:
      "うっそうと茂る松林の奥に富士山と駿河湾が広がる絶景。ユネスコ世界文化遺産に登録された静岡を代表する景勝地。",
    gradient: "linear-gradient(160deg, #0d3a2a 0%, #1b6a4a 50%, #4aaa7a 100%)",
    image: "/images/spot-miho.jpg",
  },
  {
    id: 2,
    name: "修善寺温泉",
    nameEn: "SHUZENJI ONSEN",
    tagline: "伊豆最古の温泉郷",
    description:
      "竹林の小径や桂川沿いの風情ある温泉街。弘法大師が開いたとされる伊豆最古の温泉地で、四季折々の美しさが楽しめる。",
    gradient: "linear-gradient(160deg, #1a2e0d 0%, #3a5c20 50%, #70a040 100%)",
    image: "/images/spot-shuzenji.jpg",
  },
  {
    id: 3,
    name: "下田 白浜海岸",
    nameEn: "SHIMODA SHIRAHAMA",
    tagline: "伊豆随一の透明な海",
    description:
      "エメラルドグリーンの透き通る海と白い砂浜が続く伊豆を代表するビーチ。開国の地・下田の歴史も感じられる南伊豆の楽園。",
    gradient: "linear-gradient(160deg, #0d2e4a 0%, #1a6090 50%, #3aaad0 100%)",
    image: "/images/spot-shimoda.jpg",
  },
  {
    id: 4,
    name: "久能山東照宮",
    nameEn: "KUNOZAN TOSHOGU",
    tagline: "断崖に建つ豪華絢爛な神社",
    description:
      "徳川家康が祀られた日本最初の東照宮。険しい断崖の上に建つ朱塗りの社殿と駿河湾を見下ろす絶景が訪れる人を魅了する。",
    gradient: "linear-gradient(160deg, #3a1a0a 0%, #8a3020 50%, #c05030 100%)",
    image: "/images/spot-kunozan.jpg",
  },
  {
    id: 5,
    name: "浜名湖 弁天島",
    nameEn: "HAMANAKO BENTENJIMA",
    tagline: "湖上の鳥居と夕焼けの絶景",
    description:
      "浜名湖に浮かぶ弁天島の朱色の鳥居は静岡屈指の夕景スポット。湖畔のウナギ料理も名物で、海と湖が交わる独特の地形も見どころ。",
    gradient: "linear-gradient(160deg, #2a1a3a 0%, #5a3a80 50%, #c080c0 80%, #f0b040 100%)",
    image: "/images/spot-hamanako.jpg",
  },
  {
    id: 6,
    name: "富士山頂",
    nameEn: "MT. FUJI SUMMIT",
    tagline: "標高3,776mの御来光",
    description:
      "日本最高峰の山頂から望む御来光と雲海は一生に一度は体験したい絶景。7〜9月の登山シーズンに多くの登山者が世界遺産の頂を目指す。",
    gradient: "linear-gradient(160deg, #1a2040 0%, #3a508a 60%, #a0c0e0 100%)",
    image: "/images/spot-fujisan.jpg",
  },
];

export default function Spots() {
  return (
    <section id="spots" className="py-24 md:py-32 bg-fuji-snow">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-fuji-red text-[11px] tracking-[0.35em] uppercase font-sans mb-3">
            RECOMMENDED SPOTS
          </p>
          <h2 className="text-fuji-navy text-3xl md:text-4xl font-serif font-bold mb-4">
            おすすめスポット
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto font-sans text-sm">
            富士山から伊豆・浜松まで、静岡県の厳選スポットをご紹介します。
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {spots.map((spot, index) => (
            <motion.div
              key={spot.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div
                className="h-48 relative overflow-hidden"
                style={{
                  backgroundImage: `url('${spot.image}'), ${spot.gradient}`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                <div className="absolute inset-0 group-hover:bg-black/10 transition-colors duration-300" />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                  <p className="text-white/60 text-[10px] tracking-[0.25em] font-sans">
                    {spot.nameEn}
                  </p>
                  <h3 className="text-white text-xl font-serif font-bold">{spot.name}</h3>
                </div>
              </div>
              <div className="p-5">
                <p className="text-fuji-red text-xs tracking-wide font-sans mb-2">
                  {spot.tagline}
                </p>
                <p className="text-gray-500 text-sm leading-relaxed font-sans">
                  {spot.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
