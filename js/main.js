// ===================================================================
// main.js — ORTAQ FUNKSİYALAR
// Bu fayl bütün səhifələrdə işləyir. Burada bir dəfə yazılan funksiyaları
// digər fayllar (home.js, catalog.js, listing.js, post.js) çağırır.
// ===================================================================


// ---------- 1. YADDAŞ (localStorage) ----------
// localStorage — brauzerin yaddaşıdır. Səhifəni bağlasan da məlumat silinmir.
// Yalnız MƏTN saxlaya bilir, ona görə massivləri JSON mətninə çevirib saxlayırıq.

// Yaddaşdan məlumatı oxuyur. İlkinDeyer — yaddaşda heç nə yoxdursa qaytarılacaq dəyərdir.
function yaddasdanOxu(acar, ilkinDeyer) {
  const metn = localStorage.getItem(acar);   // yaddaşdan mətni götür
  if (metn === null) {                       // əgər belə açar yoxdursa
    return ilkinDeyer;                       // ilkin dəyəri qaytar
  }
  return JSON.parse(metn);                   // mətni yenidən massivə/obyektə çevir
}

// Yaddaşa məlumat yazır
function yaddasaYaz(acar, deyer) {
  localStorage.setItem(acar, JSON.stringify(deyer));  // massivi mətnə çevirib saxla
}


// ---------- 2. ELANLARLA İŞ ----------

// Bütün elanları qaytarır: istifadəçinin əlavə etdikləri + data.js-dəki hazır elanlar
function butunElanlar() {
  const menimElanlar = yaddasdanOxu("elanix_elanlar", []);   // istifadəçinin elanları
  for (let i = 0; i < menimElanlar.length; i++) {            // hər birinin üzərindən keçirik
    const kecenMs = Date.now() - menimElanlar[i].vaxt;       // elan yerləşdirildikdən neçə millisaniyə keçib
    menimElanlar[i].saat = kecenMs / 3600000;                // millisaniyəni saata çeviririk (1 saat = 3 600 000 ms)
  }
  return menimElanlar.concat(ELANLAR);                       // iki siyahını birləşdiririk
}

// id-yə görə bir elanı tapır. Tapmasa null qaytarır.
function elanTap(id) {
  const hamisi = butunElanlar();
  const nomre = parseInt(id);            // parseInt — mətni tam ədədə çevirir ("5" -> 5). Ədəd deyilsə NaN verir
  let tapilan = null;                    // əvvəlcə heç nə tapmamışıq
  for (let i = 0; i < hamisi.length; i++) {
    if (hamisi[i].id === nomre) {
      tapilan = hamisi[i];
      break;                             // break — dövrü dayandırır (tapdıq, daha axtarmağa ehtiyac yoxdur)
    }
  }
  return tapilan;
}

// Kateqoriyanın id-sinə görə adını qaytarır (məsələn "avto" -> "Avtomobil")
function kateqoriyaAdi(id) {
  for (let i = 0; i < KATEQORIYALAR.length; i++) {
    if (KATEQORIYALAR[i].id === id) {
      return KATEQORIYALAR[i].ad;
    }
  }
  return "";
}

// Kateqoriyanın massivdəki sıra nömrəsini qaytarır (rəng seçmək üçün lazımdır)
function kateqoriyaIndeksi(id) {
  for (let i = 0; i < KATEQORIYALAR.length; i++) {
    if (KATEQORIYALAR[i].id === id) {
      return i;
    }
  }
  return 0;
}

