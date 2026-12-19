// ===================================================================
// post.js — ELAN YERLƏŞDİRMƏ SƏHİFƏSİ (post.html)
// Forma yoxlanılır, düzgündürsə elan brauzerin yaddaşına (localStorage) yazılır.
// ===================================================================


// ---------- 1. Select-ləri doldur ----------
kateqoriyaSelectDoldur("p-kateqoriya");
seherSelectDoldur("p-seher");

let secilmisSekil = "";    // seçilən şəkil (mətn formasında). Seçilməyibsə boşdur.


// ---------- 2. Kömək funksiyaları ----------

// Sahənin dəyərini oxuyur. ad = "basliq" olsa, id-si "p-basliq" olan sahəni oxuyur
function deyer(ad) {
  return document.getElementById("p-" + ad).value.trim();   // trim — kənardakı boşluqları silir
}

// Radio düymələrindən (Satış / Aylıq / Saatlıq) işarələnmişin dəyərini oxuyur.
// 'input[name="vahid"]:checked' — adı "vahid" olan və işarələnmiş (:checked) input
function secilenVahid() {
  return document.querySelector('input[name="vahid"]:checked').value;
}

// Sahənin altında xəta mətnini göstərir. xetaMetni boşdursa — sahə düzgündür.
// Düzgündürsə true, səhvdirsə false qaytarır.
function sahe(ad, xetaMetni) {
  document.getElementById("xeta-" + ad).textContent = xetaMetni;    // xəta mətnini yaz
  const qutu = document.getElementById("sahe-" + ad);
  if (xetaMetni === "") {
    qutu.classList.remove("sehv");        // qırmızı haşiyəni sil
    return true;
  }
  qutu.classList.add("sehv");             // qırmızı haşiyə əlavə et
  return false;
}


// ---------- 3. Şəkil seçiləndə ----------
function sekilSecildi() {
  const fayl = document.getElementById("p-sekil").files[0];    // seçilən fayl (yoxdursa undefined)
  const onizle = document.getElementById("onizle");
  secilmisSekil = "";
  onizle.hidden = true;                   // hidden — önizləmə şəklini gizlət
  sahe("sekil", "");

  if (fayl === undefined) {               // heç nə seçilməyibsə
    return;
  }
  if (fayl.size > 1024 * 1024) {          // fayl ölçüsü 1 MB-dan böyükdürsə (1 MB = 1024 * 1024 bayt)
    sahe("sekil", "Şəkil 1 MB-dan kiçik olmalıdır");
    return;
  }

  // FileReader — faylı oxuyub mətnə (base64) çevirir. Mətn olaraq localStorage-da saxlaya bilərik.
  const oxuyucu = new FileReader();
  oxuyucu.onload = function () {          // oxuma bitəndə bu funksiya işləyir
    secilmisSekil = oxuyucu.result;       // nəticəni yadda saxla
    onizle.src = oxuyucu.result;          // kiçik önizləmə göstər
    onizle.hidden = false;
  };
  oxuyucu.readAsDataURL(fayl);            // oxumağa başla
}


// ---------- 4. Formanı yoxla ----------

// Başlığı ayrıca yoxlayan funksiya: həm "Yerləşdir" basılanda, həm də sahədən çıxanda (blur) işləyir
function basliqYoxla() {
  let xeta = "";
  if (deyer("basliq").length < 5) {
    xeta = "Başlıq ən azı 5 simvol olmalıdır";
  }
  return sahe("basliq", xeta);            // true (düzgün) və ya false (səhv) qaytarır
}

