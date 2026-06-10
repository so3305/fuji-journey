"use client";

import { motion } from "framer-motion";

const courses = [
  {
    type: "日帰りプラン",
    typeEn: "ONE DAY TRIP",
    title: "静岡市・三保の松原 日帰り旅",
    duration: "約10時間",
    description:
      "新幹線で東京から約1時間。世界遺産の三保の松原・久能山東照宮・日本平を巡り、清水港でご当地グルメを楽しむ充実の日帰りコース。",
    gradient: "linear-gradient(160deg, #0d2e1a 0%, #1b5c3a 100%)",
    image: "/images/course-daytrip.jpg",
    schedule: [
      { time: "07:00", spot: "東京駅出発", note: "新幹線こだま利用" },
      { time: "08:30", spot: "静岡駅到着", note: "バスで三保の松原へ" },
      { time: "10:00", spot: "三保の松原", note: "世界遺産の松林と富士山" },
      { time: "12:00", spot: "清水港でランチ", note: "さくらえび・しらす丼" },
      { time: "14:00", spot: "日本平展望台", note: "富士山と駿河湾のパノラマ" },
      { time: "15:30", spot: "久能山東照宮", note: "日本平ロープウェイで参拝" },
      { time: "18:30", spot: "東京着", note: "新幹線こだまで帰路" },
    ],
    highlights: ["三保の松原", "清水港グルメ", "日本平", "久能山東照宮"],
  },
  {
    type: "1泊2日プラン",
    typeEn: "TWO DAY TRIP",
    title: "伊豆温泉と海を満喫する1泊2日",
    duration: "1泊2日",
    description:
      "熱海から修善寺・下田まで伊豆半島をたっぷり楽しむプラン。温泉宿で一泊し、翌日は伊豆の海と城ヶ崎海岸の絶景を堪能する贅沢な旅。",
    gradient: "linear-gradient(160deg, #0d2e4a 0%, #1a5c8a 100%)",
    image: "/images/course-overnight.jpg",
    schedule: [
      { time: "1日目 09:00", spot: "熱海観光", note: "来宮神社・MOA美術館" },
      { time: "1日目 12:00", spot: "伊東でランチ", note: "金目鯛の煮付けを堪能" },
      { time: "1日目 15:00", spot: "修善寺 竹林の小径", note: "伊豆最古の温泉郷を散策" },
      { time: "1日目 17:00", spot: "修善寺温泉宿チェックイン", note: "渓谷を望む露天風呂" },
      { time: "2日目 09:00", spot: "城ヶ崎海岸", note: "断崖と碧い海の絶景" },
      { time: "2日目 12:00", spot: "下田 白浜海岸", note: "伊豆随一の透明な海" },
      { time: "2日目 16:00", spot: "帰路", note: "伊豆急・新幹線で帰宅" },
    ],
    highlights: ["熱海", "修善寺温泉", "城ヶ崎海岸", "下田の海"],
  },
];

export default function ModelCourse() {
  return (
    <section id="course" className="py-24 md:py-32 bg-fuji-sand">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-fuji-red text-[11px] tracking-[0.35em] uppercase font-sans mb-3">
            MODEL COURSE
          </p>
          <h2 className="text-fuji-navy text-3xl md:text-4xl font-serif font-bold mb-4">
            モデルコース
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto font-sans text-sm">
            旅のスタイルに合わせた、静岡おすすめプランをご紹介します。
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {courses.map((course, courseIndex) => (
            <motion.div
              key={course.type}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: courseIndex * 0.15 }}
              className="bg-white rounded-2xl overflow-hidden shadow-md"
            >
              <div
                className="h-48 relative"
                style={{
                  backgroundImage: `url('${course.image}'), ${course.gradient}`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-0 left-0 p-6 text-white">
                  <p className="text-[10px] tracking-[0.25em] font-sans mb-1 text-white/60">
                    {course.typeEn}
                  </p>
                  <h3 className="text-xl font-serif font-bold">{course.type}</h3>
                </div>
                <div className="absolute top-4 right-4 bg-black/30 backdrop-blur-sm text-white text-[11px] px-3 py-1 rounded-full font-sans">
                  {course.duration}
                </div>
              </div>

              <div className="p-6">
                <h4 className="text-fuji-navy text-lg font-serif font-bold mb-2">
                  {course.title}
                </h4>
                <p className="text-gray-500 text-sm font-sans mb-5 leading-relaxed">
                  {course.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-5">
                  {course.highlights.map((h) => (
                    <span
                      key={h}
                      className="bg-fuji-mist text-fuji-blue text-xs px-3 py-1 rounded-full font-sans"
                    >
                      {h}
                    </span>
                  ))}
                </div>

                <div className="border-t border-gray-100 pt-4">
                  <p className="text-[10px] tracking-[0.25em] text-fuji-red font-sans mb-3">
                    SCHEDULE
                  </p>
                  <div className="flex flex-col gap-2.5">
                    {course.schedule.slice(0, 4).map((item) => (
                      <div key={item.time} className="flex gap-3 text-sm font-sans">
                        <span className="text-fuji-red font-medium w-28 flex-shrink-0 text-xs">
                          {item.time}
                        </span>
                        <span className="text-fuji-navy font-medium text-xs">{item.spot}</span>
                      </div>
                    ))}
                    {course.schedule.length > 4 && (
                      <p className="text-gray-300 text-xs font-sans">
                        他 {course.schedule.length - 4} ヶ所...
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
