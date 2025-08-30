# Auth & Doğrulama — AvLinks (MVP) · **Güncel**

> Bu doküman, **üyelik politikası**, **doğrulama akışları** ve **RBAC yetki matrisi**ni tanımlar.
> Not: **E‑posta doğrulaması otomatik**, **meslek doğrulaması %100 manuel**dir. API yanıt sözleşmesi tüm uçlarda: **`{ ok: true|false, data|error }`**.

---

## 1) Amaç & Kapsam

* Platform yalnızca **hukukçular** içindir.
* Amaç: Güvenilir kimlik doğrulama, kötüye kullanımı önleme, net yetki sınırları.

---

## 2) Roller ve Yetkiler (RBAC)

| Rol     | Açıklama                        |        Publication (Yayın) | Law/LawArticle |         Case | Moderasyon | Kullanıcı Yönetimi |
| ------- | ------------------------------- | -------------------------: | -------------: | -----------: | ---------: | -----------------: |
| VISITOR | Giriş yapmamış                  |                  Görüntüle |      Görüntüle |    Görüntüle |          – |                  – |
| MEMBER  | Giriş yapmış, **doğrulanmamış** |                          – |              – |            – |          – |                  – |
| AUTHOR  | **Doğrulanmış** hukukçu         | **Taslak oluştur/düzenle** |              – |            – |          – |                  – |
| EDITOR  | Editör                          |            Yayına alabilir |   **Yaz/Koru** | **Yaz/Koru** |   **Evet** |                  – |
| ADMIN   | Yönetici                        |                       Evet |           Evet |         Evet |       Evet |           **Evet** |

**Kural:** İçerik oluşturma **Publication için AUTHOR+**, **Law/Case için yalnız EDITOR/ADMIN**. Publication **publish/unpublish** yetkisi **EDITOR+**.

---

## 3) Üyelik Politikası

* **Kimler kayıt olabilir?** Avukat, akademisyen, hakim/savcı, hukuk öğrencisi vb. **hukuk meslekleri**.
* **Doğrulanmamış (MEMBER)**: İçerik oluşturamaz; yorum/puanlama kısıtlı ve captcha zorunlu olabilir.
* **Doğrulanmış (AUTHOR+)**: Publication taslağı oluşturabilir, incelemeye gönderebilir.

---

## 4) Doğrulama Akışları

### 4.1 E‑posta Doğrulaması (**otomatik**)

1. Kayıt → doğrulama linki e‑posta ile gönderilir.
2. Kullanıcı linke tıklar → hesap **etkinleşir** (**MEMBER**).
3. Meslek doğrulaması ayrıca ve **manuel** yapılır (aşağıda).

**Rate limit:** Doğrulama e‑postası **saatte ≤3** kez yeniden gönderilebilir.

---

### 4.2 Meslek Doğrulaması (**%100 manuel**)

Durumlar: **`SUBMITTED → UNDER_REVIEW → APPROVED | REJECTED`**

**Akış**

1. Kullanıcı profilinde **VerificationRequest** oluşturur; meslek/kurum bilgisi + **kanıt** (pdf/link/not) ekler.
2. Editör/Admin panelde başvuruyu **inceleyip** APPROVE/REJECT eder; **gerekçe/not** bırakır.
3. **APPROVED** ise kullanıcı **AUTHOR** olur (veya rol yükseltilir). **REJECTED** ise gerekçe görüntülenir.

**Güvenlik & Log**

* Tüm kararlar **Log** tablosuna yazılır (kim, ne zaman, karar, gerekçe).
* **Rate limit:** Başvuru oluşturma/güncelleme **günlük ≤3** (IP + kullanıcı).

---

## 5) Erişim Kuralları (Özet)

* **Ziyaretçi:** İçerik görüntüler; yorum/puan için e‑posta + captcha gerekir.
* **MEMBER:** Profilini düzenler; **içerik oluşturamaz**.
* **AUTHOR:** **Publication** taslağı oluşturur/düzenler; incelemeye gönderir.
* **EDITOR/ADMIN:** Publication’ı yayınlar/gizler; **Law/LawArticle/Case** ekler‑düzenler; moderasyon yapar.

---

## 6) Güvenlik & Sınırlandırmalar

* **Giriş throttling:** Aynı e‑posta/IP için **dakikada ≤5** deneme.
* **Kayıt throttling:** IP bazlı **saatte ≤3** yeni kayıt.
* **Yorum throttling:** Kullanıcı başına **dakikada ≤3** (politika dokümanında da yer alır).
* **Captcha:** Ziyaretçi/MEMBER yorumlarında zorunlu.
* **PII minimizasyonu:** Gerekli alanlar dışında kişisel veri tutulmaz.
* **Loglama:** Kayıt, doğrulama, rol değişimi, yayınlama/gizleme gibi kritik eylemler **Log**’a yazılır (userId, action, target, metadata, ip, ua, ts).

