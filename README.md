# Elanix — elan saytı (HTML, CSS, JavaScript)

Sadə elan saytı: elanlara baxmaq, axtarmaq, filtrləmək, seçilmişlərə əlavə etmək və yeni elan yerləşdirmək olur.
Heç bir framework və ya server yoxdur — yalnız **HTML + CSS + JavaScript**.
Kod mühazirə materiallarındakı (HTML, CSS, JS PDF-ləri) mövzulara uyğun yazılıb və hər yerdə Azərbaycan dilində izahlı şərhlər var.

## Necə açmaq olar
`index.html` faylını iki dəfə klikləyib brauzerdə açın. Quraşdırma lazım deyil.

## Fayllar
| Fayl | Nə edir |
|---|---|
| `index.html` | Ana səhifə: axtarış, kateqoriyalar, VIP elanlar, tablı yeni elanlar |
| `catalog.html` | Kataloq: filtr, sıralama, səhifələmə |
| `listing.html` | Elan səhifəsi: şəkil, cədvəl, xəritə, oxşar elanlar |
| `post.html` | Yeni elan formu (yoxlama ilə) |
| `css/style.css` | Bütün dizayn (bölmələrə ayrılıb, şərhlərlə) |
| `js/data.js` | Mock data: kateqoriyalar, şəhərlər, 18 elan |
| `js/main.js` | Ortaq funksiyalar (yaddaş, kart, sevimlilər, menyu, prompt/confirm) |
| `js/home.js`, `catalog.js`, `listing.js`, `post.js` | Hər səhifənin öz kodu |

## PDF mövzuları kodun harasındadır
**HTML**
| Mövzu | Harada |
|---|---|
| table, tr, th, td, tfoot | `listing.html` (xüsusiyyətlər cədvəli) |
| figure / figcaption, iframe | `listing.html` (şəkil, xəritə) |
| address, dl/dt/dd, time, mark, strong, em, abbr, hr | `listing.html`, footer, `catalog.html` |
| form, fieldset/legend, radio, checkbox, datalist, email, tel | `post.html` |
| required, pattern, min, max, readonly, disabled, autofocus, spellcheck | `post.html` |
| details/summary, ol, HTML entities (`&copy;`) | `index.html`, footer |
| mailto:, tel:, target="_blank" | footer, `listing.html` |

**CSS**
| Mövzu | Harada (`style.css`) |
|---|---|
| @keyframes / animation | "ANİMASİYALAR" bölməsi |
| pseudo-class (:hover, :focus, :nth-child ...), pseudo-element (::before, ::after) | kartlar, düymələr, form |
| attribute selector, combinator (`>`, `+`, `~`) | form və cədvəl qaydaları |
| hsl/rgb, background-*, rem/em/vh/vw/ch | rənglər, hero, şrift ölçüləri |
| aspect-ratio, grid-template-areas, border-collapse | şəkil qutusu, kataloq, cədvəl |
| flexbox, grid, media query | bütün səhifələr |

**JavaScript**
| Mövzu | Harada |
|---|---|
| addEventListener (click, change, input, submit, keydown, focus, blur, reset) | bütün js faylları |
| DOMContentLoaded, defer | `main.js`, HTML head |
| data-* və `this.dataset` | `home.js`, `catalog.js`, `main.js` |
| switch | `main.js` → `sirala()` |
| while, do...while, break, continue | `post.js`, `main.js` (`tesadufiElan`, `elanTap`) |
| for, for...of, for...in | `catalog.js`, `home.js`, `listing.js` |
| arrow function, map, filter, reverse | `home.js`, `main.js`, `catalog.js` |
| prompt, confirm, alert, console.log | `main.js`, `post.js` |
| obyekt + metod + `this`, delete | `main.js` (`istifadeci`), `post.js` |
| parseInt, parseFloat, Math.*, Date, toUpperCase | `main.js`, `listing.js`, `post.js` |
| getElementById/ClassName/TagName, hidden, classList | hər yerdə |

## PDF-lərdə olmayan, amma istifadə olunan mövzular
Müəllim soruşsa, bunları ayrıca izah etmək lazımdır (şərhlərdə də izah olunub):
- `localStorage` + `JSON.parse/stringify` — elanları və sevimliləri brauzerdə saxlamaq üçün (`main.js`)
- `URLSearchParams` — linkdən `?id=5` kimi parametr oxumaq (`listing.js`, `catalog.js`)
- `FileReader` — yüklənən şəkli oxumaq (`post.js`)
- `setTimeout`, `try/catch` (`main.js`, `post.js`)
- `toLocaleString` / `slice` / `template literal` (`` `...${}` ``) — qiymət və kart HTML-i üçün

## Məhdudiyyətlər
- Xəritə (iframe) yalnız internet olanda görünür.
- "Mesaj yaz" və "Daxil ol" demo xarakterlidir (server yoxdur).
- Elanlar brauzerin yaddaşındadır: başqa brauzerdə/kompüterdə görünməz.
- Onluq qiymətlər "12,5" kimi göstərilir.