// Elanları sıralayır. nov: "yeni" (standart), "ucuz" və ya "bahali"
// switch — bir dəyişənin müxtəlif qiymətlərinə görə fərqli kod işlədir (çoxlu else if əvəzinə)
function sirala(siyahi, nov) {
  switch (nov) {
    case "ucuz":
      // (a, b) => a.qiymet - b.qiymet — ox funksiyasıdır (=>).
      // function (a, b) { return a.qiymet - b.qiymet; } yazılışının qısa formasıdır.
      // Nəticə mənfi olsa a əvvəl gəlir, yəni ucuz elan əvvələ düşür.
      siyahi.sort((a, b) => a.qiymet - b.qiymet);
      break;                             // break — switch-dən çıx (yoxsa növbəti case də işləyər)
    case "bahali":
      siyahi.sort((a, b) => a.qiymet - b.qiymet);   // əvvəlcə ucuzdan bahalıya düzürük
      siyahi.reverse();                              // reverse() — sıranı tərsinə çevirir: indi bahalı əvvəldə
      break;
    default:                             // yuxarıdakılardan heç biri deyilsə ("yeni")
      siyahi.sort((a, b) => a.saat - b.saat);       // az saat = daha təzə elan
  }
}

// "Təsadüfi elan" düyməsi: təsadüfi bir elanın səhifəsini açır.
function tesadufiElan() {
  const hamisi = butunElanlar();
  // Elan səhifəsindəyiksə, hazırkı elanın id-sini bilirik ki, eyni elanı yenidən seçməyək.
  // Başqa səhifədədirsə, id yoxdur və parseInt NaN qaytarır (NaN heç nəyə bərabər deyil).
  const cariId = parseInt(new URLSearchParams(location.search).get("id"));
  let secilen;
  // do...while — kod ƏVVƏLCƏ bir dəfə işləyir, sonra şərt yoxlanılır.
  // Təsadüfi elan seçib, əgər hazırkı elandırsa yenidən seçirik.
  do {
    // Math.random() — 0 ilə 1 arasında təsadüfi kəsr ədəd verir (1 daxil deyil).
    // Elan sayına vurub Math.floor ilə aşağı yuvarlaqlaşdırsaq 0 … say-1 arası tam ədəd alırıq.
    const nomre = Math.floor(Math.random() * hamisi.length);
    secilen = hamisi[nomre];
  } while (secilen.id === cariId);
  location.href = "listing.html?id=" + secilen.id;   // həmin elanın səhifəsinə keç
}


// ---------- 3. MƏTNLƏRİ GÖSTƏRMƏK ÜÇÜN KÖMƏKÇİLƏR ----------

// Rəqəmi oxunaqlı yazır: 28500 -> "28 500"
function pulYaz(eded) {
  return eded.toLocaleString("ru-RU");   // rus formatı mində birləri boşluqla ayırır
}

// Elanın qiymətini vahidi ilə yazır: "420 ₼ /ay"
function qiymetYaz(elan) {
  let metn = pulYaz(elan.qiymet) + " ₼";
  if (elan.vahid !== "") {               // vahid varsa (məsələn "/ay") əlavə et
    metn = metn + " " + elan.vahid;
  }
  return metn;
}

// Neçə saat əvvəl olduğunu mətnlə yazır
function neceVaxtOnce(saat) {
  if (saat < 1) {
    const deqiqe = Math.round(saat * 60);        // Math.round — ən yaxın tam ədədə yuvarlaqlaşdırır (4.6 -> 5)
    if (deqiqe < 1) {
      return "İndicə";
    }
    return Math.min(deqiqe, 59) + " dəq əvvəl";  // Math.min — ikisindən kiçiyini seçir ("60 dəq" yazılmasın)
  }
  if (saat < 24) {
    return Math.floor(saat) + " saat əvvəl";   // Math.floor — rəqəmi aşağı yuvarlaqlaşdırır (3.7 -> 3)
  }
  if (saat < 48) {
    return "Dünən";
  }
  return Math.floor(saat / 24) + " gün əvvəl";
}

