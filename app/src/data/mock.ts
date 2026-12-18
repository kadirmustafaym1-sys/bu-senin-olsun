export type District = "Merkez" | "Melikgazi" | "Kocasinan" | "Talas" | "Gesi" | "Erciyes";

export type MissionKind = "keşif" | "zihin" | "fotoğraf" | "lezzet";

export interface Mission {
  id: string;
  order: number;
  title: string;
  district: District;
  kind: MissionKind;
  points: number;
  difficulty: "Kolay" | "Orta" | "Zor";
  lat: number;
  lng: number;
  duration: string;
  story: string;
  clue: string;
  hint: string;
  options: string[];
  answer: string;
  image: string;
  accent: string;
  safety: string;
}

export interface Store {
  id: string;
  name: string;
  district: District;
  address: string;
  lat: number;
  lng: number;
  hours: string;
  stock: number;
}

export interface Reward {
  id: string;
  title: string;
  partner: string;
  description: string;
  points: number;
  category: "Kupon" | "Deneyim" | "Ürün" | "Rozet";
  image: string;
  code: string;
  expires: string;
  color: string;
}

export interface Leader {
  id: string;
  name: string;
  points: number;
  avatar: string;
  district: string;
  isYou?: boolean;
}

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  time: string;
  unread: boolean;
  type: "mission" | "campaign" | "reward" | "system";
}

export const KAYSERI_CENTER: [number, number] = [38.7225, 35.489];

