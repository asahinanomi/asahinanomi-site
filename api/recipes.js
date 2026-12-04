// nomi.earth — serve recipes from nomi's published Google Sheet, same-origin (no CORS, edge-cached).
const SHEET_CSV = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRoKk9DK0jw-BuhKKnZVxOXtkGSpaDWOrocac6rbAWi_JKalwpu5MpHWj8k_fnATidYw3Dfb3hTXGYp/pub?output=csv'

module.exports = async (req, res) => {
  try {
    const r = await fetch(SHEET_CSV, { redirect: 'follow' })
    if (!r.ok) return res.status(502).json({ error: 'sheet fetch failed', status: r.status })
    const csv = await r.text()
    res.setHeader('Content-Type', 'text/csv; charset=utf-8')
    // cache at the edge for a minute, so sheet edits appear within ~60s
    res.setHeader('Cache-Control', 's-maxage=60, stale-while-revalidate=300')
    return res.status(200).send(csv)
  } catch (e) {
    console.error('recipes', e)
    return res.status(500).json({ error: 'could not load recipes' })
  }
}
