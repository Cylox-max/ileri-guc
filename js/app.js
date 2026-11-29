/* =========================================================
   İLERİ GÜÇ - Ortak JavaScript dosyası
   Bu dosya tüm sayfalarda çalışır. Her bölüm, ilgili HTML
   elemanı sayfada var mı diye önce kontrol eder.
   ========================================================= */

/* ---------- 1. VERİLER (dizi ve nesneler) ---------- */

// Ürün listesi: her ürün bir nesne, hepsi bir dizi içinde
const urunler = [
  { id: 1, ad: "İleri Güç Whey Protein", altBaslik: "Clean Bulk Formula", kategori: "protein", fiyat: 1899, gorsel: "images/protein.svg", aciklama: "Porsiyon başına 24 g protein. Temiz büyüme dönemi için günlük temel destek.", oneCikan: true },
  { id: 2, ad: "İleri Güç Creatine Monohydrate", altBaslik: "Maksimum Güç", kategori: "guc", fiyat: 749, gorsel: "images/kreatin.svg", aciklama: "Saf kreatin monohidrat. Ağır setlerde güç ve dayanıklılık desteği.", oneCikan: true },
  { id: 3, ad: "İleri Güç Pre-Workout", altBaslik: "Patlayıcı Enerji", kategori: "enerji", fiyat: 999, gorsel: "images/enerji.svg", aciklama: "Ağır antrenmanlar için maksimum odaklanma ve temiz enerji.", oneCikan: true },
  { id: 4, ad: "İleri Güç Whey İzolat", altBaslik: "Saf Protein", kategori: "protein", fiyat: 2299, gorsel: "images/protein.svg", aciklama: "Düşük yağ ve karbonhidrat içeriğiyle hızlı emilen izolat protein.", oneCikan: false },
  { id: 5, ad: "İleri Güç Mass Gainer", altBaslik: "Kontrollü Kilo Artışı", kategori: "protein", fiyat: 1599, gorsel: "images/protein.svg", aciklama: "Kalori ihtiyacını karşılamakta zorlananlar için karbonhidrat ve protein karışımı.", oneCikan: false },
  { id: 6, ad: "İleri Güç Kreatin Kapsül", altBaslik: "Pratik Kullanım", kategori: "guc", fiyat: 699, gorsel: "images/kreatin.svg", aciklama: "Ölçmeye gerek kalmadan, her yerde kolayca kullanılan kapsül form.", oneCikan: false },
  { id: 7, ad: "İleri Güç BCAA 2:1:1", altBaslik: "Toparlanma Desteği", kategori: "toparlanma", fiyat: 649, gorsel: "images/toparlanma.svg", aciklama: "Antrenman sırasında ve sonrasında kullanılabilen dallı zincirli amino asitler.", oneCikan: false },
  { id: 8, ad: "İleri Güç Glutamin", altBaslik: "Gece Toparlanması", kategori: "toparlanma", fiyat: 549, gorsel: "images/toparlanma.svg", aciklama: "Yoğun antrenman haftalarında toparlanmayı destekleyen glutamin tozu.", oneCikan: false }
];

// Kategori kodlarının ekranda görünen adları
const kategoriAdlari = {
  protein: "Protein",
  guc: "Güç & Kreatin",
  enerji: "Enerji",
  toparlanma: "Toparlanma"
};

// Alt bilgide rastgele gösterilen motivasyon sözleri
const motivasyonSozleri = [
  "\"Disiplin, hedefinle arandaki tek köprüdür.\" – İleri Güç Ekibi",
  "\"Bugünkü set, yarınki gücündür.\" – İleri Güç Ekibi",
  "\"Limitler, aşılmak için vardır.\" – İleri Güç Ekibi",
  "\"Temiz beslen, ağır kaldır, iyi dinlen.\" – İleri Güç Ekibi"
];

// Ücretsiz döviz kuru servisi (API anahtarı gerektirmez)
const KUR_API_ADRESI = "https://open.er-api.com/v6/latest/USD";

