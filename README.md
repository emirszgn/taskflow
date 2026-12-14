# TASKFLOW

Görev ve proje yönetim sistemi REST API'si (Node.js + Express).

## Kurulum

1. `npm install`
2. `.env.example` dosyasını kopyalayıp `.env` adıyla kaydet
3. `node server.js`

## Endpoint'ler

| #  | Yöntem | Adres                       | Açıklama                      | 
|----|--------|-----------------------------|-------------------------------|
| 1  | POST   | /api/tasks                  | Görev ekle                    | 
| 2  | GET    | /api/tasks                  | Tüm görevleri listele         | 
| 3  | GET    | /api/tasks/:id              | Görev detayı                  | 
| 4  | PUT    | /api/tasks/:id              | Görev güncelle                | 
| 5  | DELETE | /api/tasks/:id              | Görev sil                     | 
| 6  | PATCH  | /api/tasks/:id/assign       | Göreve kişi ata               | 
| 7  | GET    | /api/tasks/search           | Başlık içerisinde arama       | 
| 8  | GET    | /api/tasks/assignee/:name   | Kişiye atanmış görevler       | 
| 9  | GET    | /api/reports/completed      | Tamamlanan görev sayısı       | 
| 10 | GET    | /api/reports/pending        | Bekleyen görev sayısı         | 
| 11 | GET    | /api/reports/summary        | Genel sistem özeti            | 
| 12 | GET    | /                           | Sunucu çalışıyor mu kontrolü  | 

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
