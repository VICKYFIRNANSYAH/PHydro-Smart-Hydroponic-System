# PHydro - Smart Hydroponic System

Prototipe antarmuka dashboard web untuk memantau sistem hidroponik: suhu air, pH air, dan aktivitas pompa.

> **Status:** prototipe tampilan (HTML statis). Belum terhubung ke sensor atau backend, sehingga data yang tampil adalah contoh.

## Perancangan alat
Latar belakang, skema sistem, komponen, dan anggaran ada di [docs/perancangan.md](docs/perancangan.md).

![Skema sistem](docs/skema-sistem.png)

## Menjalankan
Tidak perlu proses build. Buka `index.html` di peramban, atau jalankan server statis:

```bash
python -m http.server 8000     # lalu buka http://localhost:8000
```

## Teknologi
HTML, CSS, JavaScript, Bootstrap 5, dan ApexCharts.

## Struktur
| Berkas / folder | Isi |
|---|---|
| `index.html` | Halaman dashboard |
| `assets/` | Gaya, skrip, font, dan pustaka pihak ketiga |

## Kredit
Tata letak dashboard berbasis templat admin karya [codervent](https://themeforest.net/user/codervent).
Templat dan pustaka pihak ketiga tetap milik pembuatnya masing-masing dan tunduk pada lisensinya sendiri.