/* ---------- 2. YARDIMCI FONKSİYONLAR ---------- */

// localStorage'dan veri okur, bozuksa varsayılan değeri döndürür
function veriOku(anahtar, varsayilan) {
  try {
    const kayit = localStorage.getItem(anahtar);
    return kayit ? JSON.parse(kayit) : varsayilan;
  } catch (hata) {
    return varsayilan;
  }
}

// localStorage'a veri kaydeder
function veriKaydet(anahtar, deger) {
  try {
    localStorage.setItem(anahtar, JSON.stringify(deger));
  } catch (hata) {
    // Tarayıcı kaydetmeye izin vermezse site yine çalışmaya devam eder
  }
}

// Sayfa içinde renkli mesaj gösterir (tur: "hata", "basari" veya "bilgi")
function mesajGoster(kutu, metin, tur) {
  kutu.textContent = metin;
  kutu.className = "mesaj mesaj-" + tur;
  kutu.hidden = false;
}

// Bir form alanının altına hata yazar veya hatayı temizler
function alanHatasi(alan, metin) {
  const hataKutusu = document.getElementById(alan.id + "-hata");
  if (hataKutusu) {
    hataKutusu.textContent = metin;
  }
  if (metin) {
    alan.classList.add("hatali");
    alan.setAttribute("aria-invalid", "true");
  } else {
    alan.classList.remove("hatali");
    alan.removeAttribute("aria-invalid");
  }
}

/* ---------- 3. KARANLIK / AYDINLIK TEMA ---------- */

function temayiUygula(tema) {
  document.documentElement.setAttribute("data-tema", tema);
  const temaButonu = document.getElementById("tema-butonu");
  if (temaButonu) {
    temaButonu.textContent = tema === "acik" ? "☾" : "☀";
    temaButonu.setAttribute("aria-label", tema === "acik" ? "Karanlık temaya geç" : "Aydınlık temaya geç");
  }
}

function temaKur() {
  temayiUygula(veriOku("ileriGucTema", "koyu"));

  const temaButonu = document.getElementById("tema-butonu");
  if (!temaButonu) return;

  temaButonu.addEventListener("click", function () {
    const simdiki = document.documentElement.getAttribute("data-tema");
    const yeniTema = simdiki === "acik" ? "koyu" : "acik";
    temayiUygula(yeniTema);
    veriKaydet("ileriGucTema", yeniTema);
  });
}

/* ---------- 4. MOBİL (HAMBURGER) MENÜ ---------- */

function mobilMenuKur() {
  const menuButonu = document.getElementById("menu-butonu");
  const menu = document.getElementById("ana-menu");
  if (!menuButonu || !menu) return;

  menuButonu.addEventListener("click", function () {
    const acikMi = menu.classList.toggle("acik");
    menuButonu.setAttribute("aria-expanded", acikMi);
    menuButonu.setAttribute("aria-label", acikMi ? "Menüyü kapat" : "Menüyü aç");
    menuButonu.textContent = acikMi ? "✕" : "☰";
  });
}

/* ---------- 5. ALT BİLGİ MOTİVASYON SÖZÜ ---------- */

function motivasyonGoster() {
  const kutu = document.getElementById("motivasyon");
  if (!kutu) return;
  const sira = Math.floor(Math.random() * motivasyonSozleri.length);
  kutu.textContent = motivasyonSozleri[sira];
}

/* ---------- 6. FİYAT VE DÖVİZ ---------- */

let paraBirimi = "TRY"; // "TRY" veya "USD"
let usdKuru = null;     // 1 USD kaç TL

// Fiyatı seçili para birimine göre yazıya çevirir
function fiyatYaz(tlFiyat) {
  if (paraBirimi === "USD" && usdKuru) {
    return "$" + (tlFiyat / usdKuru).toFixed(2);
  }
  return tlFiyat.toLocaleString("tr-TR") + " ₺";
}

