# Perancangan PHydro (GreenNova)

**Smart Hydroponic System: otomatisasi pengaturan pH air dan pemanfaatan energi surya untuk pertumbuhan pakcoy.**
Disusun untuk PKM-KC, Fakultas Teknik Universitas Negeri Surabaya, 2025.

## Latar belakang
Hidroponik menghemat lahan dan air, tetapi masih terkendala pH air yang tidak stabil dan ketergantungan pada listrik konvensional. PHydro memakai sensor dan mikrokontroler untuk memantau serta menyesuaikan pH secara otomatis, dengan panel surya sebagai sumber daya. Pakcoy dipilih karena cepat tumbuh dan cocok untuk hidroponik.

## Rumusan masalah
1. Bagaimana merancang sistem hidroponik cerdas yang dapat mengatur pH air secara otomatis untuk menjaga kestabilan nutrisi pakcoy?
2. Bagaimana mengatasi ketidakstabilan pH air yang memengaruhi pertumbuhan pakcoy?
3. Bagaimana pemanfaatan energi surya mendukung keberlanjutan sistem IoT PHydro?

## Tujuan
- Membangun sistem otomatis berbasis IoT untuk memantau dan mengatur pH air pada budidaya pakcoy.
- Memanfaatkan energi surya sebagai sumber daya sistem.
- Meningkatkan efisiensi dan hasil pertumbuhan pakcoy lewat pengendalian pH yang optimal.

## Manfaat
- Menghemat waktu dan tenaga petani dalam memantau kualitas air.
- Mengurangi ketergantungan pada listrik konvensional.
- Meningkatkan produktivitas dan kualitas pakcoy secara berkelanjutan.

## Skema sistem
![Skema sistem PHydro](skema-sistem.png)

Panel surya mengisi baterai. ESP32 membaca sensor pH, mengendalikan pompa lewat relay, dan mengirim data lewat modul GSM GA6-B.

## Komponen dan rencana anggaran
| No | Komponen | Jumlah | Harga satuan | Subtotal |
|---|---|---|---|---|
| 1 | ESP32 | 1 | Rp100.000 | Rp100.000 |
| 2 | Sensor pH (SEN 0131) | 1 | Rp500.000 | Rp500.000 |
| 3 | Pompa air | 4 | Rp700.000 | Rp2.800.000 |
| 4 | Relay | 1 | Rp70.000 | Rp70.000 |
| 5 | Panel surya | 1 | Rp2.000.000 | Rp2.000.000 |
| 6 | Inverter | 1 | Rp250.000 | Rp250.000 |
| 7 | Baterai | 1 | Rp850.000 | Rp850.000 |
| 8 | Kabel | 1 set | Rp200.000 | Rp200.000 |
| 9 | Kotak panel | 2 | Rp200.000 | Rp400.000 |
| 10 | Pipa, benih, larutan pH up dan pH down | 1 set | Rp400.000 | Rp400.000 |
| 11 | Modul GSM GA6-B | 1 | Rp150.000 | Rp150.000 |
| 12 | MCB | 1 | Rp80.000 | Rp80.000 |
| | **Total** | | | **Rp7.800.000** |

## Status
Situs di repo ini baru prototipe tampilan dengan data contoh. Belum ada kode perangkat (firmware) dan belum tersambung ke sensor.