// İstifadəçinin yazdığı mətndə < və > işarələrini zərərsiz edir.
// Bunu etməsək, kimsə başlığa HTML kod yazıb saytı poza bilər.
// (replace() yalnız İLK tapılanı dəyişir, ona görə split().join() ilə HAMISINI dəyişirik)
function temizle(metn) {
  let netice = String(metn);
  netice = netice.split("<").join("&lt;");    // "<" işarəsini təhlükəsiz formaya çevir
  netice = netice.split(">").join("&gt;");    // ">" işarəsini təhlükəsiz formaya çevir
  netice = netice.split('"').join("&quot;");  // dırnaq işarəsini təhlükəsiz formaya çevir
  return netice;
}

// Elanın şəkil yerinin CSS stilini qaytarır.
// Əgər istifadəçi şəkil yükləyibsə — o şəkil, yoxsa rəngli gradient göstərilir.
function sekilStili(elan) {
  if (elan.sekil) {
    return "background: url('" + elan.sekil + "') center / cover;";
  }
  const r = RENGLER[elan.reng];
  return "background: linear-gradient(135deg, " + r[0] + ", " + r[1] + ");";
}


// ---------- 4. SEÇİLMİŞLƏR (sevimli elanlar) ----------

// Seçilmiş elanların id-lərini qaytarır, məsələn [1, 5, 7]
function sevimlilerOxu() {
  return yaddasdanOxu("elanix_sevimliler", []);
}

// Bu elan seçilmişlərdədirmi? (true / false)
function sevimliMi(id) {
  return sevimlilerOxu().includes(id);   // includes — siyahıda belə element varmı?
}

// Ürək düyməsinə basılanda işləyir (düymələri urekleriBagla() bu funksiyaya bağlayır)
function sevimliBasildi(id) {
  const siyahi = sevimlilerOxu();
  const yeri = siyahi.indexOf(id);       // id siyahıda neçənci yerdədir? Yoxdursa -1 qaytarır
  if (yeri === -1) {
    siyahi.push(id);                     // yoxdursa — siyahının sonuna əlavə et
    mesajGoster("Seçilmişlərə əlavə edildi");
  } else {
    siyahi.splice(yeri, 1);              // varsa — siyahıdan 1 element sil
    mesajGoster("Seçilmişlərdən çıxarıldı");
  }
  yaddasaYaz("elanix_sevimliler", siyahi);   // yeni siyahını yaddaşa yaz
  sayiYenile();                              // yuxarıdakı sayğacı yenilə

  // Ekranda bu elanın bütün ürək düymələrinin şəklini dəyiş.
  // getElementsByClassName — sinif adına görə bütün elementləri tapır
  const duymeler = document.getElementsByClassName("urek-" + id);
  for (let i = 0; i < duymeler.length; i++) {
    if (sevimliMi(id)) {
      duymeler[i].textContent = "❤️";
    } else {
      duymeler[i].textContent = "🤍";
    }
  }

  // Əgər səhifədə sevimlilerDeyisdi funksiyası varsa (kataloqda var), onu da çağır
  if (typeof sevimlilerDeyisdi === "function") {
    sevimlilerDeyisdi();
  }
}

// Header-dəki seçilmişlər sayını yeniləyir
function sayiYenile() {
  const yer = document.getElementById("sevimli-say");
  if (yer === null) {
    return;
  }
  const say = sevimlilerOxu().length;
  yer.textContent = say;
  if (say === 0) {
    yer.style.display = "none";          // 0-dırsa gizlət
  } else {
    yer.style.display = "inline-block";  // varsa göstər
  }
}


// ---------- 5. ELAN KARTI ----------