// API'den güncel dolar kurunu çeker
async function kuruGetir() {
  const cevap = await fetch(KUR_API_ADRESI);
  if (!cevap.ok) {
    throw new Error("Sunucu yanıt vermedi");
  }
  const veri = await cevap.json();
  if (!veri.rates || !veri.rates.TRY) {
    throw new Error("Kur bilgisi bulunamadı");
  }
  return veri.rates.TRY;
}

async function paraBiriminiDegistir() {
  const buton = document.getElementById("para-birimi-butonu");
  const kurMesaji = document.getElementById("kur-mesaji");

  // USD'den TL'ye dönüş için internet gerekmez
  if (paraBirimi === "USD") {
    paraBirimi = "TRY";
    buton.textContent = "Fiyatları USD Göster";
    kurMesaji.hidden = true;
    fiyatlariYenile();
    return;
  }

  buton.disabled = true;
  mesajGoster(kurMesaji, "Güncel kur yükleniyor...", "bilgi");

  try {
    if (!usdKuru) {
      usdKuru = await kuruGetir();
    }
    paraBirimi = "USD";
    buton.textContent = "Fiyatları TL Göster";
    mesajGoster(kurMesaji, "Güncel kur: 1 USD = " + usdKuru.toFixed(2) + " ₺", "basari");
  } catch (hata) {
    mesajGoster(kurMesaji, "Kur bilgisi şu an alınamadı. Fiyatlar TL olarak gösterilmeye devam ediyor.", "hata");
  } finally {
    buton.disabled = false;
    fiyatlariYenile();
  }
}

// Para birimi değişince ürünleri ve sepeti yeniden çizer
function fiyatlariYenile() {
  urunleriFiltrele();
  sepetiGoster();
}

/* ---------- 7. ÜRÜN LİSTELEME, FİLTRE, ARAMA, SIRALAMA ---------- */

let seciliKategori = "hepsi";

// Tek bir ürün için kart HTML'i üretir
function urunKartiOlustur(urun) {
  return `
    <article class="kart urun-karti">
      <img src="${urun.gorsel}" alt="${urun.ad} ürün kutusu" width="300" height="300" loading="lazy">
      <div class="urun-govde">
        <span class="urun-kategori">${kategoriAdlari[urun.kategori]}</span>
        <h3>${urun.ad}</h3>
        <p class="urun-alt-baslik">${urun.altBaslik}</p>
        <p>${urun.aciklama}</p>
        <div class="urun-alt">
          <span class="fiyat">${fiyatYaz(urun.fiyat)}</span>
          <button type="button" class="buton buton-kucuk sepete-ekle" data-id="${urun.id}">Sepete Ekle</button>
        </div>
      </div>
    </article>`;
}

// Verilen ürün dizisini kutunun içine döngüyle yazar
function urunleriListele(liste, kutu) {
  if (liste.length === 0) {
    kutu.innerHTML = '<p class="kart bos-sonuc">Aramanıza uygun ürün bulunamadı. Farklı bir kelime veya kategori deneyin.</p>';
    return;
  }
  let html = "";
  for (const urun of liste) {
    html += urunKartiOlustur(urun);
  }
  kutu.innerHTML = html;
}

// Kategori, arama ve sıralama seçimlerine göre listeyi günceller
function urunleriFiltrele() {
  const kutu = document.getElementById("urun-listesi");
  if (!kutu) return;

  const aramaMetni = document.getElementById("urun-arama").value.trim().toLocaleLowerCase("tr-TR");
  const siralama = document.getElementById("urun-sirala").value;

  // 1) Filtrele
  let sonuc = urunler.filter(function (urun) {
    const kategoriUygun = seciliKategori === "hepsi" || urun.kategori === seciliKategori;
    const metin = (urun.ad + " " + urun.altBaslik + " " + urun.aciklama).toLocaleLowerCase("tr-TR");
    return kategoriUygun && metin.includes(aramaMetni);
  });

  // 2) Sırala
  if (siralama === "artan") {
    sonuc.sort(function (a, b) { return a.fiyat - b.fiyat; });
  } else if (siralama === "azalan") {
    sonuc.sort(function (a, b) { return b.fiyat - a.fiyat; });
  }

  // 3) Ekrana yaz
  urunleriListele(sonuc, kutu);
  const bilgi = document.getElementById("sonuc-bilgisi");
  if (bilgi) {
    bilgi.textContent = sonuc.length + " ürün listeleniyor.";
  }
}

