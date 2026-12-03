# Menyambungkan form website ke Google Sheet

Setiap orang yang mengisi form **Minta penawaran** akan masuk sebagai satu baris baru di Google Sheet.
Isinya: waktu, nama, nomor WhatsApp, link chat WhatsApp siap klik, perusahaan, jenis karoseri, sumber dan status.

Waktunya sekitar 5 menit, dan cukup dilakukan sekali.

## 1. Buat Google Sheet

1. Buka https://sheets.google.com pakai akun Google kantor (akun yang nanti dipakai tim sales).
2. Klik **Blank / Kosong**, lalu beri nama, misalnya **Lead Website Simojoyo**.

## 2. Tempel script

1. Di Sheet itu, klik menu **Extensions → Apps Script** (Ekstensi → Apps Script).
2. Hapus semua isi file `Code.gs` yang muncul.
3. Buka file `google-sheet/Code.gs` di folder website ini, salin semua isinya, lalu tempel ke sana.
4. Klik ikon **Save** (disket).

## 3. Deploy sebagai Web App

1. Klik tombol biru **Deploy → New deployment**.
2. Klik ikon gerigi di sebelah "Select type", lalu pilih **Web app**.
3. Isi:
   - **Description:** Form website
   - **Execute as:** *Me* (akun kamu)
   - **Who has access:** *Anyone*
4. Klik **Deploy**.
5. Google akan meminta izin. Klik **Authorize access**, lalu pilih akunmu.
   Kalau muncul "Google hasn't verified this app", klik **Advanced → Go to (nama project) (unsafe)**, lalu **Allow**.
   Peringatan ini wajar karena script ini buatan sendiri dan hanya menulis ke Sheet milikmu.
6. Salin **Web app URL**. Bentuknya seperti ini: `https://script.google.com/macros/s/AKfy.../exec`

## 4. Kirim URL-nya

Kirim URL `.../exec` itu ke Claude. URL-nya akan dipasang di form dan dites dengan satu kiriman percobaan.

Kalau mau memasang sendiri, buka `index.html`, cari `data-endpoint=""`, lalu isi di antara tanda kutip:

```html
data-endpoint="https://script.google.com/macros/s/AKfy.../exec"
```

## Catatan

- Tab **Leads** dan judul kolomnya dibuat otomatis saat lead pertama masuk.
- Kolom **Status** terisi "Baru". Tim sales bisa menggantinya, misalnya jadi "Dihubungi", "Penawaran dikirim" atau "Deal".
- Kolom **Chat WhatsApp** berisi link `wa.me` yang langsung membuka chat dengan calon klien.
- Kalau nanti script diubah, deploy ulang lewat **Deploy → Manage deployments → Edit → Version: New version**, supaya URL-nya tetap sama.
- Untuk notifikasi setiap ada lead baru, aktifkan **Tools → Notification settings → Edit notifications** di Google Sheet.
