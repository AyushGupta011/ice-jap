export const siteData = {
  contact: {
    email: "support@meltzy.jp",
    phone: "+1 (234) 567-890", // Kept from design
    address: "123 street nikoba isumi park,japan", // Kept from design but can be localized
  },
  social: {
    instagram: "https://instagram.com/meltzy.jp",
    facebook: "https://facebook.com/meltzy.jp",
    twitter: "https://twitter.com/meltzy_jp",
  },
  navigation: [
    { name: "ホーム", href: "/" },
    { name: "フレーバー", href: "/#flavors" },
    { name: "お客様の声", href: "/#testimonials" },
    { name: "私たちについて", href: "/about" },
    { name: "お問い合わせ", href: "/contact" },
  ],
  footerLinks: [
    { name: "利用規約", href: "/terms" },
    { name: "プライバシーポリシー", href: "/privacy" },
  ],
  flavors: [
    { id: 1, name: "ベルギーチョコレート", description: "退廃的なチョコレートアイスクリーム", price: "¥1900", image: "/images/flavor_1.png" },
    { id: 2, name: "バニラビーン", description: "なめらかでクリーミーなマダガスカル産バニラ", price: "¥900",image: "/images/flavor_5.png" },
    { id: 3, name: "キャラメルスワール", description: "ベルベットのようなアイスクリームに豊かなキャラメルをブレンド", price: "¥1500", image: "/images/flavor_2.png" },
    { id: 4, name: "ベリー・チーズケーキ", description: "クリーミーなチーズケーキアイスクリーム", price: "¥1900", image: "/images/flavor_3.png" },
    { id: 5, name: "ピスタチオ・ディライト", description: "クリーミーなピスタチオアイスクリーム", price: "¥3900", image: "/images/flavor_4.png" },
  ],
  testimonials: [
    {
      id: 1,
      text: "「Meltzyを訪れるたびに、幸せの世界に足を踏み入れたような気分になります！フレーバーはとても濃厚でクリーミー。バニラビーンは昔ながらの完璧な魅力があり、チョコミントは私のお気に入りです。すべてのアイスクリームに愛が詰まっているのを本当に感じることができます。」",
      name: "エマ・ロドリゲス",
      avatar: "/images/avatar_emma.png",
      rating: 5
    }
  ],
  images: {
    hero: "/images/hero_ice_cream_nobg.png",
    story: "/images/story_image.png",
    ingredients: "/images/ingredients_ice_cream.png",
    instagram: [
      "/images/insta_1.png",
      "/images/insta_2.png",
      "/images/insta_3.png",
      "/images/insta_4.png",
    ]
  }
};
