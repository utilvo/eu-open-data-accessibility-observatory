// SPDX-License-Identifier: MIT
/**
 * @file livePortalClient.js
 * @description Isomorphic (Browser + Node 18+) REST connectors for official European
 * sovereign open-data portals:
 *  - datos.gob.es (Spain - Iniciativa Aporta RDF/Linked-Data JSON API)
 *  - data.gouv.fr (France - DINUM / Etalab REST API v1)
 *  - data.europa.eu (European Union - DCAT-AP Hub Search API)
 *  - dane.gov.pl (Poland - Ministerstwo Cyfryzacji API v1.4)
 */

function pickText(val) {
  if (!val) return "";
  if (typeof val === "string") return val.trim();
  if (Array.isArray(val)) {
    const es = val.find((x) => x && (x._lang === "es" || x._lang === "en"));
    if (es && es._value) return String(es._value).trim();
    const first = val[0];
    return typeof first === "object" && first !== null ? String(first._value || "").trim() : String(first || "").trim();
  }
  if (typeof val === "object") {
    return String(val._value || val.es || val.en || val.fr || Object.values(val)[0] || "").trim();
  }
  return "";
}

/**
 * Search Spain's datos.gob.es live catalog by title keyword.
 * @param {string} keyword
 * @param {number} [pageSize=12]
 * @returns {Promise<Object[]>}
 */
export async function searchDatosGobEs(keyword = "accesibilidad", pageSize = 12) {
  const safeKw = encodeURIComponent(keyword.trim() || "accesibilidad");
  const url = `https://datos.gob.es/apidata/catalog/dataset/title/${safeKw}.json?_pageSize=${pageSize}&_page=0`;
  const res = await fetch(url, { headers: { Accept: "application/json" } });
  if (!res.ok) throw new Error(`datos.gob.es HTTP ${res.status}`);
  const payload = await res.json();
  const items = (payload && payload.result && payload.result.items) || [];

  return items.map((item) => {
    const about = String(item._about || "");
    const slug = about.replace(/\/$/, "").split("/").pop() || "dataset";
    const dists = Array.isArray(item.distribution)
      ? item.distribution
      : item.distribution
      ? [item.distribution]
      : [];
    const formats = [];
    for (const d of dists) {
      if (d && d.format) {
        const f = typeof d.format === "object" ? d.format.value || d.format._value || d.format._about : d.format;
        if (f) formats.push(String(f).split("/").pop());
      }
    }
    const pubRaw = typeof item.publisher === "object" && item.publisher ? item.publisher._about : item.publisher;
    const pubCode = String(pubRaw || "").split("/").pop() || "AGE";

    return {
      id: `es:${slug.slice(0, 72)}`,
      portal: "datos.gob.es",
      country: "ES",
      title: pickText(item.title) || slug,
      description: pickText(item.description).slice(0, 420),
      publisher: `Organismo Público (${pubCode})`,
      license: typeof item.license === "object" && item.license ? item.license._about : String(item.license || "https://datos.gob.es/avisolegal"),
      issued: String(item.issued || "").slice(0, 25),
      modified: String(item.modified || "").slice(0, 25),
      formats: formats.length ? formats : ["csv"],
      distributionsCount: Math.max(dists.length, 1),
      keywords: [keyword, "datos.gob.es"],
      sourceUrl: `https://datos.gob.es/es/catalogo/${slug}`,
    };
  });
}

/**
 * Search France's data.gouv.fr live catalog.
 * @param {string} query
 * @param {number} [pageSize=12]
 * @returns {Promise<Object[]>}
 */
