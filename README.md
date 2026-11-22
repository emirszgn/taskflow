# TASKFLOW

Görev ve proje yönetim sistemi REST API'si (Node.js + Express).

## Kurulum

1. `npm install`
2. `.env.example` dosyasını kopyalayıp `.env` adıyla kaydet
3. `node server.js`

## Endpoint'ler

| #  | Yöntem | Adres                       | Açıklama                      | Durum     |
|----|--------|-----------------------------|-------------------------------|-----------|
| 1  | POST   | /api/tasks                  | Görev ekle                    | Yapıldı   |
| 2  | GET    | /api/tasks                  | Tüm görevleri listele         | Yapıldı   |
| 3  | GET    | /api/tasks/:id              | Görev detayı                  | Yapıldı   |
| 4  | PUT    | /api/tasks/:id              | Görev güncelle                | Yapıldı   |
| 5  | DELETE | /api/tasks/:id              | Görev sil                     | Yapıldı   |
| 6  | PATCH  | /api/tasks/:id/assign       | Göreve kişi ata               | Yapıldı   |
| 7  | GET    | /api/tasks/search           | Başlık içerisinde arama       | Yapıldı   |
| 8  | GET    | /api/tasks/assignee/:name   | Kişiye atanmış görevler       | Yapıldı   |
| 9  | GET    | /api/reports/completed      | Tamamlanan görev sayısı       | Yapıldı   |
| 10 | GET    | /api/reports/pending        | Bekleyen görev sayısı         | Yapıldı   |
| 11 | GET    | /api/reports/summary        | Genel sistem özeti            | Planlandı |
| 12 | GET    | /                           | Sunucu çalışıyor mu kontrolü  | Yapıldı   |

### GET /api/tasks için sorgu parametreleri

| Parametre   | Örnek              | Açıklama               |
|-------------|--------------------|------------------------|
| status      | ?status=completed  | Duruma göre filtrele   |
| priority    | ?priority=high     | Önceliğe göre filtrele |
| sort        | ?sort=createdAt    | Sırala                 |
| page, limit | ?page=1&limit=10   | Sayfalama              |

### GET /api/tasks/search için sorgu parametresi

| Parametre | Örnek            | Açıklama                |
|-----------|------------------|-------------------------|
| keyword   | ?keyword=backend | Aranacak kelime         |