// Hər sahəni yoxlayır. Hamısı düzgündürsə true, yoxsa false qaytarır.
function yoxla() {
  let hamisiDuzgun = true;                // əvvəlcə hər şeyin düzgün olduğunu fərz edirik
  let xeta = "";

  // Kateqoriya seçilməlidir
  xeta = "";
  if (deyer("kateqoriya") === "") {
    xeta = "Kateqoriya seçin";
  }
  if (sahe("kateqoriya", xeta) === false) {
    hamisiDuzgun = false;
  }

  // Başlıq ən azı 5 hərf olmalıdır
  if (basliqYoxla() === false) {
    hamisiDuzgun = false;
  }

  // Qiymət 0-dan böyük olmalıdır
  xeta = "";
  if (deyer("qiymet") === "" || Number(deyer("qiymet")) <= 0) {
    xeta = "Qiyməti düzgün daxil edin";
  }
  if (sahe("qiymet", xeta) === false) {
    hamisiDuzgun = false;
  }

  // Şəhər seçilməlidir
  xeta = "";
  if (deyer("seher") === "") {
    xeta = "Şəhər seçin";
  }
  if (sahe("seher", xeta) === false) {
    hamisiDuzgun = false;
  }

  // Təsvir ən azı 20 hərf olmalıdır
  xeta = "";
  if (deyer("tesvir").length < 20) {
    xeta = "Təsvir ən azı 20 simvol olmalıdır";
  }
  if (sahe("tesvir", xeta) === false) {
    hamisiDuzgun = false;
  }

  // Ad ən azı 2 hərf olmalıdır
  xeta = "";
  if (deyer("ad").length < 2) {
    xeta = "Adınızı yazın";
  }
  if (sahe("ad", xeta) === false) {
    hamisiDuzgun = false;
  }

  // Telefon: +994501234567 və ya 0501234567 formasında olmalıdır
  xeta = "";
  let nomre = deyer("telefon");
  // replace() yalnız İLK tapılanı dəyişir. Ona görə while (şərt doğru olduqca təkrarla) işlədirik:
  // boşluq qalmayana qədər hər dəfə bir boşluğu silirik. Tirelər üçün də eyni.
  while (nomre.indexOf(" ") !== -1) {     // indexOf -1 deyilsə — hələ boşluq var
    nomre = nomre.replace(" ", "");
  }
  while (nomre.indexOf("-") !== -1) {
    nomre = nomre.replace("-", "");
  }
  let reqemler = nomre.replace("+", "");                                  // + işarəsini sil
  let telefonDuzgun = false;
  if (nomre.startsWith("+994") && reqemler.length === 12) {               // startsWith — bununla başlayır?
    telefonDuzgun = true;
  }
  if (nomre.startsWith("0") && reqemler.length === 10) {
    telefonDuzgun = true;
  }
  if (isNaN(Number(reqemler))) {                                          // isNaN — rəqəm deyil? (hərf varsa)
    telefonDuzgun = false;
  }
  if (telefonDuzgun === false) {
    xeta = "Düzgün nömrə yazın (məs. +994 50 123 45 67)";
  }
  if (sahe("telefon", xeta) === false) {
    hamisiDuzgun = false;
  }

  // E-poçt məcburi deyil, amma yazılıbsa @ və nöqtə olmalıdır
  xeta = "";
  const poct = deyer("email");
  if (poct !== "" && (poct.includes("@") === false || poct.includes(".") === false)) {
    xeta = "E-poçt ünvanı düzgün deyil";
  }
  if (sahe("email", xeta) === false) {
    hamisiDuzgun = false;
  }

  // Qaydalarla razılıq qutusu işarələnməlidir (checked — işarələnib)
  xeta = "";
  if (document.getElementById("p-qayda").checked === false) {
    xeta = "Davam etmək üçün qaydalarla razılaşın";
  }
  if (sahe("qayda", xeta) === false) {
    hamisiDuzgun = false;
  }

  // Şəkil çox böyükdürsə
  const fayl = document.getElementById("p-sekil").files[0];
  if (fayl !== undefined && fayl.size > 1024 * 1024) {
    sahe("sekil", "Şəkil 1 MB-dan kiçik olmalıdır");
    hamisiDuzgun = false;
  }

  return hamisiDuzgun;
}


// ---------- 5. Hadisələr ----------

// change — fayl seçiləndə
document.getElementById("p-sekil").addEventListener("change", sekilSecildi);

// blur — istifadəçi sahədən çıxanda (başqa yerə klik edəndə) başlıq dərhal yoxlanılır
document.getElementById("p-basliq").addEventListener("blur", basliqYoxla);

// focus — istifadəçi sahəyə klik edəndə (fokus alanda) həmin sahənin köhnə xəta yazısı silinir.
// Siyahıdakı hər sahə üçün ayrıca hadisə bağlayırıq.
const yoxlananSaheler = ["basliq", "qiymet", "tesvir", "ad", "telefon", "email"];
for (const ad of yoxlananSaheler) {
  document.getElementById("p-" + ad).addEventListener("focus", function () {
    sahe(ad, "");                         // xəta yazısını və qırmızı haşiyəni sil
  });
}

