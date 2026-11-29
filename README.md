# İLERİ GÜÇ – Premium Fitness ve Takviye Platformu

> **LİMİTLERİ AŞIN.**

İleri Güç; ağırlık antrenmanına odaklanan ve **clean bulk** (temiz büyüme) hedefleyen sporcular için hazırlanmış, çok sayfalı ve mobil uyumlu bir takviye ve performans web sitesidir.

🔗 **Canlı site:** https://cylox-max.github.io/ileri-guc/
📁 **GitHub deposu:** https://github.com/Cylox-max/ileri-guc

---

## 1. Amaç ve Hedef Kullanıcı

- **Amaç:** Sporcunun ihtiyaç duyduğu takviyeleri tek yerde inceleyebilmesi, günlük makro ve kalori alımını hesaplayıp hedefine göre yorum alabilmesi.
- **Hedef kullanıcı:** Düzenli ağırlık antrenmanı yapan, kilo ve güç hedefi olan yetişkin sporcular.
- **Çözülen ihtiyaç:** Ürün karşılaştırma, sepet takibi ve kalori/VKİ hesaplamasının ayrı ayrı uygulamalarda değil, tek bir sitede yapılması.

## 2. Sayfalar

| Sayfa | Dosya | İçerik |
|---|---|---|
| Ana Sayfa | `index.html` | Slogan, öne çıkan ürün, avantaj kartları, öne çıkan takviyeler, yönlendirme kartları |
| Takviyeler | `takviyeler.html` | Diziden döngüyle listelenen ürünler, kategori filtresi, anlık arama, fiyat sıralama, sepet, TL/USD geçişi |
| Makro & Analiz | `makro.html` | Günlük kalori ve makro dağılımı, VKİ, protein ve kalori hedef analizi, analiz geçmişi |
| Biz Kimiz? | `hakkimizda.html` | Vizyon metni, temel değerler, SSS akordeonu |
| İletişim | `iletisim.html` | İletişim bilgileri ve JavaScript ile doğrulanan iletişim formu |

## 3. Kullanılan Teknolojiler