export async function searchDataGouvFr(query = "accessibilite numerique", pageSize = 12) {
  const url = `https://www.data.gouv.fr/api/1/datasets/?q=${encodeURIComponent(query)}&page_size=${pageSize}`;
  const res = await fetch(url, { headers: { Accept: "application/json" } });
  if (!res.ok) throw new Error(`data.gouv.fr HTTP ${res.status}`);
  const payload = await res.json();
  const items = payload.data || [];

  return items.map((item) => {
    const resources = item.resources || [];
    const formats = resources.map((r) => String(r.format || "").toLowerCase()).filter(Boolean);
    return {
      id: `fr:${(item.slug || item.id || "").slice(0, 72)}`,
      portal: "data.gouv.fr",
      country: "FR",
      title: String(item.title || "").trim(),
      description: String(item.description || "").replace(/\s+/g, " ").trim().slice(0, 420),
      publisher: (item.organization && item.organization.name) || "Service Public Français",
      license: item.license || "lov2",
      issued: String(item.created_at || "").slice(0, 10),
      modified: String(item.last_modified || "").slice(0, 10),
      formats: formats.length ? formats : ["csv"],
      distributionsCount: Math.max(resources.length, 1),
      keywords: (item.tags || []).slice(0, 8),
      sourceUrl: item.page || `https://www.data.gouv.fr/fr/datasets/${item.id}/`,
    };
  });
}

/**
 * Search European Union's data.europa.eu live catalog.
 * @param {string} query
 * @param {number} [limit=12]
 * @returns {Promise<Object[]>}
 */
export async function searchDataEuropaEu(query = "accessibility public sector", limit = 12) {
  const url = `https://data.europa.eu/api/hub/search/search?q=${encodeURIComponent(query)}&filter=dataset&limit=${limit}`;
  const res = await fetch(url, { headers: { Accept: "application/json" } });
  if (!res.ok) throw new Error(`data.europa.eu HTTP ${res.status}`);
  const payload = await res.json();
  const items = (payload.result && payload.result.results) || [];

  return items.map((item) => {
    const dists = item.distributions || [];
    const formats = dists
      .map((d) => (d && d.format && (d.format.label || d.format)) || "")
      .map(String)
      .filter(Boolean);
    return {
      id: `eu:${String(item.id || "").slice(0, 72)}`,
      portal: "data.europa.eu",
      country: "EU",
      title: pickText(item.title) || String(item.id),
      description: pickText(item.description).slice(0, 420),
      publisher: (item.publisher && item.publisher.name) || "Publications Office of the European Union",
      license: "CC-BY-4.0",
      issued: String(item.issued || "").slice(0, 10),
      modified: String(item.modified || "").slice(0, 10),
      formats: formats.length ? formats : ["csv", "json"],
      distributionsCount: Math.max(dists.length, 1),
      keywords: ["dcat-ap", "european-union"],
      sourceUrl: `https://data.europa.eu/data/datasets/${item.id}?locale=en`,
    };
  });
}

/**
 * Search Switzerland's opendata.swiss CKAN v3 live catalog.
 * @param {string} query
 * @param {number} [rows=12]
 * @returns {Promise<Object[]>}
 */
export async function searchOpendataSwiss(query = "e-government", rows = 12) {
  const url = `https://ckan.opendata.swiss/api/3/action/package_search?q=${encodeURIComponent(query)}&rows=${rows}`;
  const res = await fetch(url, { headers: { Accept: "application/json" } });
  if (!res.ok) throw new Error(`opendata.swiss HTTP ${res.status}`);
  const payload = await res.json();
  const items = (payload.result && payload.result.results) || [];

  return items.map((item) => {
    const resources = item.resources || [];
    const formats = resources.map((r) => String(r.format || "").toLowerCase()).filter(Boolean);
    const orgTitle = item.organization && item.organization.title;
    return {
      id: `ch:${String(item.name || item.id || "").slice(0, 72)}`,
      portal: "opendata.swiss",
      country: "CH",
      title: pickText(item.title) || String(item.name),
      description: pickText(item.description).slice(0, 420),
      publisher: pickText(orgTitle) || "Swiss Federal Administration",
      license: String(item.license_id || "terms_open"),
      issued: String(item.issued || item.metadata_created || "").slice(0, 10),
      modified: String(item.modified || item.metadata_modified || "").slice(0, 10),
      formats: formats.length ? formats : ["csv"],
      distributionsCount: Math.max(resources.length, 1),
      keywords: ["dcat-ap-ch", "ech-0059", "switzerland"],
      sourceUrl: `https://opendata.swiss/en/dataset/${item.name}`,
    };
  });
}
