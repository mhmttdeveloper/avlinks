# Technical Decisions — Gözden Geçirme Notları (AvLinks)



## 1) Doğru ve uyumlu olanlar (değişiklik **gerekmiyor**)

* **ADR-001, 002, 003:** Mimari, monorepo, Prisma + Postgres → Uyumlu.
* **ADR-004:** NextAuth + RBAC çerçevesi → Uyumlu (alt maddede kaynak-bazlı yetkileri eklemeyi öneriyorum; bkz. ADR‑017 önerisi).
* **ADR-005:** **Tamamen manuel doğrulama** (VerificationRequest) → Doğru.
* **ADR-006:** API sözleşmesi `{ ok, data|error }` → Doğru.
* **ADR-007:** Yayın/yorum durum makineleri → Doğru.
* **ADR-008, 009, 010, 011, 012, 013, 015, 016:** Medya, Arama, SEO/Slug, Health, Analytics, Dağıtım, OG, Güvenlik → Uyumlu.

---

## 2) Küçük düzeltmeler (**opsiyonel ama önerilir**)

1. **ADR-006 (Links):** `api/openapi.yaml` yerine **`docs/api/openapi.yaml`** yazın (README ve Docs Pack ile aynı olsun).
2. **ADR-014 (Değişken adı):** `ADS\_ENABLED` yerine kod biçimiyle **`ADS_ENABLED`** kullanın (backtick içinde yazarsanız kaçışa gerek kalmaz).
3. **ADR-007 (Durum adları):** `IN\_REVIEW` yerine **`IN_REVIEW`** veya **\`IN\_REVIEW\`** kullanın (Markdown kaçışına gerek yok).

---

## 3) Eklenmesi tavsiye edilen yeni karar

### ADR-017 · RBAC — Kaynak Bazlı Yetkiler

**Status:** Accepted
**Context:** İçerik doğruluğu ve kalite kontrolü için; yazarlar yalnızca yayın (makale) üretsin, mevzuat/ictihat ise editör denetiminde olsun.
**Decision:**

* **Publication (Yayın):**

  * **Create/Update (taslak):** **AUTHOR+** (yazar kendi taslağını düzenler)
  * **Publish/Unpublish:** **EDITOR/ADMIN**
* **Law / LawArticle / Case (Mevzuat / İçtihat):**

  * **Create/Update/Delete:** **EDITOR/ADMIN**
* **403 politikası:** Rol eşiği altındaki yazma denemeleri **403** döndürür.
* **UI görünürlüğü:** AUTHOR rolünde Law/Case oluşturma menüleri gizlenir.
  **Consequences:** Net sorumluluk sınırları; moderasyon yükü editörlerde toplanır; referans verme akışında yazar mevcut Law/Case öğesini **seçer**, yeni kayıt **açamaz**.
  **Links:** `docs/auth.md` (RBAC), `docs/moderation.md`, Project Rules (Always) — RBAC & Moderasyon; Auto‑Attached — routing/slug & moderation kuralları.

---

## 4) (İsteğe bağlı) iki küçük ADR daha

### ADR-018 · İçerik Sahipliği ve Revizyon İlkesi (Öneri)

**Decision:** Yazar yalnız **kendi taslağını** düzenler; **PUBLISHED** içerikte **EDITOR/ADMIN** düzenleme yapabilir. Büyük değişikliklerde revizyon kaydı/Log girişleri zorunlu.
**Links:** `docs/moderation.md`, Project Rules — Loglama.

### ADR-019 · OpenAPI Stratejisi (Code‑first) (Öneri)

**Decision:** **Code‑first** yaklaşım; değişikliklerde Cursor `docs/api/openapi.yaml` dosyasını koddan **senkron** günceller ve PR’a **diff** ekler.
**Links:** `docs/api.md`, `docs/api/openapi.yaml`.

---