---

## 7) Veri Modeli (Prisma — ilgili alanlar)

* **User**

  * `emailVerifiedAt: Date | null`
  * `verifiedStatus: UNVERIFIED | PENDING_REVIEW | VERIFIED`
  * `role: MEMBER | AUTHOR | EDITOR | ADMIN` *(VISITOR oturum dışıdır)*
  * `profession`, `bio`, `socialLinks(json)`, `contactInfo(json)`
* **VerificationRequest**

  * `id`, `userId`, `status: SUBMITTED | UNDER_REVIEW | APPROVED | REJECTED`
  * `evidence(json)`, `reviewerId?`, `notes?`, `createdAt`
* **Log**

  * `userId?`, `action`, `target`, `metadata(json)`, `ip`, `userAgent`, `createdAt`

**İlke:** Şema **`prisma/schema.prisma`** dosyasında tek otoritedir; migration + **rollback planı** PR açıklamasında bulunur.

---

## 8) API Uçları (özet + sözleşme)

> Tüm yanıtlar `{ ok: true|false, data|error }` döner. Hata durumunda uygun HTTP kodu ayarlanır.

### 8.1 Auth

* `POST /auth/register`
  **Body**

  ```json
  { "email": "kullanici@ornek.com", "password": "•••", "profession": "avukat" }
  ```

  **200**

  ```json
  { "ok": true, "data": { "userId": "..." } }
  ```

* `POST /auth/login`
  **Body**

  ```json
  { "email": "kullanici@ornek.com", "password": "•••" }
  ```

  **200**

  ```json
  { "ok": true, "data": { "session": { "expires": "..." } } }
  ```

* `GET /auth/logout` → `{ ok: true }`

* `POST /auth/verify-email`
  **Body** `{ "token": "..." }` → `{ ok: true }`

### 8.2 Meslek Doğrulama (Manuel)

* `POST /verification/requests` — **kullanıcı başvuru oluşturur**
  **Body (ör.)**

  ```json
  {
    "profession": "avukat",
    "evidence": {
      "type": "link|pdf|note",
      "value": "https://..."
    }
  }
  ```

  **200** `{ "ok": true, "data": { "requestId": "...", "status": "SUBMITTED" } }`

* `GET /admin/verification-requests?status=SUBMITTED|UNDER_REVIEW|APPROVED|REJECTED` — **listele** (EDITOR/ADMIN)

* `PUT /admin/verification-requests/:id` — **APPROVE/REJECT** (EDITOR/ADMIN)
  **Body (ör.)**

  ```json
  { "decision": "APPROVED", "notes": "belgeler uygun" }
  ```

  **200** `{ "ok": true, "data": { "status": "APPROVED" } }`

* `GET /verification/requests/mine` — kullanıcının kendi başvuru(lar)ı

### 8.3 Users

* `GET /users/:id` → profil bilgileri (gizlilik filtresi)
* `PUT /users/:id` → kendi profili; admin diğerlerini düzenleyebilir
* `GET /users` → sayfalı liste (rol/meslek filtreleri)

---

## 9) Test & DoD (Kabul Kriterleri)

**Birim/E2E Testleri**

* [ ] Kayıt → e‑posta doğrulama → giriş akışı sorunsuz.
* [ ] VerificationRequest: submit → review → approve/reject; **User.verifiedStatus**/rol güncellenir; kararlar **Log**’a yazılır.
* [ ] RBAC: AUTHOR Law/Case yazmaya kalkınca **403**; EDITOR yazabilir.
* [ ] API sözleşmesi: tüm uçlar `{ ok, data|error }` döner.
* [ ] Rate-limits: register/login/verify/mail-resend ve başvuru throttling’leri çalışır.

**DoD**

* [ ] Prisma şema + migration + **rollback** planı PR’da.
* [ ] Açık hata mesajları; PII sızmıyor.
* [ ] Log tablolarında kritik eylemler kayıtlı.

---

## 10) İlgili Belgeler

* `docs/moderation.md` — Yorum/Yayın durum makineleri
* `docs/api.md` & `docs/api/openapi.yaml` — API ilkeleri ve şema
* `docs/technical-decisions.md` — ADR‑004/005/017 (Auth & Doğrulama & RBAC)
* `.cursor/rules/` — Always/Auto‑Attached (Auth, RBAC, Güvenlik)
