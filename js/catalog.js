// ===================================================================
// catalog.js — KATALOQ SƏHİFƏSİNİN KODU (catalog.html)
// Filtr, sıralama və səhifələmə burada işləyir.
// ===================================================================


// ---------- 1. Əsas dəyişənlər ----------
const SEHIFEDE = 9;          // bir səhifədə neçə elan göstərilsin
let cariSehife = 1;          // hazırda neçənci səhifədəyik

// URL-dəki parametrləri oxuyuruq. Məsələn catalog.html?kat=avto&q=camry
const parametrler = new URLSearchParams(location.search);

// favs=1 olarsa, yalnız seçilmiş (sevimli) elanlar göstəriləcək
let yalnizSevimliler = false;
if (parametrler.get("favs") === "1") {
  yalnizSevimliler = true;
}

// URL-də parametr yoxdursa get() null qaytarır. Biz isə boş mətn istəyirik.
function parametr(ad) {
  const deyer = parametrler.get(ad);
  if (deyer === null) {
    return "";
  }
  return deyer;
}


// ---------- 2. Formanı hazırla ----------
kateqoriyaSelectDoldur("f-kateqoriya");     // select-lərə seçimləri əlavə et
seherSelectDoldur("f-seher");

// URL-dən gələn dəyərləri sahələrə yaz (məsələn ana səhifədəki axtarışdan gələn)
document.getElementById("f-q").value = parametr("q");
document.getElementById("f-kateqoriya").value = parametr("kat");
document.getElementById("f-seher").value = parametr("seher");
if (parametr("vip") === "1") {
  document.getElementById("f-vip").checked = true;   // checked — qutu işarələnib
}


// ---------- 3. Filtr: şərtlərə uyğun elanları seçir ----------
function filtrle() {
  // Formadakı dəyərləri oxuyuruq
  const soz = document.getElementById("f-q").value.trim().toLowerCase();   // trim — kənardakı boşluqları silir
  const kat = document.getElementById("f-kateqoriya").value;
  const seher = document.getElementById("f-seher").value;
  const min = document.getElementById("f-min").value;
  const max = document.getElementById("f-max").value;
  const veziyyet = document.getElementById("f-veziyyet").value;
  const yalnizVip = document.getElementById("f-vip").checked;

  const hamisi = butunElanlar();

  // filter() — hər elan üçün içindəki funksiyanı işlədir.
  // Funksiya true qaytarsa elan siyahıda qalır, false qaytarsa siyahıdan çıxır.
  const netice = hamisi.filter(function (e) {
    // Hər şərt üçün: uyğun deyilsə false qaytarırıq (elan çıxır)
    if (yalnizSevimliler && !sevimliMi(e.id)) {
      return false;                          // seçilmişlərdə deyil
    }
    if (kat !== "" && e.kateqoriya !== kat) {
      return false;                          // kateqoriya uyğun deyil
    }
    if (seher !== "" && e.seher !== seher) {
      return false;                          // şəhər uyğun deyil
    }
    if (min !== "" && e.qiymet < Number(min)) {
      return false;                          // qiymət minimumdan azdır
    }
    if (max !== "" && e.qiymet > Number(max)) {
      return false;                          // qiymət maksimumdan çoxdur
    }
    if (veziyyet !== "" && e.veziyyet !== veziyyet) {
      return false;                          // vəziyyət uyğun deyil
    }
    if (yalnizVip && e.vip === false) {
      return false;                          // VIP istənilir, bu isə VIP deyil
    }
    if (soz !== "" && e.basliq.toLowerCase().indexOf(soz) === -1) {
      return false;                          // başlıqda axtarılan söz yoxdur (-1 tapılmadı deməkdir)
    }
    return true;                             // bütün şərtlərdən keçdi — elan qalır
  });

  return netice;
}