- **HTML5:** `header`, `nav`, `main`, `section`, `article`, `aside`, `footer` gibi semantik etiketler
- **CSS3:** Tek harici dosya (`css/style.css`), CSS değişkenleri, **Flexbox** ve **Grid**, `@media` sorguları (980px, 860px, 520px)
- **JavaScript (ES6):** Tek dosya (`js/app.js`, `defer` ile), fonksiyonlar, diziler, nesneler, döngüler, koşullar
- **DOM olayları:** `click` (filtre, sepet, tema, menü, SSS), `input` (anlık arama), `change` (sıralama), `submit` (formlar)
- **localStorage:** Sepet, tema tercihi, son makro girişleri ve analiz geçmişi
- **Fetch API:** [open.er-api.com](https://open.er-api.com) ücretsiz döviz kuru servisi (`try/catch` ile hata mesajı)
- Hiçbir kütüphane veya framework kullanılmamıştır (Bootstrap, jQuery, React yok).

## 4. Öne Çıkan Özellikler

- Aktif sayfası vurgulanan ortak menü, mobilde **hamburger menü**
- Tüm sayfalarda canlı **sepet sayacı**
- **Karanlık / Aydınlık mod** (tercih hatırlanır)
- Ürün **filtreleme, arama ve sıralama**
- İsteğe bağlı **TL ⇄ USD** fiyat gösterimi (API çalışmazsa sayfa içi kırmızı uyarı)
- Hatalı girişlerde `alert()` yerine **sayfa içi kırmızı hata**, başarılı işlemde **yeşil onay** mesajı
- Erişilebilirlik: tüm görsellerde `alt` metni, klavye odak çerçevesi (`:focus-visible`), "İçeriğe geç" bağlantısı, `aria` nitelikleri
- 375px telefon genişliğinde yatay taşma yok

## 5. Ekran Görüntüleri

**Masaüstü – Ana sayfa**

![Masaüstü ana sayfa](images/ekran-masaustu.png)

**Masaüstü – Takviyeler**

![Masaüstü takviyeler sayfası](images/ekran-takviyeler.png)

**Mobil – Ana sayfa ve Makro hesaplayıcı**

<img src="images/ekran-mobil.png" alt="Mobil ana sayfa" width="260"> <img src="images/ekran-mobil-makro.png" alt="Mobil makro sayfası" width="260">

## 6. Klasör Yapısı

```
ileri-guc/
├── index.html
├── takviyeler.html
├── makro.html
├── hakkimizda.html
├── iletisim.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── app.js
└── images/
    ├── logo.jpg, hakkimizda.jpg
    ├── urun-whey.jpg, urun-kreatin.jpg, urun-preworkout.jpg, urun-gainer.jpg
    ├── urun-elektrolit.jpg, urun-omega3.jpg, urun-multivitamin.jpg
    └── ekran-*.png (README ekran görüntüleri)
```

## 7. Ne Yapmak İstedim, Hangi Zorlukla Karşılaştım, Nasıl Çözdüm?

**Ne yapmak istedim?**
Daha önce masaüstü uygulaması olarak tasarladığım İleri Güç markasını; aynı renk paleti (koyu mor `#2d0f37`, koyu arka plan `#141414`, altın sarısı `#ffd700`), metinler ve hesaplama mantığıyla herkesin telefonundan açabileceği bir web sitesine dönüştürmek istedim.

**Karşılaştığım zorluklar ve çözümlerim:**

1. **Tek JavaScript dosyası, beş farklı sayfa.** `app.js` her sayfada çalıştığı için, örneğin iletişim sayfasında ürün listesi olmadığından Console'da hata çıkıyordu.
   → Her bölümün başında `if (!eleman) return;` kontrolü yaptım; böylece fonksiyon sadece ilgili sayfada çalışıyor.

2. **Mobilde taşma.** Kart ızgarası 375px ekranda yana taşıyordu.
   → `grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr))` kullandım; geniş tabloyu da `overflow-x: auto` olan bir kutuya aldım.

3. **Sayfa yenilenince sepetin kaybolması.**
   → Sepeti `localStorage` içinde `[{ id, adet }]` dizisi olarak sakladım ve her sayfa açılışında sayacı bu veriden güncelledim.

4. **API çalışmazsa site bozulmasın.** İnternet yoksa veya kur servisi cevap vermezse fiyatlar boş görünebilirdi.
   → `fetch` isteğini `try/catch` içine aldım; hata olursa kullanıcıya sayfa içinde kırmızı uyarı gösterip fiyatları TL olarak bırakıyorum.

5. **Aydınlık modda altın sarısı yazıların okunmaması.**
   → Renkleri CSS değişkenleriyle tanımladım; aydınlık temada vurgu rengini koyu mora çevirerek kontrastı koruyorum.

## 8. Kaynaklar ve Etik Beyan

- Logo (`logo.jpg`), ürün fotoğrafları (`urun-*.jpg`) ve hakkımızda görseli (`hakkimizda.jpg`) bu proje için yapay zekâ görsel üretim aracı (**Gemini**) kullanılarak üretilmiş, web için en fazla 800px genişliğe sıkıştırılmıştır.
- Döviz kuru verisi: [ExchangeRate-API açık uç noktası](https://open.er-api.com) (ücretsiz, anahtarsız).
- Ürünler, fiyatlar ve marka içerikleri kurgusaldır; gerçek bir şirkete ait değildir.
- Kodun hazırlanmasında yapay zekâ aracından (Claude) destek alınmıştır; tüm kod tarafımdan incelenmiş, test edilmiş ve açıklanabilir durumdadır.

---

© 2026 İleri Güç – MBLP213 Web Programlama dönem projesi
