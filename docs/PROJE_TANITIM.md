# TASKFLOW: Proje Tanıtım Dokümanı

**Görev ve Proje Yönetim Sistemi REST API'si** · Node.js + Express.js

## 1. Projenin Amacı

TASKFLOW, bir yazılım ekibinin görevlerini, bu görevlerin sorumlularını ve ilerleme durumlarını takip edebilmesi için geliştirilmiş bir REST API'dir. Proje, Node.js ile backend programlama eğitiminde edinilen bilgilerin (Express.js, routing, middleware, CRUD, JSON ile veri yönetimi) uygulamalı olarak gösterilmesini amaçlar.

## 2. Senaryo

Bir yazılım şirketi, ekip içindeki görevleri tek bir yerden yönetmek istemektedir. Yönetici bir görev oluşturur, görevi bir çalışana atar, önceliğini belirler ve durumunu (bekliyor, devam ediyor, tamamlandı) takip eder. Gerektiğinde görevleri kişiye veya kelimeye göre arar, genel durum özetini raporlardan görür.

## 3. Temel Sistem Özellikleri

- **Görev yönetimi (CRUD):** Görev ekleme, listeleme, detay görüntüleme, güncelleme ve silme
- **Görev atama:** Göreve çalışan atama ve atamayı kaldırma (`assignee`)
- **Durum ve öncelik takibi:** `pending`, `in-progress`, `completed` / `low`, `medium`, `high`
- **Filtreleme, sıralama, sayfalama:** `?status=`, `?priority=`, `?sort=createdAt`, `?page=&limit=`
- **Arama ve kişiye göre listeleme:** Başlıkta kelime arama, çalışana atanmış görevler
- **Raporlama:** Tamamlanan sayısı, bekleyen sayısı, genel sistem özeti
- **Logger middleware:** Her isteğin zaman damgası, method ve adresi konsola yazılır
- **Validation middleware:** Hatalı veride açıklayıcı mesajla `400 Bad Request` döner
- **Hata yönetimi:** Tanımsız adreslerde `404`, beklenmeyen hatalarda `500` (JSON formatında)

## 4. Veri Modeli

Veriler `data/tasks.json` dosyasında JSON formatında saklanır (Node.js `fs` modülü ile okunur ve yazılır).

```json
{
    "id": 1,
    "title": "Proje iskeletini ve klasör yapısını kur",
    "description": "Depo oluşturuldu, temel dizin yapısı ve ortam değişkenleri ayarlandı.",
    "status": "pending",
    "priority": "high",
    "assignee": "mehmet",
    "createdAt": "2026-11-22T19:17:24.426Z"
  },
```

`id`, `status` (başlangıçta `pending`) ve `createdAt` alanları sunucu tarafından üretilir. Atanmamış görevlerde `assignee` değeri `null` olur.

## 5. API Mimarisi

İstek şu katmanlardan geçer:

```
İstek → logger → route → validation → controller → utils (dosya okuma/yazma) → cevap
```

| Klasör | Görevi |
|---|---|
| `routes/` | Adres ve yöntemleri controller'a bağlar |
| `controllers/` | İş mantığı (görev ekleme, silme, raporlama vb.) |
| `middleware/` | Logger, validation, errorHandler |
| `utils/` | Dosya işlemleri (`file.js`) ve sabitler (`constants.js`) |

## 6. Endpoint Özeti

| Yöntem | Adres | Açıklama |
|---|---|---|
| POST | /api/tasks | Görev ekle |
| GET | /api/tasks | Görevleri listele |
| GET | /api/tasks/:id | Görev detayı |
| PUT | /api/tasks/:id | Görev güncelle |
| DELETE | /api/tasks/:id | Görev sil |
| PATCH | /api/tasks/:id/assign | Göreve kişi ata |
| GET | /api/tasks/search | Başlıkta arama |
| GET | /api/tasks/assignee/:name | Kişiye atanmış görevler |
| GET | /api/reports/completed | Tamamlanan görev sayısı |
| GET | /api/reports/pending | Bekleyen görev sayısı |
| GET | /api/reports/summary | Genel sistem özeti |
| GET | / | Sunucu kontrolü |

## 7. Kullanılan Teknolojiler

Node.js, Express.js, dotenv, Postman (test), Git ve GitHub (sürüm kontrolü).

## 8. Sonuç

Proje, dökümandaki zorunlu gereksinimlerin (CRUD, routing, logger, Postman testi) tamamını karşılar. İsteğe bağlı bölümlerden filtreleme, arama, sayfalama, validation ve raporlama da eklenmiştir.