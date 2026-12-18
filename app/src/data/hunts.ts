export type HuntDifficulty = "Zor" | "Çok zor" | "Efsane";

export interface HuntPoint {
  lat: number;
  lng: number;
  label: string;
}

export interface HuntStage {
  id: string;
  title: string;
  prompt: string;
  options: string[];
  answer: string;
  hint: string;
  code: string;
  explanation: string;
  inputType?: "choice" | "text";
  figure?: "grid5";
}

export interface Hunt {
  id: string;
  title: string;
  district: string;
  difficulty: HuntDifficulty;
  duration: string;
  distance: string;
  points: number;
  intro: string;
  story: string;
  clue: string;
  hint: string;
  stages: HuntStage[];
  fieldTitle: string;
  fieldNote: string;
  fieldCode: string;
  start: HuntPoint;
  target: HuntPoint;
  area: { lat: number; lng: number; radius: number };
  unlockRadius: number;
  reward: string;
  badge: string;
  image: string;
  accent: string;
  safety: string;
}

export const hunts: Hunt[] = [
  {
    id: "burunguz",
    title: "Kalenin Gölgesindeki Çeşme",
    district: "Merkez",
    difficulty: "Zor",
    duration: "30–40 dk",
    distance: "~700 m",
    points: 300,
    intro:
      "Kalenin gölgesinde, eski çarşının labirentinde bir çeşme var. Adı, suyun sesinden geliyor.",
    story:
      "Kayseri Kalesi'nin güney kapısından çık. Eski çarşının içinde, taş duvara gömülü bir çeşme ara. Kitabesindeki izi bul; suyun sesi sana yol gösterecek. Hedefi harita göstermez, sıcak-soğuk gösterecek.",
    clue:
      "Kalenin güneyinden eski çarşıya gir. Taş duvara gömülü, kitabesinde bir iz taşıyan çeşmeyi bul. Adını tahmin etmek zorunda değilsin; sıcak-soğuk seni ona götürecek.",
    hint:
      "Çeşme, kalenin gölgesinde ve eski çarşının içinde. Suyun sesini dinle; kalabalıkta gözden kaçabilir. Sıcaklık yükselmiyorsa yön değiştir, aynı sokakta ısrar etme.",
    stages: [
      {
        id: "b1",
        title: "Dört Dükkân",
        prompt:
          "Eski çarşıda yan yana dört dükkân var: A, B, C, D. Bakırcı, pastırmacı, kalaycı ve çarıkçı bu dükkânlarda.\n\n• Pastırmacı, bakırcının hemen solunda.\n• Kalaycı, çarıkçının hemen sağında.\n• A'da çarıkçı yok.\n• D'de pastırmacı yok.\n\nBuna göre D'de hangi esnaf var?",
        options: ["Bakırcı", "Pastırmacı", "Kalaycı", "Çarıkçı"],
        answer: "Kalaycı",
        hint:
          "İki ikiliyi (pastırma-bakır ve çarık-kalay) yan yana bloklar gibi düşün. A'da çarık olamayacağı için blokların hangi sıraya oturduğunu test et.",
        code: "K",
        explanation:
          "Pastırma-bakır A-B, çarık-kalay C-D olur. Ters denendiğinde A'da çarık olur; bu yasak. Yani D kalaycıdır.",
      },
      {
        id: "b2",
        inputType: "text",
        title: "Pastırma Terazisi",
        prompt:
          "Bir terazide 3 pastırma + 2 sucuk 1200 gram, 2 pastırma + 3 sucuk 1300 gram geliyor.\n\nBuna göre 1 pastırma kaç gramdır?",
        options: [],
        answer: "200",
        hint:
          "İki denklemi alt alta yaz. Birini 3, diğerini 2 ile çarpıp sucukları eşitle; pastırma tek başına kalsın.",
        code: "2",
        explanation:
          "3P + 2S = 1200; 2P + 3S = 1300. İlk denklemi 3, ikinciyi 2 ile çarp: 9P + 6S = 3600; 4P + 6S = 2600. Fark: 5P = 1000 → P = 200 gram.",
      },
      {
        id: "b3",
        title: "Kayıp Bakır Tepsi",
        prompt:
          "Çarşının üç esnafından biri bakır tepsiyi gizlice satmış. Yalnızca biri doğru söylüyor.\n\n• Hamdi: “Tepsiyi Salih sattı.”\n• Salih: “Ben satmadım.”\n• Recep: “Hamdi yalan söylüyor.”\n\nTepsiyi kim sattı?",
        options: ["Hamdi", "Salih", "Recep", "Hiçbiri"],
        answer: "Salih",
        hint:
          "Her şüpheliyi tek tek dene. Yalnızca bir ifadenin doğru kaldığı senaryoyu bul; iki doğru çıkan senaryoları ele.",
        code: "S",
        explanation:
          "Salih sattıysa Hamdi doğru, Salih yanlış, Recep yanlış olur. Tam bir doğru vardır; diğer senaryolarda iki doğru çıkar.",
      },
    ],
    fieldTitle: "Çeşmenin Taş Mührü",
    fieldNote:
      "Taşın alt köşesindeki oymada dört yapraklı bir motif ve 4 rakamı var. Bu rakam, kasa şifresinin son karakteridir.",
    fieldCode: "4",
    start: { lat: 38.7223, lng: 35.489, label: "Cumhuriyet Meydanı" },
    target: { lat: 38.7212, lng: 35.4872, label: "Gizli hedef" },
    area: { lat: 38.7217, lng: 35.4881, radius: 260 },
    unlockRadius: 35,
    reward: "300 puan + Kale Kaşifi rozeti",
    badge: "Kale Kaşifi",
    image: "images/carsi.jpg",
    accent: "#C96B4B",
    safety: "Çarşı kalabalığında çantana dikkat et; dar sokaklarda koşma.",
  },
  {
    id: "hunat",
    title: "Hunat'ın Taş Kitabesi",
    district: "Merkez",
    difficulty: "Çok zor",
    duration: "40–55 dk",
    distance: "~900 m",
    points: 400,
    intro:
      "Hunat Külliyesi'nin taş duvarları, Selçuklu'nun geometrik hafızasını taşıyor. Bir kitabe, bir ismin peşinde.",
    story:
      "Külliyenin avlusuna gir. Taş kitabelerin, kemerlerin ve kapı tokmaklarının arasında bir iz ara. Sıcak-soğuk seni doğru taşa götürecek; harita hedefi göstermeyecek.",
    clue:
      "Hunat'ın avlusunda, taş kitabeli bir kapının üzerindeki izi bul. Külliyeyi yaptıran kişiyi ara. Sıcak-soğuk, avlunun doğru kanadını gösterecek.",
    hint:
      "Avlunun kalabalık olmayan köşelerine bak; kitabe her zaman göz hizasında değil. Sıcaklık artmıyorsa avlunun diğer kanadına geç.",
    stages: [
      {
        id: "h1",
        title: "Dört Ustanın İfadesi",
        prompt:
          "Kitabeyi dört ustadan biri yaptı: Hattat, Nakkaş, Taşçı veya Kalemkâr. Aralarında yalnızca iki usta doğru söylüyor.\n\n• Hattat: “Nakkaş yaptı.”\n• Nakkaş: “Hattat yaptı.”\n• Taşçı: “Hattat yaptı.”\n• Kalemkâr: “Taşçı yapmadı.”\n\nKitabeyi kim yaptı?",
        options: ["Hattat", "Nakkaş", "Taşçı", "Kalemkâr"],
        answer: "Nakkaş",
        hint:
          "Her şüpheliyi tek tek dene ve kaç ifadenin doğru çıktığını say. Yalnızca iki doğru veren tek bir isim var.",
        code: "N",
        explanation:
          "Nakkaş yaptıysa Hattat doğru, Nakkaş yanlış, Taşçı yanlış, Kalemkâr doğru söyler. Tam iki doğru vardır; diğer isimlerde 0, 1 veya 3 doğru çıkar.",
      },
      {
        id: "h2",
        inputType: "text",
        title: "Avlunun Kareleri",
        prompt:
          "Hunat avlusunda 5×5'lik bir taş döşeme var. Bir kenarı 1, 2, 3, 4 ve 5 birim olan tüm kareleri say.\n\nToplam kare sayısının rakamlarını topla; çıkan sayının da rakamlarını topla. Hangi tek basamaklı sayıya ulaşırsın?",
        options: [],
        answer: "1",
        figure: "grid5",
        hint:
          "1×1: 25, 2×2: 16, 3×3: 9, 4×4: 4, 5×5: 1. Hepsini topla, sonra rakamlarını topla.",
        code: "1",
        explanation:
          "25 + 16 + 9 + 4 + 1 = 55. 5 + 5 = 10, 1 + 0 = 1. Şifre parçası 1.",
      },
      {
        id: "h3",
        inputType: "text",
        title: "İki Mum",
        prompt:
          "Hunat'ın avlusunda eşit boyda iki mum var. Biri 4 saatte, diğeri 6 saatte tamamen yanıyor. İkisi aynı anda yakılıyor.\n\nKaç saat sonra yavaş yanan mum, hızlı yananın tam iki katı uzunluğunda olur?",
        options: [],
        answer: "3",
        hint:
          "Mumların kalan boyunu 1 − t/4 ve 1 − t/6 olarak yaz. Yavaş yanan daha uzun kalacağı için 1 − t/6 = 2 × (1 − t/4) denklemini kur.",
        code: "3",
        explanation:
          "1 − t/6 = 2 − t/2 → t/2 − t/6 = 1 → t/3 = 1 → t = 3 saat. Şifre parçası 3.",
      },
    ],
    fieldTitle: "Kitabenin Gizli Mührü",
    fieldNote:
      "Kitabenin arka yüzünde altı köşeli bir yıldız ve 6 rakamı kazılı. Bu rakam, kasa şifresinin son karakteridir.",
    fieldCode: "6",
    start: { lat: 38.7208, lng: 35.4905, label: "Hunat Hatun Külliyesi" },
    target: { lat: 38.7194, lng: 35.4897, label: "Gizli hedef" },
    area: { lat: 38.7201, lng: 35.4901, radius: 220 },
    unlockRadius: 35,
    reward: "400 puan + Selçuklu İzi rozeti",
    badge: "Selçuklu İzi",
    image: "images/hunat.jpg",
    accent: "#5E7A64",
    safety: "İbadet alanlarında sessiz ol; çekim yapmadan önce izin iste.",
  },
  {
    id: "talas",
    title: "Talas'ın Seyir Defteri",
    district: "Talas",
    difficulty: "Çok zor",
    duration: "50–65 dk",
    distance: "~1,4 km",
    points: 450,
    intro:
      "Talas'ın merdivenleri, Erciyes'e doğru açılan bir seyir defteri gibi. Her basamak, şehre başka bir açıdan bakmanı sağlar.",
    story:
      "Mevlana Mahallesi'nden yukarı çık. Şehrin siluetine bakan bir noktada dur. Sıcak-soğuk seni seyir noktasına götürecek; hedef haritada görünmüyor.",
    clue:
      "Talas'ın merdivenlerinden çık. Şehre tepeden bakan bir noktada mola ver. Sıcak-soğuk seni doğru noktaya götürecek.",
    hint:
      "Yüksek noktalarda sıcaklık artıyorsa doğru yoldasın; merdivenler seni yukarı çıkarıyor. Soğursan ara sokaklara sapma, ana merdivene dön.",
    stages: [
      {
        id: "t1",
        inputType: "text",
        title: "Dört Yürüyüşçü",
        prompt:
          "Dört yürüyüşçü gece bir taş köprüden geçecek. Tek bir fener var ve aynı anda en fazla iki kişi geçebilir. İki kişi birlikte geçerse yavaş olanın hızıyla yürürler.\n\nSüreler: Ali 1 dk, Ayşe 2 dk, Mehmet 5 dk, Zeynep 10 dk.\n\nHerkes karşıya en az kaç dakikada geçer?",
        options: [],
        answer: "17",
        hint:
          "İki en yavaşı birlikte gönder, feneri hızlı biri geri getirsin. Klasik çözüm 17 dakikadır; adımları kur.",
        code: "8",
        explanation:
          "Ali + Ayşe geçer (2), Ali döner (1), Mehmet + Zeynep geçer (10), Ayşe döner (2), Ali + Ayşe geçer (2). Toplam 17 dk. 1 + 7 = 8.",
      },
      {
        id: "t2",
        inputType: "text",
        title: "Talas Saat Kulesi",
        prompt:
          "Talas'taki saat kulesi 6'da 6 kez vuruyor ve vuruşlar toplam 5 saniye sürüyor. 12'de 12 kez vurduğunda toplam kaç saniye sürer?\n\n(İlk vuruş anında başlar; vuruşlar arasındaki süre eşittir.)",
        options: [],
        answer: "11",
        hint:
          "6 vuruş arasında 5 aralık vardır. Bir aralığın süresini bul, sonra 12 vuruşun kaç aralık olduğunu say.",
        code: "2",
        explanation:
          "6 vuruş = 5 aralık; 5 saniye / 5 = 1 saniye/aralık. 12 vuruş = 11 aralık; 11 saniye. 1 + 1 = 2.",
      },
      {
        id: "t3",
        title: "Seyir Defteri",
        prompt:
          "Dört gezgin, Talas'ta dört ayrı noktaya gitti ve dört farklı içecek içti.\n\n• Ali, Dedeoğlu'na gitti.\n• Ali Dağı'na giden kahve içti.\n• Ayşe kahve içti.\n• Mehmet, Zincirli Kuyu'ya gitti.\n• Mevlana'ya giden limonata içti.\n• Zeynep ayran içmedi.\n• Ayşe, Mevlana'ya gitmedi.\n• Zeynep, Dedeoğlu'na gitmedi.\n• Ali çay içti.\n\nZeynep hangi içeceği içti?",
        options: ["Çay", "Kahve", "Ayran", "Limonata"],
        answer: "Limonata",
        hint:
          "Önce yerleri yerleştir: Ali Dedeoğlu, Mehmet Zincirli Kuyu. Ayşe kahve içtiğine göre Ali Dağı'na giden odur. Geriye Zeynep ve Mevlana kalır.",
        code: "L",
        explanation:
          "Ali Dedeoğlu, Mehmet Zincirli Kuyu. Kahve içen Ayşe, Ali Dağı'na gider. Zeynep'e Mevlana kalır; Mevlana'ya giden limonata içtiği için Zeynep limonata içer.",
      },
    ],
    fieldTitle: "Seyir Noktasının Mührü",
    fieldNote:
      "Tabelanın altındaki pirinç plakada 5 rakamı var. Bu rakam, kasa şifresinin son karakteridir.",
    fieldCode: "5",
    start: { lat: 38.691, lng: 35.548, label: "Talas Mevlana Mahallesi" },
    target: { lat: 38.6895, lng: 35.553, label: "Gizli hedef" },
    area: { lat: 38.6902, lng: 35.5505, radius: 400 },
    unlockRadius: 40,
    reward: "450 puan + Seyirci rozeti",
    badge: "Seyirci",
    image: "images/talas2.jpg",
    accent: "#6D8FA8",
    safety: "Merdivenlerde kaymayan ayakkabı giy; yanına su al.",
  },
  {
    id: "gesi",
    title: "Gesi'nin Kuş Evleri",
    district: "Gesi",
    difficulty: "Efsane",
    duration: "60–80 dk",
    distance: "~1,8 km",
    points: 500,
    intro:
      "Gesi'nin taş evleri, kuşlar için yapılmış küçük kapılarla dolu. Bir avluda saklı kuş evini bul.",
    story:
      "Gesi'nin taş sokaklarında yürü. Evlerin cephelerine oyulmuş küçük kuş evlerini ara. Sıcak-soğuk seni doğru cepheye götürecek; hedef haritada görünmüyor.",
    clue:
      "Taş evlerin cephelerindeki küçük oyukları bul. Bu oyuklar hangi hayvan için yapılmış? Sıcak-soğuk seni doğru kuş evine götürecek.",
    hint:
      "Kuş evleri genellikle cephenin üst kısmında; avlulara değil, sokaktan görünen cephelere bak. Sıcaklık artmıyorsa bir sonraki sokağa geç.",
    stages: [
      {
        id: "g1",
        inputType: "text",
        title: "Beş Kuş Evi",
        prompt:
          "Gesi'de sokak boyunca yan yana beş kuş evi var. Her birinin farklı bir rengi, farklı sayıda deliği (1–5) ve farklı bir kuş türü var.\n\n• Yeşil kuş evi en solda.\n• Kırmızı, Yeşil'in hemen sağında.\n• Kırmızı kuş evi 5 delikli.\n• Sarı kuş evi 1 delikli.\n• Mavi, Beyaz'ın hemen solunda.\n• Sarı, Mavi'nin hemen solunda.\n• Beyaz kuş evi 2 delikli.\n• Yeşil kuş evi 4 delikli değil.\n• Güvercin, Kırmızı kuş evinde.\n• Kırlangıç, Mavi kuş evinde.\n• Serçe, 3 delikli kuş evinde.\n• Saka, Sarı kuş evinde.\n\nKumru kuş evinde kaç delik var?",
        options: [],
        answer: "2",
        hint:
          "Önce renkleri soldan sağa sırala: Yeşil, Kırmızı, Sarı, Mavi, Beyaz. Sonra delikleri yerleştir. Kuş türlerinden Serçe'nin 3 delikli olduğunu ve Yeşil'in 3 delikli kaldığını fark et.",
        code: "2",
        explanation:
          "Renk sırası Yeşil-Kırmızı-Sarı-Mavi-Beyaz. Delikler: Kırmızı 5, Sarı 1, Beyaz 2; Yeşil 4 olmadığı için Yeşil 3, Mavi 4. Serçe 3 delikli olduğundan Yeşil'de Serçe, Beyaz'da Kumru kalır. Kumru 2 deliklidir.",
      },
      {
        id: "g2",
        inputType: "text",
        title: "On İki Sikke",
        prompt:
          "Gesi'de bulunan 12 eski sikkeden biri sahte ve ağırlığı diğerlerinden farklı. Sahte sikkenin daha ağır mı hafif mi olduğu bilinmiyor. Eşit kollu bir teraziyle sahte sikkeyi kesin olarak bulmak için en az kaç tartı gerekir?",
        options: [],
        answer: "3",
        hint:
          "Her tartının üç sonucu vardır: sol ağır, sağ ağır, denge. 3 tartı 3³ = 27 farklı sonuç üretir; 12 sikke × 2 ihtimal = 24 durumu ayırmaya yeter.",
        code: "3",
        explanation:
          "Her tartı üç sonuç verir. 3 tartı 27 durumu ayırabilir; 12 sikkenin ağır/hafif 24 ihtimali vardır. 2 tartı yalnızca 9 durum ayırır, yetmez. Cevap 3.",
      },
      {
        id: "g3",
        inputType: "text",
        title: "Yüz Kuş Evi",
        prompt:
          "Gesi'de 100 kuş evi var; hepsi kapalı. 1. turda her kapıyı aç. 2. turda 2'nin katı olan kapıları çevir (açıkken kapat, kapalıyken aç). 3. turda 3'ün katlarını, ... 100. turda 100'ün katını çevir.\n\nSonunda kaç kuş evi açık kalır?",
        options: [],
        answer: "10",
        hint:
          "Bir kapı, yalnızca bölen sayısı tek olan turlarda son kez değişir. Tam kare sayıların bölen sayısı tektir.",
        code: "1",
        explanation:
          "Bir kapı, numarasının her böleninde çevrilir. Tam karelerin bölen sayısı tek olduğu için açık kalır: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100 → 10 kapı. 1 + 0 = 1.",
      },
    ],
    fieldTitle: "Kuş Evinin Mührü",
    fieldNote:
      "Kuş evinin altındaki taş oymada 7 rakamı var. Bu rakam, kasa şifresinin son karakteridir.",
    fieldCode: "7",
    start: { lat: 38.73, lng: 35.585, label: "Gesi Fatih Mahallesi" },
    target: { lat: 38.733, lng: 35.59, label: "Gizli hedef" },
    area: { lat: 38.7313, lng: 35.5872, radius: 470 },
    unlockRadius: 45,
    reward: "500 puan + Kuş Evi rozeti",
    badge: "Kuş Evi",
    image: "images/gesi.jpg",
    accent: "#B07A52",
    safety: "Taş yollar kaygan olabilir; avlulara izinsiz girme.",
  },
];

export function getHuntById(id: string | undefined) {
  return hunts.find((h) => h.id === id);
}

export function getDailyHunt(date = new Date()) {
  const day = Math.floor(date.getTime() / 86_400_000);
  return hunts[day % hunts.length];
}
