# AvLinks — Roadmap (MVP → RC)

> Amaç: Seni **0 noktasından** alıp MVP’ye götürmek. Her aşamada **yapılacaklar listesi**, **kabul kriteri (DoD)**, **komutlar** ve **Cursor Prompt** veriyorum. Önce MVP’yi bitiriyoruz; RC (release candidate) işleri sona kalıyor.
>
> **Politika güncellemesi:** Kayıt sonrası **e‑posta doğrulaması otomatik**, **meslek doğrulaması %100 manuel** (VerificationRequest: `SUBMITTED → UNDER_REVIEW → APPROVED/REJECTED`). **AUTHOR yalnız `Publication`** oluşturur; **`Law/LawArticle` ve `Case` yazma yalnız `EDITOR/ADMIN`**. Publish yetkisi **EDITOR+**.

---

## Legend

* **Durum:** ☐ TODO · ☐ DOING · ☑ DONE · ☐ BLOCKED
* **Öncelik:** P0 (kritik), P1 (önemli), P2 (iyi olur)
* **Bağımlılık:** Bu işten önce yapılması şart olanlar
* **DoD (Kabul Kriteri):** İşin bitti sayılması için gereken doğrulamalar

> Not: Her aşamanın **Cursor Prompt**’unu aynen kopyalayıp Cursor’a ver.

---

## AŞAMA 0 — Hazırlık & Kurallar (P0)

**Durum:** ☐ TODO · **Bağımlılık:** yok

### Yapılacaklar

* ☐ `README.md` oluşturuldu mu? (Kurulum, .env, scriptler)
* ☐ `.cursor/rules/` altında **Always** ve **Auto-Attached** kurallar kaydedildi mi?
* ☐ `.env.example` hazır mı? `.gitignore` ayarlı mı?
* ☐ Docker Compose ile **Postgres + MinIO** çalışıyor mu?

### Komutlar

```bash
pnpm install
cp .env.example .env
docker compose up -d
```

### DoD

* ☐ Lint/Typecheck/Test çalıştırılabiliyor.
* ☐ `README.md` ve kurallar repoda.

---

## AŞAMA 1 — Uygulama İskeleti (Next.js + UI) (P0)

**Durum:** ☐ TODO · **Bağımlılık:** Aşama 0

### Yapılacaklar

* ☐ `apps/web` (veya `app/`) altında **Next.js (App Router)** iskeleti
* ☐ **Tailwind + shadcn/ui** kurulumu, tema toggle (dark/light)
* ☐ **Sayfalar:** `/`, `/giris`, `/kayit`, `/mevzuat`, `/mevzuat/[law]`, `/mevzuat/[law]/m-[no]`, `/ictihat`, `/ictihat/[slug]`, `/yazi`, `/yazi/[slug]`, `/u/[kullaniciadi]`
* ☐ Her sayfada `<title>` ve `description` (metadata) placeholder’ları
* ☐ Navbar + footer, mobil-first, WCAG AA kontrolleri

### DoD

* ☐ Tüm sayfalar açılıyor, 404 yok.
* ☐ UI **Modern UI/UX standardı**na uyuyor.

### Cursor Prompt

```
Görev: AvLinks için Next.js (App Router) iskeleti kur ve aşağıdaki sayfaları oluştur.
Kurallar: .cursor/rules içindeki UI/SEO/slug ve Always kurallarına uy. Modern UI/UX (WCAG AA, mobil-first) şart.
İstekte bulun: Tailwind + shadcn/ui kur, tema toggle ekle, navbar/footer oluştur.
Sayfalar: /, /giris, /kayit, /mevzuat, /mevzuat/[law], /mevzuat/[law]/m-[no], /ictihat, /ictihat/[slug], /yazi, /yazi/[slug], /u/[kullaniciadi].
Her sayfaya anlamlı <title> ve description placeholder’ı ekle. Dosya/diff üret, gereken komutları listele ama çalıştırma.
```

---

## AŞAMA 2 — Kimlik (NextAuth) & RBAC & Manuel Doğrulama (P0)

**Durum:** ☐ TODO · **Bağımlılık:** Aşama 1, DB

### Yapılacaklar

* ☐ Prisma şeması: `User`, `Account`, `Session`, `VerificationToken`, `Role` + **`VerificationRequest`** (status: `SUBMITTED|UNDER_REVIEW|APPROVED|REJECTED`, `evidence`, `reviewerId?`, `notes?`)
* ☐ NextAuth.js **PrismaAdapter** entegrasyonu
* ☐ Giriş/Kayıt ekranları (e‑posta **doğrulama maili otomatik**)
* ☐ **Manuel doğrulama** için basit yönetim görünümü: başvurular listesi, filtreleme, onay/red, not
* ☐ Korunan sayfalar için middleware (role guard)

### DoD

