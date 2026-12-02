export const DEFAULT_SETTINGS = {
  venue: {
    name: "Chops Cafe&Pub",
    subtitle: "Beşiktaş · İstanbul",
    address: "Cihannüma Mah., Barbaros Bulvarı No: 67, 34353 Beşiktaş / İstanbul",
    phone: "+90 212 258 31 79",
    hours: "Hafta içi 12:00 – 02:00 · Hafta sonu 12:00 – 03:00",
    hoursEn: "Weekdays 12:00 – 02:00 · Weekends 12:00 – 03:00",
    happyHour: "Happy Hour 12:00 – 17:00 · Fıçı Biralarda",
    happyHourEn: "Happy Hour 12:00 – 17:00 · Draft Beers",
    coverImage: "https://menu.quickly.com.tr/media/chops-cafe-pub-besiktas/cover.png",
    mapsQuery: "Chops Cafe & Pub, Barbaros Bulvarı No:67, Beşiktaş, İstanbul",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Chops+Cafe+%26+Pub+Barbaros+Bulvari+67+Besiktas+Istanbul",
    mapsEmbedUrl:
      "https://maps.google.com/maps?q=Chops%20Cafe%20%26%20Pub%20Barbaros%20Bulvar%C4%B1%20No%2067%20Be%C5%9Fikta%C5%9F%20%C4%B0stanbul&t=&z=16&ie=UTF8&iwloc=&output=embed",
  },
  wifi: {
    ssid: "ChopsBJK",
    password: "Chops2009",
    note: "Ücretsiz misafir Wi-Fi ağı",
  },
  payments: {
    methods: [
      "Kredi / Banka Kartı",
      "Nakit",
      "Pluxee (Sodexo)",
      "Setcard",
      "Sodexo",
    ],
    note: "Temassız ödeme ve yemek kartları geçerlidir.",
  },
  about: {
    title: "Chops Cafe&Pub Hakkında",
    description:
      "Barbaros Bulvarı üzerinde, Beşiktaş'ın enerjisini sıcak bir pub atmosferiyle buluşturan Chops Cafe&Pub; 12:00–17:00 arası fıçı biralarda Happy Hour, el yapımı burgerler, özel imza kokteyller ve maç keyfiyle her gün yanınızda.",
    highlights: [
      "Her gün 12:00–17:00 arası Fıçı Biralarda Happy Hour",
      "Hafta içi 12:00–02:00, hafta sonu 12:00–03:00 açık",
      "Kredi/banka kartı, nakit, Pluxee, Setcard ve Sodexo geçerlidir",
      "Ücretsiz yüksek hızlı Wi-Fi (ChopsBJK)",
    ],
  },
  reviews: {
    rating: 4.2,
    reviewCountLabel: "Misafir Yorumları",
    googleUrl:
      "https://www.google.com/maps/search/?api=1&query=Chops+Cafe+%26+Pub+Barbaros+Bulvari+67+Besiktas+Istanbul",
    tripadvisorUrl: "https://www.tripadvisor.com.tr/Restaurant_Review-g293974-d7828114-Reviews-Chops_Cafe_Pub-Istanbul.html",
    eksiUrl: "https://eksisozluk.com/chops--1301680",
    items: [
      {
        id: "rev-1",
        author: "Emre K.",
        rating: 5,
        date: "Google Yorumu",
        text: "Beşiktaş Çarşı'nın karmaşasından bir adım uzakta, arkadaşlarla rahatça oturup sohbet edebileceğiniz çok keyifli bir pub ortamı. Çalışanlar ilgili ve güler yüzlü.",
      },
      {
        id: "rev-2",
        author: "Selin A.",
        rating: 5,
        date: "Google Yorumu",
        text: "Maç günlerinde atmosferi harika oluyor. Atıştırmalık tabakları ve burgerleri taze, porsiyonlar doyurucu.",
      },
      {
        id: "rev-3",
        author: "Mert D.",
        rating: 4,
        date: "Google Yorumu",
        text: "Barbaros Bulvarı üzerinde ulaşımı çok kolay. Kokteylleri ve bira çeşitliliği Beşiktaş ortalamasının üzerinde, fiyat/performans dengesi gayet iyi.",
      },
    ],
  },
};

export const DEFAULT_CAMPAIGNS = [
  {
    kind: "campaign",
    event_date: "",
    title: "Fıçı Biralarda Happy Hour!",
    subtitle: "Her gün açılıştan 17:00'ye kadar (12:00 – 17:00)",
    body: "Chops Cafe&Pub'da her gün 12:00 – 17:00 saatleri arasında fıçı biralarda Happy Hour fırsatını kaçırmayın.",
    badge: "Happy Hour",
    image_url: "",
    cta_label: "Fıçı Biraları Gör",
    cta_target: "group:bar",
    is_active: true,
    show_popup: true,
    sort_order: 1,
  },
];

export function classifyCategory(title) {
  const t = String(title || "").toLocaleLowerCase("tr-TR");
  if (
    t.includes("kokteyl") ||
    t.includes("cocktail") ||
    t.includes("coktail") ||
    t.includes("coctail") ||
    t.includes("mocktail") ||
    t.includes("universal") ||
    t.includes("evrensel")
  ) {
    return "cocktails";
  }
  if (
    t.includes("bira") ||
    t.includes("beer") ||
    t.includes("şarap") ||
    t.includes("wine") ||
    t.includes("viski") ||
    t.includes("whisky") ||
    t.includes("whiskey") ||
    t.includes("votka") ||
    t.includes("vodka") ||
    t.includes("cin") ||
    t.includes("gin") ||
    t.includes("tekila") ||
    t.includes("tequila") ||
    t.includes("rom") ||
    t.includes("rum") ||
    t.includes("rakı") ||
    t.includes("raki") ||
    t.includes("likör") ||
    t.includes("liqueur") ||
    t.includes("shot") ||
    t.includes("shut") ||
    t.includes("konyak") ||
    t.includes("cognac") ||
    t.includes("alkol") ||
    t.includes("vermut") ||
    t.includes("aperol") ||
    t.includes("campari") ||
    t.includes("şampanya") ||
    t.includes("prosecco") ||
    t.includes("kampanyalar") ||
    t.includes("special offers")
  ) {
    return "bar";
  }
  if (
    t.includes("kahve") ||
    t.includes("coffee") ||
    t.includes("çay") ||
    t.includes("tea") ||
    t.includes("içecek") ||
    t.includes("beverage") ||
    t.includes("drink") ||
    t.includes("meşrubat") ||
    t.includes("soft") ||
    t.includes("limonata") ||
    t.includes("milkshake") ||
    t.includes("smoothie") ||
    t.includes("frozen") ||
    t.includes("frappe") ||
    t.includes("sıcak") ||
    t.includes("soğuk") ||
    t.includes("su ") ||
    t.includes("soda") ||
    t.includes("enerji") ||
    t.includes("red bull")
  ) {
    return "drinks";
  }
  return "food";
}

export function slugify(text) {
  const map = {
    ç: "c",
    ğ: "g",
    ı: "i",
    İ: "i",
    ö: "o",
    ş: "s",
    ü: "u",
    Ç: "c",
    Ğ: "g",
    Ö: "o",
    Ş: "s",
    Ü: "u",
  };
  return (
    String(text || "category")
      .replace(/[çğıİöşüÇĞÖŞÜ]/g, (c) => map[c] || c)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "category"
  );
}

export function formatPriceTRY(num) {
  const n = Number(num);
  if (!Number.isFinite(n)) return "₺0.00";
  return "₺" + n.toFixed(2);
}