export const missions: Mission[] = [
  {
    id: "kale",
    order: 1,
    title: "Kalenin Gölgesi",
    district: "Merkez",
    kind: "keşif",
    points: 150,
    difficulty: "Kolay",
    lat: 38.7213,
    lng: 35.4885,
    duration: "20 dk",
    story:
      "Kayseri Kalesi'nin taş duvarları, şehrin en eski hikâyelerini fısıldar. Bugünkü görevin, kalenin gölgesinde yükselen meydanı bulmak.",
    clue:
      "Kalenin hemen dışında, saat kulesinin gölgesinde buluşan şehir meydanının adı ne?",
    hint: "Adında 'cumhuriyet' geçiyor; Kayseri'nin kalbi burada atıyor.",
    options: ["Cumhuriyet Meydanı", "Kültepe Meydanı", "Erciyes Meydanı", "Talas Meydanı"],
    answer: "Cumhuriyet Meydanı",
    image:
      "images/kale.jpg",
    accent: "#C96B4B",
    safety: "Kale çevresinde araç trafiğine dikkat et; gündüz saatlerinde oyna.",
  },
  {
    id: "hunat",
    order: 2,
    title: "Hunat'ın Taş Sırası",
    district: "Merkez",
    kind: "zihin",
    points: 200,
    difficulty: "Orta",
    lat: 38.7194,
    lng: 35.4897,
    duration: "20 dk",
    story:
      "Hunat Hatun Külliyesi, Selçuklu'nun taş işçiliğini bugüne taşıyor. Avludaki dört kapı, dört ayrı motifi saklıyor.",
    clue:
      "Avluda dört kapı var: Doğu, Batı, Kuzey, Güney. Motifler: geometri, bitki, yıldız, su. Geometri Doğu'da değil. Bitki Batı'da değil. Kuzey'de yıldız var. Su, Güney'de. Batı'daki motif hangisi?",
    hint: "Kuzey yıldız, Güney su. Geometri Doğu'da olamayacağına göre Batı'ya yerleşir.",
    options: ["Geometri", "Bitki", "Yıldız", "Su"],
    answer: "Geometri",
    image:
      "images/hunat.jpg",
    accent: "#5E7A64",
    safety: "İbadet alanlarında sessiz ol; çekim yapmadan önce izin iste.",
  },
  {
    id: "carsi",
    order: 3,
    title: "Kapalı Çarşı'da Bir İz",
    district: "Merkez",
    kind: "fotoğraf",
    points: 200,
    difficulty: "Orta",
    lat: 38.7212,
    lng: 35.4872,
    duration: "25 dk",
    story:
      "Kapalı Çarşı'nın labirent sokaklarında kaybolmak serbest. Ama önce eski bir çeşmenin adını bulmalısın.",
    clue:
      "Kayseri'nin eski çarşısında adı 'bürüngüz' olan tarihi yapı ne?",
    hint: "Bir çeşme; suyun sesi hâlâ duyulur.",
    options: ["Bürüngüz Çeşmesi", "Hunat Çeşmesi", "Kale Çeşmesi", "Gesi Çeşmesi"],
    answer: "Bürüngüz Çeşmesi",
    image:
      "images/carsi.jpg",
    accent: "#E8B44A",
    safety: "Kalabalıkta çantanı kontrol et; dar sokaklarda koşma.",
  },
  {
    id: "talas",
    order: 4,
    title: "Talas'ın Merdivenleri",
    district: "Talas",
    kind: "keşif",
    points: 200,
    difficulty: "Orta",
    lat: 38.6895,
    lng: 35.553,
    duration: "30 dk",
    story:
      "Talas, Erciyes'in eteklerinde yükselen bir seyir terası gibi. Merdivenlerden çıkarken şehrin siluetine bak.",
    clue:
      "Talas'ta, adını Mevlâna'dan alan ve en kalabalık mahallelerden biri olan mahalle hangisi?",
    hint: "Konya'daki büyük ozanın adı.",
    options: ["Mevlana Mahallesi", "Yunus Emre Mahallesi", "Hacı Bektaş Mahallesi", "Ahi Evran Mahallesi"],
    answer: "Mevlana Mahallesi",
    image:
      "images/talas2.jpg",
    accent: "#6D8FA8",
    safety: "Merdivenlerde kaymayan ayakkabı giy; su taşı.",
  },
  {
    id: "gesi",
    order: 5,
    title: "Gesi'nin Üç Kapısı",
    district: "Gesi",
    kind: "zihin",
    points: 300,
    difficulty: "Zor",
    lat: 38.733,
    lng: 35.59,
    duration: "30 dk",
    story:
      "Gesi'nin taş evleri, avlulara saklanmış hikâyelerle dolu. Üç evin kapısı, üç ayrı renkte.",
    clue:
      "A, B ve C taş evlerinin kapıları mavi, yeşil ve kahverengi. Mavi kapı A'da değil. Yeşil kapı C'de. Kahverengi kapı B'de değil. A'nın kapısı hangi renk?",
    hint: "C yeşilse A ve B'ye mavi ile kahverengi kalır. Mavi A'da olamaz.",
    options: ["Mavi", "Yeşil", "Kahverengi", "Sarı"],
    answer: "Kahverengi",
    image:
      "images/gesi.jpg",
    accent: "#B07A52",
    safety: "Taş yollar kaygan olabilir; avlulara izinsiz girme.",
  },
  {
    id: "erciyes",
    order: 6,
    title: "Erciyes'in Nefesi",
    district: "Erciyes",
    kind: "fotoğraf",
    points: 300,
    difficulty: "Zor",
    lat: 38.533,
    lng: 35.45,
    duration: "1 sa 30 dk",
    story:
      "Erciyes, Kayseri'nin ufuk çizgisi. Zirveye çıkmak zorunda değilsin; ama doğanın sesini duyacak kadar yaklaş.",
    clue:
      "Kayseri'nin batısında yükselen, kışın kayak merkezi olarak kullanılan dağın adı ne?",
    hint: "Adı, şehrin siluetinde her yerde.",
    options: ["Erciyes", "Hasan Dağı", "Melendiz", "Aladağlar"],
    answer: "Erciyes",
    image:
      "images/erciyes.jpg",
    accent: "#6D8FA8",
    safety: "Hava koşullarını kontrol et; kışın rehbersiz yola çıkma.",
  },
  {
    id: "universite",
    order: 7,
    title: "Üniversite Rotası",
    district: "Melikgazi",
    kind: "keşif",
    points: 150,
    difficulty: "Kolay",
    lat: 38.7085,
    lng: 35.533,
    duration: "20 dk",
    story:
      "Kayseri'nin genç kalbi kampüste atıyor. Bir kütüphane, bir çim alan, bir kahve… Şehrin geleceği burada.",
    clue:
      "Kayseri'nin en büyük üniversitesinin adı nedir?",
    hint: "Adı, şehrin sembol dağıyla aynı kökten geliyor.",
    options: ["Erciyes Üniversitesi", "Kayseri Üniversitesi", "Melikgazi Üniversitesi", "Talas Üniversitesi"],
    answer: "Erciyes Üniversitesi",
    image:
      "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1400&q=80",
    accent: "#5E7A64",
    safety: "Kampüs içinde yaya yollarını kullan; dersliklere izinsiz girme.",
  },
  {
    id: "lezzet",
    order: 8,
    title: "Lezzet Durağı",
    district: "Kocasinan",
    kind: "lezzet",
    points: 200,
    difficulty: "Kolay",
    lat: 38.735,
    lng: 35.465,
    duration: "25 dk",
    story:
      "Kayseri sofrası, bir şehrin hafızasıdır. Bugünkü görevin, o hafızadan bir tadı bulmak.",
    clue:
      "Kayseri'nin dünyaca ünlü, baharatlı ve kurutulmuş et ürünü hangisi?",
    hint: "Kahvaltıda da yenir; adı 'bastırma' ile akraba.",
    options: ["Pastırma", "Sucuk", "Mantı", "Yağlama"],
    answer: "Pastırma",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1400&q=80",
    accent: "#C96B4B",
    safety: "Alerjin varsa ürün içeriğini sor; açık gıda tüketiminde dikkatli ol.",
  },
];

