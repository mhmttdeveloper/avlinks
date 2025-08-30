# Moderation — AvLinks (MVP)

> Amaç: **Yayın** ve **Yorum** için durum makinelerini (state machine), yetkileri ve denetim ilkelerini tanımlar. Bu bir **politika** belgesidir; akışa yeni adım/yetki eklenince güncellenir. RBAC ayrıntıları için `docs/auth.md`.

---

## 1) Kapsam & Hedefler

* Topluluk içeriğinde kalite ve hukuki doğruluk.
* Şeffaf, **geri alınabilir** moderasyon kararları (audit/log).
* Basit MVP akışları; RC’de genişletilebilir.

**Temel ilkeler**

* Yayın akışı **editör denetimli**: yazar taslak gönderir, editör yayınlar.
* Yorumlar **önce bekler**, sonra görünür yapılır; uygunsuzsa **gizlenir** (silmek son çare).
* Tüm kritik eylemler **Log**’a yazılır.

---

## 2) Roller & Yetkiler (özet)

* **AUTHOR:** Sadece **Publication** (yazı) taslağı oluşturur/düzenler; incelemeye gönderir.
* **EDITOR/ADMIN:** Publication’ı yayınlar/gizler; **Law/LawArticle/Case** ekler‑düzenler; yorum moderasyonu yapar.
* **VISITOR/MEMBER:** İçerik görüntüler; politika gereği yorum/puanlama kısıtlı olabilir.

> Detaylı matris: `docs/auth.md`.

---

## 3) Durum Makineleri

### 3.1 Publication (Yayın)

Durumlar: **`DRAFT → IN_REVIEW → PUBLISHED`**

| Geçiş                                            | Kim     | Önkoşul                                                       | Yan Etki                        |
| ------------------------------------------------ | ------- | ------------------------------------------------------------- | ------------------------------- |
| `create → DRAFT`                                 | AUTHOR+ | Zorunlu alanlar dolu                                          | Log: `publication.create`       |
| `DRAFT → IN_REVIEW`                              | AUTHOR+ | Min. kalite kontrol (başlık, özet, slug; temel SEO uyarıları) | Log: `publication.submit`       |
| `IN_REVIEW → PUBLISHED`                          | EDITOR+ | Uygunluk kontrolü tamam                                       | Log: `publication.publish` (ts) |
| `PUBLISHED → IN_REVIEW` *(unpublish/major edit)* | EDITOR+ | **Gerekçe zorunlu**                                           | Log: `publication.unpublish`    |

Notlar:

* “Unpublish” MVP’de yayını **IN\_REVIEW**’e çeker (revizyon); RC’de ayrı `UNPUBLISHED` durumu eklenebilir.
* Yazar **başkasının** yayınına dokunamaz; kendi taslağında `DRAFT → IN_REVIEW` gönderebilir.

### 3.2 Comment (Yorum)

Durumlar: **`PENDING → VISIBLE → HIDDEN`**

| Geçiş               | Kim                    | Önkoşul                             | Yan Etki                                  |
| ------------------- | ---------------------- | ----------------------------------- | ----------------------------------------- |
| `create → PENDING`  | VISITOR/MEMBER/AUTHOR+ | Captcha/politika kontrolleri        | Basit dil filtresi; Log: `comment.create` |
| `PENDING → VISIBLE` | EDITOR+                | Uygunsuzluk yok                     | Log: `comment.approve`                    |
| `VISIBLE → HIDDEN`  | EDITOR+                | **Gerekçe zorunlu** (ihlâl/şikâyet) | Log: `comment.hide`                       |

Notlar:

* **Gizleme** (reversible) tercih edilir. **Kalıcı silme** yalnız **ADMIN** ve istisnai durumlarda.

### 3.3 Law / Case (Mevzuat / İçtihat)

* **Create/Update/Delete** yalnız **EDITOR/ADMIN**.
* Ayrı bir review adımı yok; tüm değişiklikler **Log**’lanır.

---

## 4) Moderasyon Eylemleri (Standartlaştırma)

* **Onayla / Reddet (review)**: Publication/Comment için; **kısa gerekçe** zorunlu.
* **Gizle / Geri al**: Yorumda `VISIBLE → HIDDEN`, Yayında `PUBLISHED → IN_REVIEW`.
* **Kilit (RC opsiyon)**: İçeriği yoruma kapatma; yeni yorum kabul edilmez.

**Gerekçe şablonu (öneri)**

```
[Kategori] spam|hakaret|kişisel veri|reklam|gizlilik|diğer
[Açıklama] ...
[Politika Maddesi] ... (varsa)
```

---

## 5) Koruma & Sınırlar

* **Rate‑limit**

  * Yorum: kullanıcı başına **dakikada ≤3** (IP+userId birleşik anahtar).
  * Doğrulama e‑postası: **saatte ≤3** (bkz. `docs/auth.md`).
* **Otomatik filtreler** (MVP basit)

  * Küfür listesi; URL sayısı limiti (örn. ≤2). Aşımda `PENDING` kalır veya reddedilir.
* **Captcha**: VISITOR/MEMBER yorumlarında zorunlu.

---

## 6) Takedown İlkeleri

* Tüm müdahalelerde **gerekçe** yazılır ve **Log**’lanır.
* Öncelik **reversible** kararlar (gizleme). **Kalıcı silme** sadece **ADMIN** onayıyla.
* İtiraz/yeniden inceleme (RC’de ayrı süreç belgesi eklenir).

---

## 7) Log & Denetim (Audit)

* Her kritik eylem **Log** tablosuna: `userId`, `action`, `target`, `prevState → nextState`, `reason?`, `ip`, `ua`, `ts`.
* Denetim için raporlanabilir; PII **minimize** edilir.

---

## 8) API Haritalaması (MVP — örnek)

> Yanıt sözleşmesi: `{ ok: true|false, data|error }`

**Publication**

* `PUT /admin/publications/:id/status`
  **Body** `{ "to": "IN_REVIEW" | "PUBLISHED", "reason?": "..." }` *(EDITOR+)*

**Comment**

* `PUT /admin/comments/:id`
  **Body** `{ "status": "VISIBLE" | "HIDDEN", "reason": "..." }` *(EDITOR+)*

**Queues**

* `GET /admin/review-queue?type=publication|comment&status=...` *(EDITOR+)*

---

## 9) UI — Editör Paneli (MVP)

* **Bekleyen Yayınlar**: liste, hızlı önizleme, `approve/reject` + gerekçe.
* **Bekleyen Yorumlar**: liste, içerik parçası, `approve/hide` + gerekçe.
* Filtreler: tür, durum, tarih, kullanıcı. Sıralama: en yeni başvuru en üstte.

---

## 10) Test & DoD (Kabul Kriterleri)

* [ ] AUTHOR yalnız Publication taslağı açabiliyor; Law/Case yazma denemesi **403**.
* [ ] `DRAFT → IN_REVIEW → PUBLISHED` ve `PENDING → VISIBLE → HIDDEN` geçişleri **yetki kontrollü**.
* [ ] Moderasyon eylemlerinde **gerekçe** zorunlu; Log kayıtları eksiksiz.
* [ ] Rate‑limit ve dil filtresi temel senaryolarda çalışıyor.

---

## 11) İlgili Belgeler

* `docs/auth.md` — RBAC & Doğrulama
* `docs/api.md` / `docs/api/openapi.yaml` — Sözleşme & uçlar
* `README.md` — Özet ilkeler