function urunSayfasiniKur() {
  if (!document.getElementById("urun-listesi")) return;

  // Kategori butonları (click)
  const filtreButonlari = document.querySelectorAll(".filtre-butonu");
  filtreButonlari.forEach(function (buton) {
    buton.addEventListener("click", function () {
      filtreButonlari.forEach(function (b) {
        b.classList.remove("secili");
        b.setAttribute("aria-pressed", "false");
      });
      buton.classList.add("secili");
      buton.setAttribute("aria-pressed", "true");
      seciliKategori = buton.dataset.kategori;
      urunleriFiltrele();
    });
  });

  // Anlık arama (input) ve sıralama (change)
  document.getElementById("urun-arama").addEventListener("input", urunleriFiltrele);
  document.getElementById("urun-sirala").addEventListener("change", urunleriFiltrele);

  // TL / USD geçişi
  const paraButonu = document.getElementById("para-birimi-butonu");
  if (paraButonu) {
    paraButonu.addEventListener("click", paraBiriminiDegistir);
  }

  urunleriFiltrele();
}

// Ana sayfadaki öne çıkan ürünler
function oneCikanlariGoster() {
  const kutu = document.getElementById("one-cikan-urunler");
  if (!kutu) return;
  const secilenler = urunler.filter(function (urun) { return urun.oneCikan; });
  urunleriListele(secilenler, kutu);
}

/* ---------- 8. SEPET (localStorage) ---------- */

// Sepet: [{ id: 1, adet: 2 }, ...] biçiminde saklanır
let sepet = veriOku("ileriGucSepet", []);

function sepetiKaydet() {
  veriKaydet("ileriGucSepet", sepet);
  sepetSayaciniGuncelle();
  sepetiGoster();
}

function sepeteEkle(urunId) {
  const kayit = sepet.find(function (oge) { return oge.id === urunId; });
  if (kayit) {
    kayit.adet++;
  } else {
    sepet.push({ id: urunId, adet: 1 });
  }
  sepetiKaydet();
}

function sepettenCikar(urunId) {
  sepet = sepet.filter(function (oge) { return oge.id !== urunId; });
  sepetiKaydet();
}

function sepetiBosalt() {
  sepet = [];
  sepetiKaydet();
}

// Üst menüdeki sayaç: toplam ürün adedi
function sepetSayaciniGuncelle() {
  const sayac = document.getElementById("sepet-sayac");
  if (!sayac) return;
  let toplamAdet = 0;
  sepet.forEach(function (oge) { toplamAdet += oge.adet; });
  sayac.textContent = toplamAdet;
}

// Ürünler sayfasındaki sepet paneli
function sepetiGoster() {
  const liste = document.getElementById("sepet-listesi");
  const toplamKutu = document.getElementById("sepet-toplam");
  if (!liste || !toplamKutu) return;

  if (sepet.length === 0) {
    liste.innerHTML = '<li>Sepetiniz şu an boş.</li>';
    toplamKutu.textContent = fiyatYaz(0);
    return;
  }

  let html = "";
  let toplamTutar = 0;
  for (const oge of sepet) {
    const urun = urunler.find(function (u) { return u.id === oge.id; });
    if (!urun) continue; // Silinmiş eski ürünleri atla
    toplamTutar += urun.fiyat * oge.adet;
    html += `
      <li>
        <div>${urun.ad}<small>${oge.adet} adet × ${fiyatYaz(urun.fiyat)}</small></div>
        <button type="button" class="sil-butonu" data-sil="${urun.id}" aria-label="${urun.ad} ürününü sepetten çıkar">✕</button>
      </li>`;
  }
  liste.innerHTML = html;
  toplamKutu.textContent = fiyatYaz(toplamTutar);
}

