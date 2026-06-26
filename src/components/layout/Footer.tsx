import Link from "next/link";
import { siteData } from "@/config/siteData";
import { IceCream, MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-brand-brown text-brand-light pt-16 pb-8 px-6 md:px-12 rounded-t-[2rem] md:rounded-t-[4rem] mt-24">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="flex items-center gap-4 bg-white/5 p-6 rounded-2xl">
            <Mail className="text-[#FFD700]" />
            <span>{siteData.contact.email}</span>
          </div>
          <div className="flex items-center gap-4 bg-white/5 p-6 rounded-2xl">
            <MapPin className="text-[#FFD700]" />
            <span>{siteData.contact.address}</span>
          </div>
          <div className="flex items-center gap-4 bg-white/5 p-6 rounded-2xl">
            <Phone className="text-[#FFD700]" />
            <span>{siteData.contact.phone}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <IceCream size={32} />
              <span className="text-2xl font-black tracking-tighter">メルツィー</span>
            </div>
            <p className="text-brand-light/70 text-sm leading-relaxed mb-6">
              Creamoraでは、新鮮な牛乳、最高級の材料、そして慎重に完成されたレシピを使って、一杯一杯のアイスクリームに情熱を注いでいます。クリーミーな定番からエキサイティングな新しいフレーバーまで、私たちの目標は、一口ごとに喜びをもたらす甘い瞬間を作り出すことです。
            </p>
            <div className="flex gap-4">
              <a href={siteData.social.instagram} className="w-10 h-10 rounded-full bg-white text-brand-brown flex items-center justify-center hover:scale-110 transition-transform">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              <a href={siteData.social.facebook} className="w-10 h-10 rounded-full bg-white text-brand-brown flex items-center justify-center hover:scale-110 transition-transform">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href={siteData.social.twitter} className="w-10 h-10 rounded-full bg-white text-brand-brown flex items-center justify-center hover:scale-110 transition-transform">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-sm tracking-wider uppercase text-white/50">会社情報</h4>
            <ul className="space-y-4">
              {siteData.navigation.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-brand-light/80 hover:text-white transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-sm tracking-wider uppercase text-white/50">フレーバー</h4>
            <ul className="space-y-4">
              {siteData.flavors.map((flavor) => (
                <li key={flavor.name}>
                  <Link href="/#flavors" className="text-brand-light/80 hover:text-white transition-colors">
                    {flavor.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-sm tracking-wider">最高のお得な情報をチェック</h4>
            <p className="text-sm text-brand-light/70 mb-6">
              ニュースレターに登録して、限定オファー、割引、最新情報を見逃さないようにしましょう。
            </p>
            <form className="flex rounded-lg overflow-hidden border border-white/20" suppressHydrationWarning>
              <input 
                suppressHydrationWarning
                type="email" 
                placeholder="メールアドレス" 
                className="bg-transparent px-4 py-3 outline-none flex-grow text-sm"
              />
              <button suppressHydrationWarning className="bg-[#FFD700] text-brand-brown font-bold px-6 py-3 text-sm hover:bg-[#FFD700]/90 transition-colors">
                登録
              </button>
            </form>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10 text-sm text-brand-light/50">
          <p>© 2026 Meltzy. All Rights Reserved. | Designed By WRTeam Design</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            {siteData.footerLinks.map((link) => (
              <Link key={link.name} href={link.href} className="hover:text-white transition-colors">
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
