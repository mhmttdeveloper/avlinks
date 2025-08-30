# AvLinks — Hukuk Platformu (MVP) · README

## Kısa Özet

AvLinks, hukuk içeriği (mevzuat, içtihat, yazılar) için topluluk tabanlı bir platformdur. Bu README; **hızlı kurulum**, **dizin hedefi**, **ortam değişkenleri** ve **kalite kapıları**nı özetler. Ayrıntılı proje kuralları `.cursor/rules/` altındadır.

---

## Teknoloji Yığını (hedef)

* **Next.js (App Router) + TypeScript (strict)**
* **Tailwind + shadcn/ui** (Modern UI/UX & WCAG AA)
* **Prisma + PostgreSQL** (ORM & DB)
* **NextAuth.js** (Kimlik)
* **S3 uyumlu depolama** (Prod), **MinIO + Docker** (lokal)
* **GA4** (analitik, MVP) · **Sentry (opsiyonel)**

---

## Dizin Hedefi

```
apps/
  web/          # Next.js (frontend)
  api/          # (İstersen) ayrı API katmanı; yoksa web/app/api kullan
prisma/         # schema.prisma, migrations, seed
docs/           # teknik kararlar, kurallar, roadmap
.cursor/
  rules/        # Project Rules (Always & Auto-Attached)
```

> Not: Eğer tek uygulamalı ilerleyeceksen `apps/web` yerine kökte `app/` (veya `src/app/`) kullanabilirsin. Auto-Attached globs buna göre güncellenecek.

---

## Hızlı Başlangıç

1. **Gereklilikler:** Node 20 LTS, pnpm, Docker (Compose).
2. **Kurulum:**

   ```bash
   pnpm install
   cp .env.example .env
   docker compose up -d       # Postgres + MinIO (lokal)
   pnpm prisma migrate dev
   pnpm dev
   ```
3. **Kalite Kontrolleri:**

   ```bash
   pnpm lint && pnpm typecheck && pnpm test
   ```

---

## Ortam Değişkenleri (.env)

**Temel:**

* `DATABASE_URL=` postgres bağlantısı
* `NEXTAUTH_SECRET=` rastgele güçlü bir değer
* `NEXTAUTH_URL=` [http://localhost:3000](http://localhost:3000)
* `GA_MEASUREMENT_ID=` G-XXXXXXXXX (MVP’de yalnızca global tag + `content_view`)
* `ADS_ENABLED=false` (MVP’de kapalı)

**Depolama (Prod için; lokal MinIO kullanırsın):**

* `S3_ENDPOINT=`  (örn. [https://s3.eu-central-1.amazonaws.com](https://s3.eu-central-1.amazonaws.com) veya [http://localhost:9000](http://localhost:9000))
* `S3_REGION=`
* `S3_BUCKET=`
* `S3_ACCESS_KEY_ID=`
* `S3_SECRET_ACCESS_KEY=`

**Opsiyonel:**

* `SENTRY_DSN=`
* (RC) `MEILI_HOST=`, `MEILI_MASTER_KEY=`

> `.env` commit **edilmez**; karşılığı `.env.example` güncel tutulur.

---

## Scriptler

* `pnpm dev` — geliştirme
* `pnpm build` / `pnpm start` — üretim derleme/çalıştırma
* `pnpm lint` / `pnpm typecheck` / `pnpm test` — kalite kapıları
* `pnpm prisma migrate dev --name <ad>` — lokal migration
* `pnpm prisma migrate deploy` — prod migration
* `pnpm prisma db seed` — örnek veri

---

## Kurallar & Standartlar (özet)

* **Modern UI/UX (çok önemli):** mobil-first, WCAG AA, tutarlı tasarım sistemi, okunabilir tipografi, yeterli boşluk, doğru kontrast/renk, klavye erişimi, dark/light, anlamlı mikro-etkileşimler ve performans.
* **Doğrulama:** **E-posta doğrulaması otomatik**, **meslek doğrulaması %100 manuel** (VerificationRequest: `SUBMITTED → UNDER_REVIEW → APPROVED/REJECTED`).
* **Yetkiler (RBAC):** **AUTHOR yalnız `Publication`** oluşturur/düzenler; **`Law/LawArticle` ve `Case` yazma yalnız `EDITOR/ADMIN`**. Yayına alma (publish) **EDITOR/ADMIN**.
* **API yanıt sözleşmesi:** `{ ok: true, data }` / `{ ok: false, error }`
* **Güvenlik:** server-side doğrulama (zod), XSS temizliği, rate-limit, CSRF (gereken yerlerde)
* **Slug/URL:** küçük harf + tire; TR sadeleştirme; çakışmada `-2`, `-3`
* **PR & CI:** küçük ve tek konu odaklı PR; lint/typecheck/test zorunlu; Conventional Commits

---

## Belgeler

* `docs/technical-decisions.md` — mimari kararlar (ADR)
* `docs/Roadmap.md` — iş sırası & durum
* `.cursor/rules/` — Project Rules (Always & Auto-Attached)
* `docs/auth.md` — üyelik, doğrulama, RBAC
* `docs/moderation.md` — durum makineleri, oran sınırlama
* `docs/api.md` — API ilkeleri & OpenAPI linki
* `docs/api/openapi.yaml` — OpenAPI şeması
* `docs/env.md` — ortam değişkenleri açıklamaları
* `.env.example` — örnek .env
* `docs/storage.md` — medya/pipeline politikaları
* `docs/analytics.md` — GA4 eventleri
* `docs/deployment.md` — dağıtım & yayına alma
* `docs/health-telemetry.md` — healthcheck & telemetri
* `docs/checklists/release.md` — yayın öncesi kontrol listesi
* `docs/checklists/tests.md` — test kapsam özeti
* `docs/cursor-notes/gelistirme-gunlugu.md` — kısa PR/Sprint notları
