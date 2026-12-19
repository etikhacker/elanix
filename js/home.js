// ===================================================================
// home.js — ANA SƏHİFƏNİN KODU (index.html)
// ===================================================================


// ---------- 1. Axtarış panelindəki select-ləri doldur ----------
kateqoriyaSelectDoldur("a-kateqoriya");   // main.js-dəki funksiya
seherSelectDoldur("a-seher");             // main.js-dəki funksiya


// ---------- 2. Kateqoriya kartlarını göstər ----------
// map() — massivin hər kateqoriyası üçün bir HTML mətni düzəldir.
// k => ... — ox funksiyasıdır: k hər dəfə növbəti kateqoriyadır.
// join("") — bütün mətnləri birləşdirib bir mətn edir.
const kateqoriyaHtml = KATEQORIYALAR.map(k =>
  '<a class="kateqoriya" href="catalog.html?kat=' + k.id + '">' +
    '<span class="ikon">' + k.ikon + '</span>' +
    '<span><b>' + k.ad + '</b><br><small>' + pulYaz(k.say) + ' elan</small></span>' +
  '</a>'
).join("");
document.getElementById("kateqoriyalar").innerHTML = kateqoriyaHtml;   // HTML-i səhifəyə yaz


// ---------- 3. VIP elanları göstər ----------
const hamisi = butunElanlar();                  // bütün elanlar
// filter() — şərti ödəyən elementləri seçib YENİ massiv düzəldir.
// e => e.vip === true  — "elan VIP-dirsə saxla" deməkdir.
const vipSiyahi = hamisi.filter(e => e.vip === true);
sirala(vipSiyahi, "yeni");                      // ən təzələri əvvələ qoy
kartlariGoster("vip-tor", vipSiyahi.slice(0, 4));   // slice(0, 4) — ilk 4 elanı götürür


// ---------- 4. Yeni elanlar (tablara görə) ----------
// Tab düyməsinə basılanda bu funksiya işləyir.
// duyme — basılan düymə, kateqoriya — seçilən kateqoriya ("" olsa hamısı)
function yeniElanlariGoster(duyme, kateqoriya) {
  // Bütün tabları adi hala qaytar, basılanı aktiv et
  const tablar = document.querySelectorAll(".tab");
  for (let i = 0; i < tablar.length; i++) {
    tablar[i].className = "tab";
  }
  duyme.className = "tab aktiv";

  // Uyğun elanları seç
  const butun = butunElanlar();
  const siyahi = [];
  for (let i = 0; i < butun.length; i++) {
    const e = butun[i];
    if (e.vip === true) {                                         // VIP-lər yuxarıda artıq var
      continue;                                                   // continue — bunu keç, növbətiyə get
    }
    if (kateqoriya !== "" && e.kateqoriya !== kateqoriya) {       // kateqoriya uyğun deyilsə
      continue;
    }
    siyahi.push(e);
  }

  sirala(siyahi, "yeni");
  kartlariGoster("yeni-tor", siyahi.slice(0, 8));                 // ən təzə 8 elan
}

// Hər tab düyməsinə klik hadisəsi bağlayırıq.
// for...of — massivin (və ya siyahının) hər elementini bir-bir gəzir.
const tabDuymeleri = document.querySelectorAll(".tab");
for (const tab of tabDuymeleri) {
  tab.addEventListener("click", function () {
    // this — basılan tab düyməsi. this.dataset.kat — HTML-dəki data-kat="avto" atributunun dəyəri
    yeniElanlariGoster(this, this.dataset.kat);
  });
}

// Səhifə açılanda "Hamısı" tabı ilə başla
yeniElanlariGoster(document.querySelector(".tab"), "");