// blur — telefon sahəsindən çıxanda nömrəni qaydaya salırıq: 0501234567 -> +994 501234567
const telefonSahesi = document.getElementById("p-telefon");
telefonSahesi.addEventListener("blur", function () {
  // this — hadisənin baş verdiyi element (telefon sahəsi)
  if (this.value.length === 10 && this.value.startsWith("0")) {
    this.value = "+994 " + this.value.slice(1);   // slice(1) — ilk simvolu (0-ı) atıb qalanını götürür
  }
});

// reset — "Təmizlə" düyməsi (type="reset") formanı ilkin vəziyyətə qaytarır.
// Brauzer yazılanları özü silir, biz isə qırmızı xəta yazılarını və önizləməni təmizləyirik.
document.getElementById("post-form").addEventListener("reset", function () {
  const adlar = ["kateqoriya", "basliq", "qiymet", "seher", "tesvir", "ad", "telefon", "email", "qayda", "sekil"];
  for (const ad of adlar) {               // for...of — siyahının hər elementini gəzir
    sahe(ad, "");
  }
  secilmisSekil = "";
  document.getElementById("onizle").hidden = true;
});

// submit — forma göndəriləndə
document.getElementById("post-form").addEventListener("submit", function (hadise) {
  hadise.preventDefault();                // səhifənin yenilənməsinin qarşısını al

  if (yoxla() === false) {                // səhv varsa dayan
    mesajGoster("Qırmızı ilə işarələnmiş sahələri düzəldin");
    return;
  }

  // confirm() — "OK / Cancel" pəncərəsi açır. OK basılsa true, Cancel basılsa false qaytarır.
  const razi = confirm("Elanı yerləşdirmək istəyirsiniz?");
  if (razi === false) {
    return;
  }

  // Yeni elan obyektini yaradırıq (data.js-dəki elanlarla eyni quruluşda)
  const indi = Date.now();                // indiki vaxt (millisaniyə ilə) — həm id, həm vaxt kimi işlədirik
  const kateqoriya = deyer("kateqoriya");
  const yeniElan = {
    id: indi,
    vaxt: indi,
    basliq: deyer("basliq"),
    qiymet: parseFloat(deyer("qiymet")),  // parseFloat — mətni kəsrli ədədə çevirir ("12.5" -> 12.5)
    vahid: secilenVahid(),                // radio düymələrindən seçilən qiymət növü
    kateqoriya: kateqoriya,
    seher: deyer("seher"),
    rayon: deyer("rayon"),
    saat: 0,
    vip: false,
    veziyyet: deyer("veziyyet"),
    xususiyyetler: { "Kateqoriya": kateqoriyaAdi(kateqoriya), "Şəhər": deyer("seher") },
    tesvir: deyer("tesvir"),
    satici: deyer("ad"),
    telefon: deyer("telefon"),
    email: deyer("email"),
    reng: kateqoriyaIndeksi(kateqoriya),
    sekil: secilmisSekil
  };

  // Şəkil seçilməyibsə, boş "sekil" xüsusiyyəti saxlamağa ehtiyac yoxdur.
  // delete — obyektdən xüsusiyyəti silir.
  if (yeniElan.sekil === "") {
    delete yeniElan.sekil;
  }

  // console.log — brauzerdə F12 → Console bölməsində görünür (yoxlamaq üçün çox faydalıdır)
  console.log("Yeni elan yaradıldı:", yeniElan);

  // Əvvəlki elanları oxuyub yenisini əvvələ əlavə edirik və yenidən saxlayırıq
  const siyahi = yaddasdanOxu("elanix_elanlar", []);
  siyahi.unshift(yeniElan);               // unshift — siyahının ƏVVƏLİNƏ əlavə edir

  // try/catch — yaddaş doludursa proqram sınmasın, xəta mesajı göstərək
  try {
    yaddasaYaz("elanix_elanlar", siyahi);
  } catch (xetaObyekti) {
    // alert() — istifadəçiyə məlumat pəncərəsi göstərir
    alert("Yaddaş doludur. Kiçik şəkil seçin və ya şəkilsiz yerləşdirin.");
    return;
  }

  mesajGoster("Elan uğurla yerləşdirildi!");
  // 0.8 saniyədən sonra yeni elanın səhifəsinə keçirik
  setTimeout(function () {
    location.href = "listing.html?id=" + yeniElan.id;
  }, 800);
});