export const campaign = {
  id: "yildiz-urun",
  brand: "Usta Kayseri",
  title: "Yıldız Ürün",
  product: "Kayseri Sucuk 250 g",
  subtitle: "Rafta yıldızı bul, kodu okut, ürün senin olsun.",
  description:
    "Kayseri'nin yerel lezzeti Usta Kayseri, raflarda saklı 150 yıldızlı ürünü senin için ayırdı. Yıldız etiketli ürünü bul, kodu okut, kasada bedelsiz al.",
  dates: "1 – 14 Aralık 2026",
  code: "YILDIZ38",
  prize: "Ürün bedelsiz + 200 puan",
  image:
    "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1400&q=80",
  color: "#C96B4B",
  stores: [
    {
      id: "s1",
      name: "Anadolu Market",
      district: "Melikgazi" as District,
      address: "Sivas Cad. No: 42, Melikgazi",
      lat: 38.72,
      lng: 35.5,
      hours: "08:00 – 22:00",
      stock: 34,
    },
    {
      id: "s2",
      name: "Kervan Market",
      district: "Kocasinan" as District,
      address: "Sahabiye Mah. Ahievran Cad. No: 18",
      lat: 38.735,
      lng: 35.47,
      hours: "08:00 – 23:00",
      stock: 28,
    },
    {
      id: "s3",
      name: "Talas Market",
      district: "Talas" as District,
      address: "Mevlana Mah. Papatya Cad. No: 7",
      lat: 38.69,
      lng: 35.55,
      hours: "09:00 – 22:00",
      stock: 41,
    },
    {
      id: "s4",
      name: "Erciyes Market",
      district: "Gesi" as District,
      address: "Gesi Fatih Mah. Taş Evler Sok. No: 3",
      lat: 38.733,
      lng: 35.59,
      hours: "08:30 – 21:30",
      stock: 22,
    },
    {
      id: "s5",
      name: "Forum Kayseri Market",
      district: "Melikgazi" as District,
      address: "Forum Kayseri AVM, Zemin Kat",
      lat: 38.721,
      lng: 35.514,
      hours: "10:00 – 22:00",
      stock: 25,
    },
  ] as Store[],
};

