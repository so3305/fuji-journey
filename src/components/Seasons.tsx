"use client";

import { motion } from "framer-motion";

const seasons = [
  {
    id: "spring",
    label: "春",
    labelEn: "SPRING",
    period: "2月 – 5月",
    title: "河津桜と伊豆の春",
    description:
      "日本で最も早く咲く桜のひとつ、伊豆・河津の河津桜。2月上旬から濃いピンクの花が咲き乱れ、地面を彩る菜の花との共演が美しい。静岡の春は伊豆から始まる。",
    highlights: ["河津桜まつり（2月）", "狩野川沿いの桜並木", "三嶋大社の藤と桜"],
    gradient:
      "linear-gradient(160deg, #3a1040 0%, #8a3070 50%, #d080a0 80%, #f0c0cc 100%)",
    image: "/images/season-spring.jpg",
    accent: "#c9628a",
  },
  {
    id: "summer",
    label: "夏",
    labelEn: "SUMMER",
    period: "6月 – 9月",
    title: "伊豆の海と富士山登山",
    description:
      "透明度抜群の伊豆の海では、シーカヤックや磯遊び、ダイビングが人気。富士山の登山シーズン（7〜9月）も到来し、山頂からの御来光を求めて多くの登山者が集まる。",
    highlights: ["伊豆の海水浴・ダイビング", "富士山 登山シーズン", "浜名湖 ウォータースポーツ"],
    gradient:
      "linear-gradient(160deg, #0d2e4a 0%, #1a5c8a 50%, #2a8fc0 80%, #60c0e8 100%)",
    image: "/images/season-summer.jpg",
    accent: "#1e7aaa",
  },
  {
    id: "autumn",
    label: "秋",
    labelEn: "AUTUMN",
    period: "10月 – 11月",
    title: "紅葉と城下町めぐり",
    description:
      "赤や黄色に染まる山々と、掛川城・駿府城などの城郭の美しい秋。富士山麓の紅葉と初冠雪のコントラストも格別。茶畑が黄金色に輝く収穫の季節。",
    highlights: ["掛川城と紅葉", "富士山 初冠雪", "天城山のトレッキング"],
    gradient:
      "linear-gradient(160deg, #3a1a0a 0%, #8a3a1a 50%, #c87020 80%, #f0a030 100%)",
    image: "/images/season-autumn.jpg",
    accent: "#b86018",
  },
  {
    id: "winter",
    label: "冬",
    labelEn: "WINTER",
    period: "12月 – 2月",
    title: "熱海の夜景と温泉",
    description:
      "冬は温泉の季節。熱海のイルミネーションが街を彩り、海と夜景の絶景が楽しめる。修善寺や伊東の温泉宿でゆっくりと過ごす旅がおすすめ。",
    highlights: ["熱海イルミネーション", "修善寺・伊東の温泉", "富士山撮影の最高シーズン"],
    gradient:
      "linear-gradient(160deg, #0d1f3a 0%, #2a3a5a 50%, #4a6a90 80%, #90b8e0 100%)",
    image: "/images/season-winter.jpg",
    accent: "#3a6a9a",
  },
];

export default function Seasons() {
  return (
    <section id="seasons" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-fuji-red text-[11px] tracking-[0.35em] uppercase font-sans mb-3">
            FOUR SEASONS
          </p>
          <h2 className="text-fuji-navy text-3xl md:text-4xl font-serif font-bold mb-4">
            季節の見どころ
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto font-sans text-sm">
            静岡県は一年を通じて、それぞれの季節ならではの美しい景色が楽しめます。
          </p>
        </motion.div>

        {/* Season rows — image + text panel, alternating sides */}
        <div className="divide-y divide-gray-100">
          {seasons.map((season, index) => {
            const isReverse = index % 2 === 1;

            return (
              <motion.div
                key={season.id}
                className={`flex flex-col md:flex-row ${isReverse ? "md:flex-row-reverse" : ""}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
              >
                {/* 画像 — オーバーレイなし、ホバーでゆっくり拡大 */}
                <div className="relative overflow-hidden group w-full md:w-[58%] min-h-[260px] md:min-h-[400px] flex-shrink-0">
                  <div
                    className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105"
                    style={{
                      backgroundImage: `url('${season.image}'), ${season.gradient}`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }}
                  />
                </div>

                {/* テキストパネル */}
                <div className="flex flex-col justify-center w-full px-8 py-10 md:px-12 md:py-16 bg-white">
                  {/* ラベル */}
                  <p className="text-[10px] tracking-[0.4em] font-sans text-gray-300 mb-5 uppercase">
                    {season.labelEn}
                  </p>

                  {/* 大きな季節漢字（アクセントカラー） */}
                  <h3
                    className="font-serif font-bold leading-none mb-4 select-none"
                    style={{
                      fontSize: "clamp(4rem, 8vw, 7rem)",
                      color: season.accent,
                    }}
                  >
                    {season.label}
                  </h3>

                  {/* アクセントライン */}
                  <div className="h-[2px] w-10 mb-6" style={{ backgroundColor: season.accent }} />

                  {/* タイトル */}
                  <h4 className="text-fuji-navy text-lg md:text-xl font-serif font-bold mb-4">
                    {season.title}
                  </h4>

                  {/* 説明文 */}
                  <p className="text-gray-400 text-sm font-sans leading-loose mb-6 max-w-xs">
                    {season.description}
                  </p>

                  {/* ハイライト */}
                  <ul className="flex flex-col gap-2.5">
                    {season.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-gray-400 text-sm font-sans"
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                          style={{ backgroundColor: season.accent }}
                        />
                        {item}
                      </li>
                    ))}
                  </ul>

                  {/* 期間タグ */}
                  <p
                    className="mt-8 text-[11px] tracking-[0.2em] font-sans"
                    style={{ color: season.accent }}
                  >
                    {season.period}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
