# Analisis Ruang Terbuka Hijau (RTH) dan Perubahan Lahan Terbangun di Kota Bandung (2019–2025)

Proyek penginderaan jauh (*remote sensing*) untuk memantau dinamika perubahan tutupan lahan vegetasi dan kawasan terbangun di wilayah Kecamatan Buahbatu – Gedebage, Kota Bandung menggunakan citra satelit optik multispektral **Sentinel-2**.

## 📊 Ringkasan Hasil Analisis (2019 vs 2025)

| Kategori Tutupan Lahan | Luas 2019 (Hektar) | Luas 2025 (Hektar) | Perubahan (Hektar) |
| :--- | :---: | :---: | :---: |
| **Ruang Terbuka Hijau (NDVI > 0.3)** | 1,407.07 Ha | 1,641.06 Ha | +233.99 Ha |
| **Lahan Terbangun (NDBI > 0.0)** | 2,285.25 Ha | 2,091.75 Ha | -193.50 Ha |

### 💡 Catatan Interpretasi & Keterbatasan Indeks
1. **Bias Tanah Terbuka (*Bare Soil*) pada NDBI:** Pada citra tahun 2019, area pengembangan kawasan di bagian timur (Gedebage/Summarecon) didominasi oleh lahan terbuka/tanah urugan kering yang belum ditanami. Secara spektral, tanah kering memiliki reflektansi SWIR yang mirip dengan beton sehingga terhitung sebagai lahan terbangun pada NDBI 2019.
2. **Penghijauan Kawasan & Variasi Musiman:** Pada tahun 2025, area pengembangan baru sudah dilengkapi ruang terbuka hijau (taman kawasan dan koridor hijau), serta tingkat kehijauan lahan pertanian di bagian selatan lebih tinggi dibandingkan kemarau kering tahun 2019.

## 🗺️ Peta Perbandingan Spasial
![Peta Perbandingan NDVI dan NDBI Bandung](results/Peta_Perbandingan_Bandung_2019_2025.png)

## 🛠️ Metodologi & Tech Stack
1. **Akuisisi Data (Google Earth Engine):**
   - Dataset: `COPERNICUS/S2_SR_HARMONIZED` (Periode Juli–September 2019 & 2025).
   - *Cloud masking* menggunakan band `QA60` dan *median compositing*.
   - Band yang diekspor: `B4` (Red), `B8` (NIR), `B11` (SWIR-1) pada resolusi spasial 10 meter (`EPSG:32748`).
2. **Pemrosesan Spasial (Python):**
   - Pustaka: `Rasterio`, `NumPy`, `Matplotlib`.
   - Indeks Spektral:
     - $\text{NDVI} = \frac{\text{NIR} - \text{Red}}{\text{NIR} + \text{Red}}$
     - $\text{NDBI} = \frac{\text{SWIR1} - \text{NIR}}{\text{SWIR1} + \text{NIR}}$