function sepetKur() {
  sepetSayaciniGuncelle();
  sepetiGoster();

  // Tüm "Sepete Ekle" ve "Sil" butonları için tek dinleyici
  document.addEventListener("click", function (olay) {
    const ekleButonu = olay.target.closest(".sepete-ekle");
    if (ekleButonu) {
      sepeteEkle(Number(ekleButonu.dataset.id));
      ekleButonu.textContent = "✓ Eklendi";
      setTimeout(function () { ekleButonu.textContent = "Sepete Ekle"; }, 1200);
    }

    const silButonu = olay.target.closest("[data-sil]");
    if (silButonu) {
      sepettenCikar(Number(silButonu.dataset.sil));
    }
  });

  const bosaltButonu = document.getElementById("sepeti-bosalt");
  if (bosaltButonu) {
    bosaltButonu.addEventListener("click", sepetiBosalt);
  }

  const siparisButonu = document.getElementById("siparis-ver");
  const sepetMesaji = document.getElementById("sepet-mesaji");
  if (siparisButonu && sepetMesaji) {
    siparisButonu.addEventListener("click", function () {
      if (sepet.length === 0) {
        mesajGoster(sepetMesaji, "Sipariş vermek için önce sepete ürün ekleyin.", "hata");
        return;
      }
      sepetiBosalt();
      mesajGoster(sepetMesaji, "Siparişiniz alındı! Teşekkür ederiz.", "basari");
    });
  }
}

/* ---------- 9. MAKRO VE VKİ ANALİZİ ---------- */

// Alanları kontrol eden kurallar: en küçük ve en büyük değer
const makroAlanlari = [
  { id: "protein", ad: "Protein", enAz: 0, enCok: 1000 },
  { id: "karbonhidrat", ad: "Karbonhidrat", enAz: 0, enCok: 1500 },
  { id: "yag", ad: "Yağ", enAz: 0, enCok: 500 },
  { id: "boy", ad: "Boy", enAz: 100, enCok: 250 },
  { id: "kilo", ad: "Kilo", enAz: 30, enCok: 300 }
];

// VKİ değerine göre durum metni döndürür
function vkiDurumu(vki) {
  if (vki < 18.5) return "Zayıf – Clean bulk için harika bir başlangıç noktası.";
  if (vki < 25) return "Normal – Kas kütleni artırmaya odaklanabilirsin.";
  if (vki < 30) return "Fazla kilolu – Antrenman şiddetini artırıp diyeti sıkılaştırma vakti.";
  return "Obez – Limitleri aşmak için sıkı bir program şart.";
}

// Makro çubuğunu yüzdeye göre doldurur
function cubukDoldur(id, kalori, toplam) {
  const yuzde = toplam > 0 ? Math.round((kalori / toplam) * 100) : 0;
  document.getElementById(id + "-cubuk").style.width = yuzde + "%";
  document.getElementById(id + "-yuzde").textContent = "%" + yuzde + " (" + kalori + " kcal)";
}

