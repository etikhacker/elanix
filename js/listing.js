// ===================================================================
// listing.js — ELAN DETALI SƏHİFƏSİ (listing.html)
// Ünvan belə olur: listing.html?id=5  — buradakı 5 elanın id-sidir.
// ===================================================================


// ---------- 1. Hansı elan açılıb? ----------
const parametrler = new URLSearchParams(location.search);   // URL-dəki parametrlər
const elan = elanTap(parametrler.get("id"));                 // id-yə görə elanı tap (main.js)

// Şəkillər siyahısı və hazırda göstərilən şəklin nömrəsi
let sekiller = [];
let cariSekil = 0;


// ---------- 2. Elan tapılmadısa ----------
if (elan === null) {
  document.getElementById("elan-sehifesi").innerHTML =
    '<div class="bos"><h3>Elan tapılmadı</h3><p>Bu elan silinib və ya link səhvdir.</p>' +
    '<a class="dugme dugme-esas" href="catalog.html">Bütün elanlara bax</a></div>';
} else {
  elaniGoster();     // tapıldısa — məlumatları səhifəyə yaz
}


// ---------- 3. Məlumatları səhifəyə yazır ----------
function elaniGoster() {
  // Brauzer tabının başlığı
  document.title = elan.basliq + " — Elanix";

  // textContent — mətni təhlükəsiz şəkildə elementin içinə yazır
  document.getElementById("d-yol-basliq").textContent = elan.basliq;
  document.getElementById("d-basliq").textContent = elan.basliq;
  document.getElementById("d-qiymet").textContent = qiymetYaz(elan);
  document.getElementById("d-tesvir").textContent = elan.tesvir;
  document.getElementById("d-satici").textContent = elan.satici;
  // charAt(0) — ilk hərf, toUpperCase() — onu BÖYÜK hərfə çevirir (ali -> A)
  document.getElementById("d-avatar").textContent = elan.satici.charAt(0).toUpperCase();

  // Kateqoriya linki: "Avtomobil" yazısı və ona uyğun kataloq ünvanı
  document.getElementById("d-kat-link").textContent = kateqoriyaAdi(elan.kateqoriya);
  document.getElementById("d-kat-link").href = "catalog.html?kat=" + elan.kateqoriya;

  // Yer və vaxt: "Bakı, Nərimanov · 3 saat əvvəl"
  let yer = elan.seher;
  if (elan.rayon !== "") {
    yer = elan.seher + ", " + elan.rayon;
  }
  document.getElementById("d-yer").textContent = "📍 " + yer + " · " + neceVaxtOnce(elan.saat);

  // Xüsusiyyətlər CƏDVƏLİ (Marka: Toyota, Model: Camry ...)
  // Hər sətir: <tr> (sətir) içində <th> (başlıq xanası) və <td> (məlumat xanası)
  let xususiyyetHtml = "";
  let say = 0;                                   // neçə xüsusiyyət olduğunu sayırıq
  for (const acar in elan.xususiyyetler) {       // for...in — obyektin bütün açarlarını bir-bir gəzir
    xususiyyetHtml = xususiyyetHtml +
      '<tr><th scope="row">' + temizle(acar) + "</th><td>" + temizle(elan.xususiyyetler[acar]) + "</td></tr>";
    say++;                                       // say++ — sayı 1 artırır
  }
  if (elan.veziyyet !== "") {                    // vəziyyət varsa onu da əlavə et
    xususiyyetHtml = xususiyyetHtml + '<tr><th scope="row">Vəziyyət</th><td>' + temizle(elan.veziyyet) + "</td></tr>";
    say++;
  }
  document.getElementById("d-xususiyyetler").innerHTML = xususiyyetHtml;
  document.getElementById("d-say").textContent = "Cəmi " + say + " xüsusiyyət";   // cədvəlin tfoot hissəsi

  // "Elan haqqında" siyahısı (dl): nömrə, tarix, kateqoriya
  // String(...).slice(-6) — mətnin son 6 simvolunu götürür (uzun id-lər üçün)
  document.getElementById("d-nomre").textContent = "№ " + String(elan.id).slice(-6);
  document.getElementById("d-kat-ad").textContent = kateqoriyaAdi(elan.kateqoriya);

  // Yerləşdirmə tarixi. Date.now() millisaniyədir: elan.saat * 3 600 000 = elanın yaşı millisaniyə ilə
  const tarix = new Date(Date.now() - elan.saat * 3600000);
  const gun = tarix.getDate();                   // ayın günü (1–31)
  const ay = tarix.getMonth() + 1;               // getMonth() ayı 0–11 verir, ona görə +1 edirik
  const il = tarix.getFullYear();                // il
  const tarixElementi = document.getElementById("d-tarix");
  tarixElementi.textContent = gun + "." + ay + "." + il;
  // <time datetime="2026-11-28"> — maşınların oxuya biləcəyi standart tarix formatı (il-ay-gün)
  tarixElementi.setAttribute("datetime", tarix.toISOString().slice(0, 10));

  // Xəritə: Google Maps-i iframe (səhifənin içində başqa səhifə) ilə göstəririk
  document.getElementById("d-xerite").src = "https://maps.google.com/maps?q=" + yer + "&output=embed";
  document.getElementById("d-xerite-link").href = "https://www.google.com/maps/search/?api=1&query=" + yer;

  // Şəkillər: istifadəçi şəkil yükləyibsə — o, yoxsa 3 rəngli gradient
  if (elan.sekil) {
    sekiller = ["url('" + elan.sekil + "') center / cover"];
    document.getElementById("d-emoji").hidden = true;            // hidden — elementi gizlədir (kamera emojisi)
  } else {
    const r = RENGLER[elan.reng];
    sekiller = [
      "linear-gradient(135deg, " + r[0] + ", " + r[1] + ")",
      "linear-gradient(45deg, " + r[1] + ", " + r[0] + ")",
      "linear-gradient(200deg, " + r[0] + ", " + r[1] + ")"
    ];
  }
  if (sekiller.length === 1) {                   // yalnız 1 şəkil varsa oxlar lazım deyil
    document.getElementById("d-sol").hidden = true;
    document.getElementById("d-sag").hidden = true;
  }
  sekliGoster();

  // Düymələrə hadisələr bağlayırıq (addEventListener ilə)
  // () => sekliDeyis(-1) — ox funksiyasıdır, "function () { sekliDeyis(-1); }" ilə eynidir
  document.getElementById("d-sol").addEventListener("click", () => sekliDeyis(-1));
  document.getElementById("d-sag").addEventListener("click", () => sekliDeyis(1));
  document.getElementById("d-telefon").addEventListener("click", nomreniGoster);
  document.getElementById("d-mesaj").addEventListener("click", function () {
    mesajGoster("Demo versiya: mesajlaşma yoxdur");
  });

  // Ürək düyməsi
  const urek = document.getElementById("d-urek");
  urek.classList.add("urek-" + elan.id);         // main.js bu sinifə görə düyməni yeniləyir
  if (sevimliMi(elan.id)) {
    urek.textContent = "❤️";
  }
  urek.addEventListener("click", function () {   // basılanda sevimliBasildi işləsin
    sevimliBasildi(elan.id);
  });

  oxsarElanlariGoster();
}