// ---------- 4. Nəticələri ekranda göstər ----------
function goster() {
  const netice = filtrle();                                       // uyğun elanları tap
  sirala(netice, document.getElementById("siralama").value);      // seçilmiş qaydada sırala

  // Səhifələmə: neçə səhifə lazımdır?
  const umumiSehife = Math.ceil(netice.length / SEHIFEDE);        // Math.ceil — yuxarı yuvarlaqlaşdırır (18/9=2, 19/9=3)
  if (cariSehife > umumiSehife) {
    cariSehife = 1;
  }
  const baslangic = (cariSehife - 1) * SEHIFEDE;                  // cari səhifənin ilk elanı hansı sıradadır
  const buSehife = netice.slice(baslangic, baslangic + SEHIFEDE); // yalnız bu səhifənin elanlarını kəs

  // Başlığı müəyyən et
  const kat = document.getElementById("f-kateqoriya").value;
  let basliq = "Bütün elanlar";
  let yol = "Bütün elanlar";
  if (yalnizSevimliler) {
    basliq = "Seçilmiş elanlar";
    yol = "Seçilmişlər";
  } else if (kat !== "") {
    basliq = kateqoriyaAdi(kat) + " elanları";
    yol = kateqoriyaAdi(kat);
  }

  // "18 elan tapıldı (1–9 göstərilir)" yazısı.
  // Math.min — ikisindən kiçiyini seçir: son səhifədə elan 9-dan az ola bilər.
  const sonuncu = Math.min(baslangic + SEHIFEDE, netice.length);
  let sayYazisi = netice.length + " elan tapıldı";
  if (netice.length > 0) {
    sayYazisi = sayYazisi + " (" + (baslangic + 1) + "–" + sonuncu + " göstərilir)";
  }

  document.getElementById("sehife-basligi").textContent = basliq;
  document.getElementById("yol-yazi").textContent = yol;
  document.getElementById("say-yazisi").textContent = sayYazisi;

  kartlariGoster("netice", buSehife);     // kartları göstər (main.js)
  sehifeleriGoster(umumiSehife);          // səhifə nömrələrini göstər
}

// Səhifə nömrələri düymələrini yaradır: 1 2 3 ...
function sehifeleriGoster(umumiSehife) {
  let html = "";
  if (umumiSehife > 1) {                  // yalnız 2 və daha çox səhifə varsa göstər
    for (let i = 1; i <= umumiSehife; i++) {
      let sinif = "";
      if (i === cariSehife) {
        sinif = "aktiv";                  // cari səhifənin düyməsi rənglənir
      }
      // data-sehife — düymənin hansı səhifəyə aid olduğunu özündə saxlayır
      html = html + '<button class="' + sinif + '" data-sehife="' + i + '">' + i + "</button>";
    }
  }
  const qutu = document.getElementById("sehifeler");
  qutu.innerHTML = html;

  // Yeni yaranan düymələrə klik hadisəsi bağlayırıq.
  // getElementsByTagName — teqin adına görə (burada "button") bütün elementləri tapır.
  const duymeler = qutu.getElementsByTagName("button");
  for (let i = 0; i < duymeler.length; i++) {
    duymeler[i].addEventListener("click", function () {
      sehifeSec(parseInt(this.dataset.sehife));   // this — basılan düymə
    });
  }
}

// Səhifə nömrəsinə basanda işləyir
function sehifeSec(nomre) {
  cariSehife = nomre;
  goster();
  window.scrollTo(0, 0);                  // səhifəni yuxarı qaytar
}


// ---------- 5. Düymələr və hadisələr ----------

// submit — forma göndəriləndə ("Nəticələri göstər" basılanda və ya Enter)
document.getElementById("filtr-form").addEventListener("submit", function (hadise) {
  hadise.preventDefault();                // formanın səhifəni yeniləməsinin qarşısını al
  cariSehife = 1;                         // yenidən birinci səhifədən başla
  goster();
});

// change — sıralama seçimi dəyişəndə nəticələr yenidən göstərilir
document.getElementById("siralama").addEventListener("change", goster);

// click — "Təmizlə" düyməsinə basılanda filtrlər sıfırlanır
document.getElementById("temizle").addEventListener("click", filtriTemizle);

// input — axtarış sahəsinə hər hərf yazılanda işləyir (canlı axtarış, Enter basmaq lazım deyil)
document.getElementById("f-q").addEventListener("input", function () {
  cariSehife = 1;
  goster();
});

// "Təmizlə" düyməsi: bütün filtrləri sıfırlayır
function filtriTemizle() {
  document.getElementById("f-q").value = "";
  document.getElementById("f-kateqoriya").value = "";
  document.getElementById("f-seher").value = "";
  document.getElementById("f-min").value = "";
  document.getElementById("f-max").value = "";
  document.getElementById("f-veziyyet").value = "";
  document.getElementById("f-vip").checked = false;
  yalnizSevimliler = false;
  cariSehife = 1;
  goster();
}

// Seçilmişlər səhifəsində ürəyi söndürəndə siyahı yenilənsin.
// (main.js-dəki sevimliBasildi funksiyası bunu özü çağırır)
function sevimlilerDeyisdi() {
  if (yalnizSevimliler) {
    goster();
  }
}


// ---------- 6. Səhifə açılanda ----------
goster();
