# TASKFLOW

Görev ve proje yönetim sistemi REST API'si (Node.js + Express).

## Dokümanlar

- [Proje Tanıtım Dokümanı](docs/PROJE_TANITIM.md)
- [Postman Test Ekran Görüntüleri](docs/screenshots/) (aşağıda da gösterilmiştir)

## Kurulum

1. Repoyu indir: `git clone <repo-adresi>`
2. Proje klasörüne gir: `cd taskflow`
3. Bağımlılıkları kur: `npm install`
4. `.env.example` dosyasını kopyalayıp `.env` adıyla kaydet
5. Sunucuyu başlat: `node server.js`
6. Tarayıcıda ya da Postman'de `http://localhost:3000/` adresini aç, "TASKFLOW API çalışıyor." yazısını görmelisin

## Veri Saklama

Veriler `data/tasks.json` dosyasında JSON formatında saklanır (Node.js `fs` modülü ile okunur/yazılır).

## Klasör Yapısı

```
taskflow/
├── data/tasks.json
├── docs/
│   ├── PROJE_TANITIM.md
│   └── screenshots/
├── src/
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   ├── utils/
│   └── app.js
├── .env.example
├── README.md
├── package.json
└── server.js
```

## Endpoint'ler

<<<<<<< HEAD
| #  | Yöntem | Adres                       | Açıklama                      |
| 1  | POST   | /api/tasks                  | Görev ekle                    |
| 2  | GET    | /api/tasks                  | Tüm görevleri listele         |
| 3  | GET    | /api/tasks/:id              | Görev detayı                  |
| 4  | PUT    | /api/tasks/:id              | Görev güncelle                |
| 5  | DELETE | /api/tasks/:id              | Görev sil                     |
| 6  | PATCH  | /api/tasks/:id/assign       | Göreve kişi ata               |
| 7  | GET    | /api/tasks/search           | Başlıkta arama                |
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
| sort        | ?sort=createdAt    | Sırala (yeniden eskiye)|
| page, limit | ?page=1&limit=10   | Sayfalama              |

### GET /api/tasks/search için sorgu parametresi

| Parametre | Örnek            | Açıklama                |
|-----------|------------------|-------------------------|
<<<<<<< HEAD
| keyword   | ?keyword=backend | Başlıkta aranacak kelime|

## Doğrulama

- `title`: zorunlu (POST), boş olmayan yazı
- `description`: yazı
- `status`: pending, in-progress, completed
- `priority`: low, medium, high
- `assignee`: boş olmayan yazı ya da `null`
- `id`: pozitif tam sayı

Hatalı veride `400` ve açıklayıcı mesaj, olmayan kayıt için `404`, beklenmeyen hatalarda `500` döner.

## Logger

Her istek konsola `[zaman damgası] METHOD /adres` biçiminde yazılır.

## Test Ekran Görüntüleri

Tüm testler Postman ile yapılmıştır. Görüntüler `docs/screenshots/` klasöründedir.

### Zorunlu CRUD testleri

**Görev ekleme (POST)**
![Görev ekleme](docs/screenshots/create.png)

**Görev listeleme (GET)**
![Görev listeleme](docs/screenshots/list.png)

**Görev detayı (GET /:id)**
![Görev detayı](docs/screenshots/detail.png)

**Görev güncelleme (PUT)**
![Görev güncelleme](docs/screenshots/update.png)

**Görev silme (DELETE)**
![Görev silme](docs/screenshots/delete.png)
=======
| keyword   | ?keyword=backend | Aranacak kelime         |
>>>>>>> 9f3709b535a8eccfd9998ca740d1fb4724be065b
