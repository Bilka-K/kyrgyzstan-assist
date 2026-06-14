const RULES = [
  { cat: "pharmacy", words: ["аптек", "дары", "pharma", "drug"] },
  { cat: "dentistry", words: ["стомат", "тиш", "dent", "denta"] },
  { cat: "trauma", words: ["травм", "trauma"] },
  { cat: "surgery", words: ["хирург", "surg"] },
  { cat: "clinic", words: ["поликлин", "клиник", "clinic", "медцентр"] },
  { cat: "hospital", words: ["больниц", "оорукан", "hospital", "госпит"] },
];

export function detectCategory(name) {
  const n = name.toLowerCase();
  for (const r of RULES) if (r.words.some((w) => n.includes(w))) return r.cat;
  return "hospital";
}

export async function geocodeAddress(query) {
  const q = query.trim();
  if (!q) return null;
  const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=kg&q=${encodeURIComponent(q)}`;
  try {
    const res = await fetch(url, { headers: { Accept: "application/json" } });
    if (!res.ok) return null;
    const data = await res.json();
    if (!data.length) return null;
    return { lat: parseFloat(data[0].lat), lng: parseFloat(data[0].lon), display: data[0].display_name };
  } catch {
    return null;
  }
}
