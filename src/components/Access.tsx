const accessMethods = [
  {
    icon: "🚆",
    title: "新幹線・電車",
    routes: [
      {
        from: "東京駅",
        to: "熱海駅",
        duration: "約40分",
        detail: "新幹線こだま（JR東海道新幹線）",
      },
      {
        from: "東京駅",
        to: "静岡駅",
        duration: "約1時間",
        detail: "新幹線こだま（JR東海道新幹線）",
      },
      {
        from: "東京駅",
        to: "浜松駅",
        duration: "約1時間30分",
        detail: "新幹線こだま（JR東海道新幹線）",
      },
    ],
  },
  {
    icon: "🚌",
    title: "高速バス",
    routes: [
      {
        from: "新宿バスタ",
        to: "河口湖駅",
        duration: "約2時間",
        detail: "高速バス（富士急バス・京王バス）",
      },
      {
        from: "東京駅",
        to: "伊豆・下田",
        duration: "約3時間",
        detail: "高速バス（東海バス）",
      },
      {
        from: "東京駅",
        to: "浜松",
        duration: "約3時間30分",
        detail: "高速バス（遠鉄バス）",
      },
    ],
  },
  {
    icon: "🚗",
    title: "お車",
    routes: [
      {
        from: "東京",
        to: "熱海・伊豆",
        duration: "約1時間30分",
        detail: "東名高速 → 小田原厚木道路 → 熱海方面",
      },
      {
        from: "東京",
        to: "静岡市",
        duration: "約2時間",
        detail: "東名高速 → 新東名高速（静岡 IC）",
      },
      {
        from: "大阪",
        to: "静岡市",
        duration: "約3時間",
        detail: "名神高速 → 東名高速（静岡 IC）",
      },
    ],
  },
];

export default function Access() {
  return (
    <section id="access" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="text-fuji-red text-[11px] tracking-[0.35em] uppercase font-sans mb-3">
            ACCESS
          </p>
          <h2 className="text-fuji-navy text-3xl md:text-4xl font-serif font-bold mb-4">
            アクセス
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto font-sans text-sm">
            東京から約40分〜。静岡県内各エリアへの主な交通案内。
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {accessMethods.map((method) => (
            <div key={method.title} className="bg-fuji-snow rounded-2xl p-7">
              <div className="flex items-center gap-3 mb-6">
                <span className="text-3xl">{method.icon}</span>
                <h3 className="text-fuji-navy text-base font-serif font-bold">
                  {method.title}
                </h3>
              </div>
              <div className="flex flex-col gap-5">
                {method.routes.map((route) => (
                  <div key={route.from + route.to} className="border-l-2 border-fuji-red pl-4">
                    <div className="flex items-baseline gap-2 mb-1 flex-wrap">
                      <span className="text-fuji-navy text-sm font-sans font-medium">
                        {route.from}
                      </span>
                      <span className="text-gray-300 text-xs">→</span>
                      <span className="text-fuji-navy text-sm font-sans font-medium">
                        {route.to}
                      </span>
                    </div>
                    <p className="text-fuji-red text-xs font-sans font-medium mb-1">
                      {route.duration}
                    </p>
                    <p className="text-gray-400 text-xs font-sans leading-relaxed">
                      {route.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div
          className="mt-12 rounded-2xl overflow-hidden h-64 md:h-96"
          style={{
            backgroundImage: "url('/images/map-shizuoka.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
      </div>
    </section>
  );
}
