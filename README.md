# Jasa Pembuatan Website

Landing page ini bertujuan memperkenalkan layanan pembuatan website oleh Muhammad Habiburrahman Al-Arif kepada pemilik bisnis.

Halaman ini membantu calon klien memahami layanan yang tersedia, melihat contoh proyek dan pengalaman, mendapatkan jawaban atas pertanyaan umum, serta menyampaikan kebutuhan bisnis melalui formulir konsultasi.

## Menghubungkan formulir konsultasi ke Google Sheets

Form mengirim nama, nomor WhatsApp, dan bidang bisnis ke endpoint Vercel. Endpoint tersebut meneruskan data ke Google Apps Script, lalu Apps Script menambahkan satu baris ke Google Sheets.

1. Buat atau buka Google Sheets untuk menerima data. Buat tab bernama `Leads` dan isi baris pertama dengan header: `Waktu`, `Nama`, `WhatsApp`, `Bidang Bisnis`.
2. Salin ID spreadsheet dari URL: bagian di antara `/d/` dan `/edit`.
3. Di spreadsheet, pilih **Extensions > Apps Script**, lalu ganti isi editor dengan kode ini. Ganti `GANTI_DENGAN_ID_SPREADSHEET` dengan ID dari langkah sebelumnya.

   ```javascript
   function doPost(e) {
     const data = JSON.parse(e.postData.contents);
     const spreadsheet = SpreadsheetApp.openById('GANTI_DENGAN_ID_SPREADSHEET');
     const sheet = spreadsheet.getSheetByName('Leads');

     if (!sheet) {
       throw new Error('Tab "Leads" tidak ditemukan.');
     }

     sheet.appendRow([
       new Date(),
       data.name,
       data.whatsapp,
       data.businessType,
     ]);

     return ContentService
       .createTextOutput(JSON.stringify({ success: true }))
       .setMimeType(ContentService.MimeType.JSON);
   }
   ```

4. Pilih **Deploy > New deployment**, pilih jenis **Web app**, atur **Execute as** menjadi akun Anda dan **Who has access** menjadi **Anyone**, lalu deploy dan izinkan akses yang diminta Google. Salin URL Web app yang berakhiran `/exec`.
5. Di pengaturan project Vercel, buka **Settings > Environment Variables**. Tambahkan `GOOGLE_APPS_SCRIPT_URL` dengan URL `/exec` tadi untuk environment yang digunakan (misalnya Production), lalu simpan.
6. Deploy ulang website di Vercel agar environment variable baru aktif.
7. Kirim formulir uji coba dan pastikan satu baris baru muncul di tab `Leads`.

Jika kode Apps Script diubah setelah deployment, buka **Deploy > Manage deployments**, edit deployment, pilih versi baru, lalu deploy ulang. Jangan menaruh URL Apps Script di source frontend; simpan di environment variable Vercel.
