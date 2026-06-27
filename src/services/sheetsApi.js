const API_KEY = import.meta.env.VITE_GOOGLE_SHEETS_API_KEY;
const SPREADSHEET_ID = import.meta.env.VITE_SPREADSHEET_ID;
const SHEET_NAME = 'Лист1';

export async function fetchTenders() {
  if (!API_KEY || !SPREADSHEET_ID) {
    throw new Error(
      'Missing environment variables. Copy .env.example to .env and fill in your credentials.'
    );
  }

  const range = encodeURIComponent(SHEET_NAME);
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${SPREADSHEET_ID}/values/${range}?key=${API_KEY}`;

  const response = await fetch(url);

  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    const msg = body?.error?.message || `HTTP ${response.status}`;
    throw new Error(`Google Sheets API error: ${msg}`);
  }

  const data = await response.json();
  const rows = data.values || [];

  if (rows.length === 0) return [];

  const [headers, ...dataRows] = rows;

  return dataRows
    .filter(row => row.some(cell => cell !== ''))
    .map(row => {
      const obj = {};
      headers.forEach((header, i) => {
        obj[header.trim()] = (row[i] ?? '').trim();
      });
      obj.score = parseFloat(obj.score) || 0;
      return obj;
    });
}