// Bir elan üçün kartın HTML kodunu mətn kimi qaytarır
function elanKarti(elan) {
  let urek = "🤍";                       // boş ürək
  if (sevimliMi(elan.id)) {
    urek = "❤️";                         // seçilibsə dolu ürək
  }

  let vipNisan = "";
  if (elan.vip) {
    vipNisan = '<span class="vip-nisan">VIP</span>';
  }

  let sekilIci = "📷";                   // şəkil yoxdursa kamera emojisi göstər
  if (elan.sekil) {
    sekilIci = "";
  }

  let yer = elan.seher;                  // yer: "Bakı, Nərimanov"
  if (elan.rayon !== "") {
    yer = elan.seher + ", " + elan.rayon;
  }

  // Aşağıdakı ` (tərs dırnaq) içindəki ${...} hissələri dəyişənin dəyəri ilə əvəz olunur (şablon sətir).
  // data-id — özümüz düzəltdiyimiz atributdur (data-*). Ürək düyməsinə basanda JS bu id-ni oxuyur.
  return `
    <article class="kart">
      <a href="listing.html?id=${elan.id}">
        <div class="kart-sekil" style="${sekilStili(elan)}">${vipNisan}${sekilIci}</div>
        <div class="kart-metn">
          <div class="qiymet">${qiymetYaz(elan)}</div>
          <h3 class="basliq">${temizle(elan.basliq)}</h3>
          <div class="kart-alt">
            <span>📍 ${temizle(yer)}</span>
            <span>${neceVaxtOnce(elan.saat)}</span>
          </div>
        </div>
      </a>
      <button class="urek urek-${elan.id}" data-id="${elan.id}" title="Seçilmişlərə əlavə et / çıxar">${urek}</button>
    </article>`;
}

// Qutunun içindəki bütün ürək düymələrinə klik hadisəsi bağlayır.
// Kartları innerHTML ilə yazandan SONRA çağırılır (çünki düymələr ancaq indi yaranıb).
function urekleriBagla(qutu) {
  const ureklar = qutu.getElementsByClassName("urek");   // sinfi "urek" olan bütün düymələr
  for (let i = 0; i < ureklar.length; i++) {
    // addEventListener("click", ...) — düyməyə basılanda verilən funksiya işləyir
    ureklar[i].addEventListener("click", function () {
      // this — basılan düymənin özüdür; this.dataset.id — onun data-id atributunun dəyəri (mətn)
      sevimliBasildi(parseInt(this.dataset.id));
    });
  }
}

// Elanlar siyahısını səhifədə göstərir.
// yerId — kartların qoyulacağı elementin id-si, siyahi — göstəriləcək elanlar
function kartlariGoster(yerId, siyahi) {
  const qutu = document.getElementById(yerId);

  // map() — massivin hər elementi üçün funksiyanı işlədib YENİ massiv düzəldir.
  // Burada hər elan üçün elanKarti(e) çağırılır və nəticədə kart mətnlərindən ibarət massiv alınır.
  // join("") — massivin elementlərini aralarında heç nə qoymadan bir mətnə birləşdirir.
  let html = siyahi.map(e => elanKarti(e)).join("");

  if (siyahi.length === 0) {              // heç nə tapılmayıbsa mesaj göstər
    html = '<div class="bos"><h3>Elan tapılmadı</h3><p>Filtrləri dəyişməyi yoxlayın.</p></div>';
  }
  qutu.innerHTML = html;                  // hazır HTML-i səhifəyə yaz
  urekleriBagla(qutu);                    // yeni yaranan ürək düymələrinə hadisə bağla
}


// ---------- 6. KİÇİK BİLDİRİŞ (toast) ----------

let mesajSayqaci;   // bildirişi gizlədən taymerin yadda saxlandığı yer

function mesajGoster(metn) {
  let qutu = document.getElementById("mesaj");
  if (qutu === null) {                         // qutu hələ yoxdursa yaradırıq
    qutu = document.createElement("div");
    qutu.id = "mesaj";
    document.body.appendChild(qutu);           // səhifənin sonuna əlavə et
  }
  qutu.textContent = metn;                     // mətni yaz
  qutu.className = "mesaj gorunur";            // CSS ilə görünən et
  clearTimeout(mesajSayqaci);                  // əvvəlki taymeri ləğv et
  mesajSayqaci = setTimeout(function () {      // 2 saniyədən sonra gizlət
    qutu.className = "mesaj";
  }, 2000);
}


// ---------- 7. MOBİL MENYU ----------