* ☐ Kayıt → **e‑posta doğrulama (otomatik mail)** → giriş akışı çalışıyor.
* ☐ Kullanıcı **VerificationRequest** oluşturuyor; admin **APPROVE/REJECT** ediyor; `User.verifiedStatus` ve rol güncelleniyor (AUTHOR).
* ☐ **Otomatik baro doğrulaması yok**.
* ☐ `/u/[kullaniciadi]` sahibi dışında düzenlenemiyor.

### Cursor Prompt

```
Görev: NextAuth.js’yi PrismaAdapter ile kur; RBAC’ı uygula; **tamamen manuel meslek doğrulaması** akışını ekle.
İstekte bulun: Prisma şemasına VerificationRequest ekle; migration + rollback planı yaz; yönetim için basit inceleme listesi/eylemleri üret.
Koruma: Yazma yetkileri role göre sınırlandırılacak (AUTHOR yalnız Publication; Law/Case yalnız EDITOR+). Diff ve komutları ver.
```

---

## AŞAMA 3 — Veri Modeli & Migration (P0)

**Durum:** ☐ TODO · **Bağımlılık:** Aşama 2

### Yapılacaklar

* ☐ Modeller: `Publication` (yazı), `Law`, `LawArticle`, `Case` (ictihat), `Comment`, `Media`, `Log`, **`VerificationRequest`**
* ☐ İlişkiler ve indexler
* ☐ Seed: örnek kullanıcı + örnek içerik

### DoD

* ☐ `pnpm prisma migrate dev` sorunsuz.
* ☐ Basit CRUD testleri geçiyor.

### Cursor Prompt

```
Görev: Aşağıdaki veri modelini Prisma ile tanımla: Publication, Law, LawArticle, Case, Comment, Media, Log, VerificationRequest.
Her model için minimum alanları öner ve index ilişkilerini kur. Migration + rollback planı yaz. Seed dosyası ekle.
```

---

## AŞAMA 4 — Mevzuat Yükleme & Parser (yalnız EDITOR+) (P1)

**Durum:** ☐ TODO · **Bağımlılık:** Aşama 3

### Yapılacaklar

* ☐ `POST /api/laws` ile metin yükleme (yalnız **EDITOR/ADMIN**)
* ☐ Makaleleri madde bazında `LawArticle` tablosuna ayırma
* ☐ Basit yönetim UI’sı: Yüklenen kanunu listele, madde sayısı göster

### DoD

* ☐ TBK gibi bir örnek metin yüklendiğinde maddeler doğru ayrılıyor.
* ☐ Hata durumları `{ ok:false, error }` dönüyor.
* ☐ **AUTHOR rolü yazma denediğinde 403** alıyor; **EDITOR+** yazabiliyor.

### Cursor Prompt

```
Görev: /api/laws endpoint’i ile kanun metni al ve LawArticle kayıtları üret (ROLE ≥ EDITOR şartı).
Kriterler: Türkçe madde başlık/desenleri için regex öner, hatalı satırlarda rapor ver. Yetkisiz denemede 403 döndür.
UI: Basit yönetim ekranı ile yükleme ve sonuç özetini göster.
```

---

## AŞAMA 5 — İçerik (Yayın/İçtihat) & Moderasyon (P0)

**Durum:** ☐ TODO · **Bağımlılık:** Aşama 3

### Yapılacaklar

* ☐ Yayın (Publication) akışı: **DRAFT → IN\_REVIEW → PUBLISHED** (AUTHOR taslak açar; publish EDITOR+)
* ☐ Yorum akışı: **PENDING → VISIBLE → HIDDEN**
* ☐ İçtihat (Case) yazma/düzenleme: yalnız **EDITOR/ADMIN**
* ☐ Editör paneli: bekleyen içerikler, onay/red nedenleri

### DoD

* ☐ Rol ve durum geçişleri **Log**’lanıyor.
* ☐ **AUTHOR yalnız Publication** oluşturabiliyor; Law/Case yazma denemesi **403**.
* ☐ Uygunsuz dil filtresi ve rate-limit devrede.

### Cursor Prompt

```
Görev: Publication ve Comment için durum makineleri kur. Case için yazma yalnız EDITOR+.
Editör görünümü: Bekleyenleri listele, onayla/reddet, gerekçe gir. Rate-limit ve uygunsuz dil filtresi ekle. Testleri yaz.
```

---

## AŞAMA 6 — Medya Yükleme (2 MB, alt metin) (P0)

**Durum:** ☐ TODO · **Bağımlılık:** Aşama 3

### Yapılacaklar

* ☐ UI: Drag\&drop + ilerleme + önizleme + **alt metin zorunlu**
* ☐ API: MIME + magic-bytes, EXIF temizliği, WebP dönüşüm, 400/800/1200 thumb
* ☐ Depolama: Lokal MinIO, prod S3

### DoD

* ☐ 2 MB üstü dosyada net hata, çözüm önerisi.
* ☐ Alt metin girilmeden yayın yok.

### Cursor Prompt