function makroAnaliziYap(olay) {
  olay.preventDefault();
  const formMesaji = document.getElementById("makro-mesaji");
  const degerler = {};
  let hataVar = false;

  // Her alanı sırayla kontrol et
  makroAlanlari.forEach(function (kural) {
    const alan = document.getElementById(kural.id);
    const metin = alan.value.trim().replace(",", ".");
    const sayi = Number(metin);

    if (metin === "") {
      alanHatasi(alan, kural.ad + " alanı boş bırakılamaz.");
      hataVar = true;
    } else if (isNaN(sayi)) {
      alanHatasi(alan, "Lütfen sadece sayı giriniz.");
      hataVar = true;
    } else if (sayi < kural.enAz || sayi > kural.enCok) {
      alanHatasi(alan, kural.ad + " " + kural.enAz + " ile " + kural.enCok + " arasında olmalıdır.");
      hataVar = true;
    } else {
      alanHatasi(alan, "");
      degerler[kural.id] = sayi;
    }
  });

  if (hataVar) {
    mesajGoster(formMesaji, "Lütfen kırmızı ile işaretlenen alanları düzeltin.", "hata");
    return;
  }
  formMesaji.hidden = true;

  // 1g protein = 4 kcal, 1g karbonhidrat = 4 kcal, 1g yağ = 9 kcal
  const proteinKcal = Math.round(degerler.protein * 4);
  const karbKcal = Math.round(degerler.karbonhidrat * 4);
  const yagKcal = Math.round(degerler.yag * 9);
  const toplamKcal = proteinKcal + karbKcal + yagKcal;

  // VKİ = kilo / (boy(m) * boy(m))
  const boyMetre = degerler.boy / 100;
  const vki = degerler.kilo / (boyMetre * boyMetre);
  const durum = vkiDurumu(vki);

  // Hedef analizi
  const kaloriYorumu = toplamKcal < 2500
    ? "Clean bulk hedefi için günlük kaloriyi artırmalısın (öneri: en az 2500 kcal)."
    : "Harika! Gelişim için yeterli enerji alıyorsun.";
  const proteinHedefi = Math.round(degerler.kilo * 2); // kilo başına 2 g
  const proteinFarki = proteinHedefi - degerler.protein;
  const proteinYorumu = proteinFarki > 0
    ? "Protein hedefin günde " + proteinHedefi + " g. Hedefe " + Math.round(proteinFarki) + " g kaldı."
    : "Protein hedefini (" + proteinHedefi + " g) karşılıyorsun.";

  // Sonuçları ekrana yaz
  document.getElementById("toplam-kalori").textContent = toplamKcal + " kcal";
  cubukDoldur("protein", proteinKcal, toplamKcal);
  cubukDoldur("karbonhidrat", karbKcal, toplamKcal);
  cubukDoldur("yag", yagKcal, toplamKcal);
  document.getElementById("vki-sonucu").textContent = "VKİ değeriniz: " + vki.toFixed(1) + " – " + durum;
  document.getElementById("kalori-yorumu").textContent = kaloriYorumu;
  document.getElementById("protein-yorumu").textContent = proteinYorumu;

  // Son girişleri ve geçmişi kaydet
  veriKaydet("ileriGucSonGiris", degerler);
  const gecmis = veriOku("ileriGucAnalizGecmisi", []);
  gecmis.unshift({
    tarih: new Date().toLocaleString("tr-TR", { dateStyle: "short", timeStyle: "short" }),
    kalori: toplamKcal,
    kilo: degerler.kilo,
    vki: vki.toFixed(1)
  });
  veriKaydet("ileriGucAnalizGecmisi", gecmis.slice(0, 10)); // son 10 kayıt
  gecmisiGoster();
}

// Analiz geçmişini tabloya yazar
function gecmisiGoster() {
  const tablo = document.getElementById("gecmis-tablosu");
  if (!tablo) return;
  const gecmis = veriOku("ileriGucAnalizGecmisi", []);

  if (gecmis.length === 0) {
    tablo.innerHTML = '<tr><td colspan="4">Henüz kayıtlı analiz yok.</td></tr>';
    return;
  }
  let html = "";
  gecmis.forEach(function (kayit) {
    html += "<tr><td>" + kayit.tarih + "</td><td>" + kayit.kalori + " kcal</td><td>" + kayit.kilo + " kg</td><td>" + kayit.vki + "</td></tr>";
  });
  tablo.innerHTML = html;
}

function makroSayfasiniKur() {
  const form = document.getElementById("makro-formu");
  if (!form) return;

  // Önceki girişleri forma geri yükle
  const sonGiris = veriOku("ileriGucSonGiris", null);
  if (sonGiris) {
    makroAlanlari.forEach(function (kural) {
      if (sonGiris[kural.id] !== undefined) {
        document.getElementById(kural.id).value = sonGiris[kural.id];
      }
    });
  }

  form.addEventListener("submit", makroAnaliziYap);

  const temizleButonu = document.getElementById("gecmisi-temizle");
  if (temizleButonu) {
    temizleButonu.addEventListener("click", function () {
      veriKaydet("ileriGucAnalizGecmisi", []);
      gecmisiGoster();
    });
  }
  gecmisiGoster();
}