// ---------- 4. Şəkil qalereyası ----------

// Cari şəkli ekranda göstərir
function sekliGoster() {
  document.getElementById("d-sekil").style.background = sekiller[cariSekil];
  document.getElementById("d-sekil-say").textContent = (cariSekil + 1) + " / " + sekiller.length;
  // figcaption — şəklin altındakı izah yazısı
  document.getElementById("d-sekil-yazi").textContent = "📷 " + sekiller.length + " şəkil — " + elan.basliq;
}

// ‹ › oxlarına basanda: addim -1 (geri) və ya 1 (irəli)
function sekliDeyis(addim) {
  cariSekil = cariSekil + addim;
  if (cariSekil < 0) {                           // birincidən geri getsək — sonuncuya keç
    cariSekil = sekiller.length - 1;
  }
  if (cariSekil >= sekiller.length) {            // sonuncudan irəli getsək — birinciyə qayıt
    cariSekil = 0;
  }
  sekliGoster();
}


// ---------- 5. Telefon nömrəsi ----------
function nomreniGoster() {
  document.getElementById("d-telefon").textContent = "📞 " + elan.telefon;
}


// ---------- 6. Oxşar elanlar ----------
function oxsarElanlariGoster() {
  const hamisi = butunElanlar();
  const oxsarlar = [];

  // Əvvəlcə eyni kateqoriyadan olanları əlavə edirik (özü xaric)
  for (let i = 0; i < hamisi.length; i++) {
    if (hamisi[i].id !== elan.id && hamisi[i].kateqoriya === elan.kateqoriya) {
      oxsarlar.push(hamisi[i]);
    }
  }
  // 4-dən azdırsa, başqa kateqoriyalardan tamamlayırıq
  for (let i = 0; i < hamisi.length; i++) {
    if (hamisi[i].id !== elan.id && hamisi[i].kateqoriya !== elan.kateqoriya) {
      oxsarlar.push(hamisi[i]);
    }
  }
  kartlariGoster("oxsar-tor", oxsarlar.slice(0, 4));   // ilk 4-nü göstər
}