```
Görev: Medya yükleme bileşeni ve API’sını kur. Limit 2 MB, türler JPG/PNG/WEBP.
İşlemler: EXIF temizliği, WEBP, 3 boyut thumbnail. Kayıt: Media tablosu. UI uyarı/hata metinleri.
```

---

## AŞAMA 7 — Basit Arama (MVP) (P1)

**Durum:** ☐ TODO · **Bağımlılık:** Aşama 3, 5

### Yapılacaklar

* ☐ Publication/Case/Law başlık + özet üzerinde LIKE/ILIKE arama
* ☐ Arama kutusu ve sonuç listesi (sayfalama)

### DoD

* ☐ En az 20 içerikte doğru sonuçlar, boş/uzun sorgu korumaları.

### Cursor Prompt

```
Görev: Başlık+özet alanlarında basit arama API’sı yaz ve UI’da göster.
Performans: LIMIT/OFFSET ve index öner. Kötü niyetli sorgular için guard ekle.
```

---

## AŞAMA 8 — GA4 (MVP) (P1)

**Durum:** ☐ TODO · **Bağımlılık:** Aşama 1

### Yapılacaklar

* ☐ Global GA4 etiketi
* ☐ İçerik sayfalarında `content_view` event’i: `content_id`, `content_type`, `author_id_hash`

### DoD

* ☐ GA4 Realtime’da olaylar görünüyor.

### Cursor Prompt

```
Görev: GA4 global tag’i ekle ve içerik sayfalarında content_view event’i gönder.
Parametreler: content_id, content_type(yazi|ictihat|madde), author_id_hash.
```

---

## AŞAMA 9 — SEO (MVP) (P1)

**Durum:** ☐ TODO · **Bağımlılık:** Aşama 1, 5

### Yapılacaklar

* ☐ Title/Description çıksın (metadata)
* ☐ H1→H2→H3 hiyerarşisi
* ☐ `sitemap.xml` + `robots.txt`

### DoD

* ☐ Lighthouse SEO skoru ≥ 90.

### Cursor Prompt

```
Görev: Tüm sayfalarda anlamlı <title> ve meta description üret, başlık hiyerarşisini düzelt.
MVP sonunda sitemap.xml ve robots.txt üret. Lighthouse ≥ 90 hedefle.
```

---

## AŞAMA 10 — Testler & CI (P0)

**Durum:** ☐ TODO · **Bağımlılık:** 1–9

### Yapılacaklar

* ☐ Jest + Testing Library yapılandırma
* ☐ Kritik akış testleri: auth, rol geçişi, yorum moderasyonu, medya yükleme, parser
* ☐ Husky + lint-staged kontrolü

### DoD

* ☐ `pnpm test` yeşil, CI’da tüm adımlar geçiyor.

### Cursor Prompt

```
Görev: Test altyapısını kur ve kritik akışlara test yaz. Husky + lint-staged ile pre-commit çalışsın.
CI’da lint/typecheck/test adımlarını çalıştıracak yapılandırmayı ekle (GitHub Actions örneği ver).
```

---

## AŞAMA 11 — Healthcheck & Hata İzleme (P1)

**Durum:** ☐ TODO · **Bağımlılık:** 1–3

### Yapılacaklar

* ☐ `/api/health` ucu (DB/depodan sinyal)
* ☐ Sentry (opsiyonel, env ile aç/kapat)

### DoD

* ☐ Health çıkışı 200 OK, hata durumları anlaşılır mesaj veriyor.

### Cursor Prompt

```
Görev: /api/health uç noktasını yaz ve Sentry’yi opsiyonel entegre et.
Yan etkisiz ve hızlı olsun; hata durumlarında kısa ve anlaşılır mesaj dön.
```

---

## AŞAMA 12 — Yayına Hazırlık (Pre-Launch) (P0)

**Durum:** ☐ TODO · **Bağımlılık:** 1–11

### Yapılacaklar

* ☐ Prod Postgres + S3 (bucket/policy)
* ☐ `.env` prod değerleri (güvenli paylaşım)
* ☐ `prisma migrate deploy`
* ☐ Smoke test: kayıt, giriş, içerik görüntüleme, arama, medya yükleme

### DoD

* ☐ Prod ortamda temel akışlar çalışıyor; error rate normal.

### Cursor Prompt

```
Görev: Prod dağıtım için kontrol listesi oluştur.
DB/S3 yapılandır, env’leri hazırla, migrate deploy çalıştır, smoke test senaryolarını doğrula.
```

---

## RC (MVP sonrası)

* MeiliSearch tam entegrasyon (indexler, retry, arka plan işler)
* GA4 Data API ile yazar panoları
* Google Ads açılışı (slot yerleşimleri, sınırlar, etiketleme)
* Sentry tam açılış + uyarı kanalları
* Performans iyileştirmeleri (LCP/CLS; görsel optimizasyonları)

---

## Güncelleme Kaydı

* **Son güncelleme:** 28.08.2025
* Değişiklikleri buraya kısa satırlarla ekle.