/* ---------- 10. SSS AKORDEON ---------- */

function sssKur() {
  const sorular = document.querySelectorAll(".sss-soru");
  sorular.forEach(function (soru) {
    soru.addEventListener("click", function () {
      const cevap = document.getElementById(soru.getAttribute("aria-controls"));
      const acikMi = soru.getAttribute("aria-expanded") === "true";
      soru.setAttribute("aria-expanded", !acikMi);
      cevap.hidden = acikMi;
    });
  });
}

/* ---------- 11. İLETİŞİM FORMU DOĞRULAMA ---------- */

function iletisimFormunuKur() {
  const form = document.getElementById("iletisim-formu");
  if (!form) return;

  form.addEventListener("submit", function (olay) {
    olay.preventDefault();
    const formMesaji = document.getElementById("form-mesaji");

    const adSoyad = document.getElementById("ad-soyad");
    const eposta = document.getElementById("eposta");
    const telefon = document.getElementById("telefon");
    const konu = document.getElementById("konu");
    const mesaj = document.getElementById("mesaj");
    const onay = document.getElementById("onay");

    const epostaKurali = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    const telefonKurali = /^0?5\d{9}$/; // 05xx xxx xx xx
    const temizTelefon = telefon.value.replace(/\s/g, "");
    let hataSayisi = 0;

    // Ad soyad
    if (adSoyad.value.trim() === "") {
      alanHatasi(adSoyad, "Ad soyad boş bırakılamaz."); hataSayisi++;
    } else if (adSoyad.value.trim().length < 3) {
      alanHatasi(adSoyad, "Ad soyad en az 3 karakter olmalıdır."); hataSayisi++;
    } else {
      alanHatasi(adSoyad, "");
    }

    // E-posta
    if (eposta.value.trim() === "") {
      alanHatasi(eposta, "E-posta boş bırakılamaz."); hataSayisi++;
    } else if (!epostaKurali.test(eposta.value.trim())) {
      alanHatasi(eposta, "Geçerli bir e-posta girin (ör. ad@ornek.com)."); hataSayisi++;
    } else {
      alanHatasi(eposta, "");
    }

    // Telefon (isteğe bağlı, yazıldıysa kontrol edilir)
    if (temizTelefon !== "" && !telefonKurali.test(temizTelefon)) {
      alanHatasi(telefon, "Telefon 05xx xxx xx xx biçiminde olmalıdır."); hataSayisi++;
    } else {
      alanHatasi(telefon, "");
    }

    // Konu
    if (konu.value === "") {
      alanHatasi(konu, "Lütfen bir konu seçin."); hataSayisi++;
    } else {
      alanHatasi(konu, "");
    }

    // Mesaj
    if (mesaj.value.trim().length < 20) {
      alanHatasi(mesaj, "Mesajınız en az 20 karakter olmalıdır."); hataSayisi++;
    } else {
      alanHatasi(mesaj, "");
    }

    // Onay kutusu
    if (!onay.checked) {
      alanHatasi(onay, "Devam etmek için onay kutusunu işaretleyin."); hataSayisi++;
    } else {
      alanHatasi(onay, "");
    }

    if (hataSayisi > 0) {
      mesajGoster(formMesaji, hataSayisi + " alanda hata var. Lütfen kırmızı uyarıları düzeltin.", "hata");
      return;
    }

    const ad = adSoyad.value.trim().split(" ")[0];
    mesajGoster(formMesaji, "Teşekkürler " + ad + "! Mesajınız alındı, en kısa sürede dönüş yapacağız.", "basari");
    form.reset();
  });
}

/* ---------- 12. BAŞLATMA ---------- */
// Script "defer" ile yüklendiği için HTML hazır olduğunda çalışır
temaKur();
mobilMenuKur();
motivasyonGoster();
sepetKur();
oneCikanlariGoster();
urunSayfasiniKur();
makroSayfasiniKur();
sssKur();
iletisimFormunuKur();
