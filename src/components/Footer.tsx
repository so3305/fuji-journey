const footerLinks = [
  { href: "#area", label: "エリア紹介" },
  { href: "#spots", label: "スポット" },
  { href: "#seasons", label: "季節の見どころ" },
  { href: "#activities", label: "アクティビティ" },
  { href: "#course", label: "モデルコース" },
  { href: "#access", label: "アクセス" },
];

export default function Footer() {
  return (
    <footer className="bg-fuji-navy text-white">
      <div className="bg-fuji-red/90 text-white text-center py-2.5 px-6">
        <p className="text-xs tracking-[0.2em] font-sans">
          SAMPLE SITE — このサイトはWebデザインのサンプルです。掲載情報はすべて架空のものです。
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-10 mb-14">
          <div className="md:col-span-2">
            <div className="mb-5">
              <p className="text-xl font-serif font-bold tracking-[0.2em] mb-1">FUJI JOURNEY</p>
              <p className="text-white/40 text-[11px] tracking-[0.15em] font-sans">
                静岡県 観光ガイド
              </p>
            </div>
            <div className="w-8 h-px bg-fuji-red mb-5" />
            <p className="text-white/50 text-sm font-sans leading-loose max-w-md">
              富士山・三保の松原から伊豆半島の温泉と海、浜名湖まで。静岡県の多彩な魅力をご紹介します。四季折々の絶景、体験アクティビティ、モデルコースなど、旅のご参考にどうぞ。
            </p>
          </div>

          <div>
            <p className="text-[10px] tracking-[0.3em] font-sans text-white/40 mb-5">NAVIGATION</p>
            <ul className="flex flex-col gap-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/60 hover:text-white text-sm font-sans transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs font-sans">
            © 2025 FUJI JOURNEY. このサイトはサンプルです。
          </p>
          <p className="text-white/20 text-xs font-sans tracking-wide">
            Designed &amp; Developed as a Web Design Sample
          </p>
        </div>
      </div>
    </footer>
  );
}
