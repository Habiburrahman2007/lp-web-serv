export default async function handler(request, response) {
  if (request.method !== 'POST') {
    response.setHeader('Allow', 'POST');
    return response.status(405).json({ success: false, error: 'Method not allowed.' });
  }

  const { name, whatsapp, businessType } = request.body || {};
  const fields = { name, whatsapp, businessType };

  if (Object.values(fields).some((value) => typeof value !== 'string' || !value.trim())) {
    return response.status(400).json({ success: false, error: 'Semua kolom wajib diisi.' });
  }

  const values = {
    name: name.trim(),
    whatsapp: whatsapp.trim(),
    businessType: businessType.trim(),
  };

  if (values.name.length > 120 || values.whatsapp.length > 40 || values.businessType.length > 200) {
    return response.status(400).json({ success: false, error: 'Ada kolom yang melebihi batas karakter.' });
  }

  const scriptUrl = process.env.GOOGLE_APPS_SCRIPT_URL;
  if (!scriptUrl) {
    return response.status(500).json({ success: false, error: 'Integrasi Google Sheet belum dikonfigurasi.' });
  }

  try {
    const sheetResponse = await fetch(scriptUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(values),
    });
    const result = await sheetResponse.json();

    if (!sheetResponse.ok || result.success !== true) {
      console.error('Google Apps Script menolak data konsultasi:', result);
      return response.status(502).json({ success: false, error: 'Data gagal disimpan ke Google Sheet.' });
    }

    return response.status(200).json({ success: true });
  } catch (error) {
    console.error('Gagal menghubungi Google Apps Script:', error);
    return response.status(502).json({ success: false, error: 'Tidak dapat menghubungi Google Sheet.' });
  }
}