// ☰ düyməsinə basanda menyunu açır/bağlayır
function menyuAcBagla() {
  document.getElementById("menyu").classList.toggle("acig");   // "acig" sinfi varsa silir, yoxdursa əlavə edir
}


// ---------- 8. SELECT-LƏRİ DOLDURMAQ ----------

// Kateqoriya siyahısını select-in içinə seçim kimi əlavə edir
function kateqoriyaSelectDoldur(selectId) {
  const select = document.getElementById(selectId);
  for (let i = 0; i < KATEQORIYALAR.length; i++) {
    select.innerHTML += '<option value="' + KATEQORIYALAR[i].id + '">' + KATEQORIYALAR[i].ad + "</option>";
  }
}

// Şəhər siyahısını select-in içinə seçim kimi əlavə edir
function seherSelectDoldur(selectId) {
  const select = document.getElementById(selectId);
  for (let i = 0; i < SEHERLER.length; i++) {
    select.innerHTML += '<option value="' + SEHERLER[i] + '">' + SEHERLER[i] + "</option>";
  }
}


// ---------- 9. İSTİFADƏÇİ (obyekt və metod nümunəsi) ----------
// Obyekt — məlumatları (ad) və funksiyaları (daxilOl, salam) bir yerdə saxlayır.
// Obyektin içindəki funksiya METOD adlanır.
const istifadeci = {
  ad: "",                                   // daxil olan istifadəçinin adı (əvvəlcə boş)

  daxilOl() {
    // prompt() — istifadəçidən mətn soruşan pəncərə açır. Cancel basılsa null qaytarır.
    const yazilan = prompt("Adınızı daxil edin:");
    if (yazilan !== null && yazilan.trim() !== "") {
      this.ad = yazilan.trim();             // this — bu obyektin özüdür (yəni istifadeci)
      console.log("İstifadəçi daxil oldu:", this.ad);   // console.log — F12 → Console bölməsində görünür
      mesajGoster(this.salam());            // başqa metodu da this ilə çağırırıq
      document.getElementById("daxil-ol").textContent = "👤 " + this.ad;   // düymənin yazısını dəyiş
    }
  },

  salam() {
    return "Salam, " + this.ad + "!";
  }
};


// ---------- 10. SƏHİFƏ AÇILANDA ----------

// Footer-dəki ili avtomatik yazır (hər il əl ilə dəyişməyə ehtiyac qalmır)
function ilYaz() {
  const yer = document.getElementById("il");
  if (yer !== null) {
    yer.textContent = new Date().getFullYear();   // new Date() — indiki tarix, getFullYear() — il (məs. 2026)
  }
}

// DOMContentLoaded — HTML tam oxunub səhifədəki bütün elementlər hazır olanda işləyir.
// Header-dəki düymələri burada hadisəyə bağlayırıq.
document.addEventListener("DOMContentLoaded", function () {
  sayiYenile();                             // header-dəki seçilmişlər sayını göstər
  ilYaz();                                  // footer-dəki ili yaz

  // ☰ düyməsi → menyunu aç/bağla
  document.getElementById("menyu-duymesi").addEventListener("click", menyuAcBagla);

  // "Daxil ol" düyməsi → istifadeci obyektinin daxilOl() metodu
  document.getElementById("daxil-ol").addEventListener("click", function () {
    istifadeci.daxilOl();
  });

  // "Təsadüfi elan" düyməsi hər səhifədə yoxdur, ona görə əvvəlcə yoxlayırıq (null — tapılmadı)
  const tesadufiDuyme = document.getElementById("tesadufi-duyme");
  if (tesadufiDuyme !== null) {
    tesadufiDuyme.addEventListener("click", tesadufiElan);
  }
});

// keydown — klaviaturada düymə basılanda. Escape basılsa açıq mobil menyu bağlanır.
document.addEventListener("keydown", function (hadise) {
  if (hadise.key === "Escape") {            // hadise.key — basılan düymənin adı
    document.getElementById("menyu").classList.remove("acig");
  }
});