export const rewards: Reward[] = [
  {
    id: "kahve",
    title: "Filtre Kahve",
    partner: "Kayseri Kahve",
    description: "Talas'taki mağazada herhangi bir filtre kahve.",
    points: 300,
    category: "Kupon",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80",
    code: "KAHVE-38",
    expires: "31 Aralık 2026",
     color: "#B07A52",
  },
  {
    id: "teleferik",
    title: "Erciyes Teleferik",
    partner: "Erciyes A.Ş.",
    description: "Tek yön teleferik bileti; hava koşullarına bağlı.",
    points: 900,
    category: "Deneyim",
    image:
      "https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?auto=format&fit=crop&w=900&q=80",
    code: "ERC-2026",
    expires: "28 Şubat 2027",
    color: "#6D8FA8",
  },
  {
    id: "kitap",
    title: "Şehir Oyunu El Kitabı",
    partner: "Bu Senin Olsun",
    description: "Numaralı ilk baskı; kargo dahil.",
    points: 800,
    category: "Ürün",
    image:
      "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=900&q=80",
    code: "KITAP-38",
    expires: "31 Mart 2027",
    color: "#E8B44A",
  },
  {
    id: "kahvalti",
    title: "Hafta Sonu Kahvaltısı",
    partner: "Gesi Sofrası",
    description: "2 kişilik serpme kahvaltı; rezervasyon gerekir.",
    points: 1200,
    category: "Deneyim",
    image:
      "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=900&q=80",
    code: "KAHVALTI-38",
    expires: "31 Ocak 2027",
    color: "#5E7A64",
  },
];

export const leaders: Leader[] = [
  { id: "l1", name: "Selin Y.", points: 2450, avatar: "SY", district: "Talas" },
  { id: "l2", name: "Mert K.", points: 2210, avatar: "MK", district: "Melikgazi" },
  { id: "l3", name: "Zeynep A.", points: 1980, avatar: "ZA", district: "Kocasinan" },
  { id: "l4", name: "Can D.", points: 1760, avatar: "CD", district: "Merkez" },
  { id: "l5", name: "Sen", points: 1240, avatar: "SE", district: "Kayseri", isYou: true },
  { id: "l6", name: "Elif T.", points: 1180, avatar: "ET", district: "Gesi" },
  { id: "l7", name: "Burak S.", points: 1100, avatar: "BS", district: "Melikgazi" },
  { id: "l8", name: "Derya M.", points: 980, avatar: "DM", district: "Talas" },
];

export const notifications: NotificationItem[] = [
  {
    id: "n1",
    title: "Yeni görev: Gesi'nin Taş Evleri",
    body: "Gesi rotası açıldı. 250 puan seni bekliyor.",
    time: "2 saat önce",
    unread: true,
    type: "mission",
  },
  {
    id: "n2",
    title: "Yıldız Ürün kampanyası başladı",
    body: "Usta Kayseri raflarında 150 yıldızlı ürün var.",
    time: "1 gün önce",
    unread: true,
    type: "campaign",
  },
  {
    id: "n3",
    title: "Haftalık liderlik açıklandı",
    body: "İlk 10'a girdin. Ödülünü Ödüller sekmesinden al.",
    time: "2 gün önce",
    unread: false,
    type: "reward",
  },
  {
    id: "n4",
    title: "Bugünün hazinesi açıldı",
    body: "Kayseri'de yeni bir hazine avı var. İpucunu oku, sıcak-soğukla bul.",
    time: "Az önce",
    unread: true,
    type: "mission",
  },
];

export const badges = [
  { id: "b1", name: "İlk Adım", desc: "İlk görevini tamamla", icon: "footprints", color: "#C96B4B", earned: true },
  { id: "b2", name: "Şehir Kaşifi", desc: "3 görev tamamla", icon: "map", color: "#5E7A64", earned: true },
  { id: "b3", name: "Yıldız Avcısı", desc: "İlk yıldız ürünü bul", icon: "star", color: "#E8B44A", earned: false },
  { id: "b4", name: "Kayseri Ustası", desc: "Tüm görevleri tamamla", icon: "crown", color: "#6D8FA8", earned: false },
  { id: "b5", name: "Sosyal Keşif", desc: "Bir görev fotoğrafı paylaş", icon: "camera", color: "#B07A52", earned: false },
  { id: "b6", name: "Erciyes", desc: "Erciyes görevini tamamla", icon: "mountain", color: "#6D8FA8", earned: false },
];

export const partners = [
  "Usta Kayseri",
  "Kayseri Kahve",
  "Gesi Sofrası",
  "Erciyes A.Ş.",
  "Anadolu Market",
  "Kervan Market",
  "Talas Market",
  "Forum Kayseri",
];

export const districtFilters: Array<"Tümü" | District> = [
  "Tümü",
  "Merkez",
  "Melikgazi",
  "Kocasinan",
  "Talas",
  "Gesi",
  "Erciyes",
];
