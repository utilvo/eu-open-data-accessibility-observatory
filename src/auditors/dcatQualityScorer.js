// SPDX-License-Identifier: MIT
/**
 * @file dcatQualityScorer.js
 * @description Evaluates official public-sector open datasets against Tim Berners-Lee's
 * 5-Star Open Data model, European DCAT-AP v3 metadata completeness, and EN 301 549
 * machine-readability vs. non-accessible PDF distribution ratios.
 */

const FIVE_STAR_FORMAT_MAP = {
  // 5-Star: Linked Open Data / RDF serializations with resolvable URIs
  rdf: 5,
  "rdf+xml": 5,
  "rdf-xml": 5,
  turtle: 5,
  ttl: 5,
  ntriples: 5,
  n3: 5,
  jsonld: 5,
  "json-ld": 5,
  "ld+json": 5,
  sparql: 5,

  // 4-Star: Open W3C standards with addressable structure
  xml: 3,
  gml: 4,
  kml: 3,
  geojson: 4,
  wms: 4,
  wfs: 4,

  // 3-Star: Non-proprietary machine-readable structured formats
  csv: 3,
  tsv: 3,
  json: 3,
  "json-stat": 4,
  jsonstat: 4,
  parquet: 3,
  ods: 3,
  API: 3,
  api: 3,

  // 2-Star: Structured but proprietary spreadsheet formats
  xls: 2,
  xlsx: 2,
  mdb: 2,

  // 1-Star: Unstructured / page-oriented presentation formats requiring EN 301 549 Clause 10 audit
  pdf: 1,
  html: 1,
  htm: 1,
  doc: 1,
  docx: 1,
  txt: 1,
  zip: 2,
};

/**
 * Normalize raw format tokens from datos.gob.es, data.gouv.fr, data.europa.eu, or dane.gov.pl
 * @param {string} rawFormat
 * @returns {string}
 */
export function normalizeFormatToken(rawFormat) {
  if (!rawFormat || typeof rawFormat !== "string") return "unknown";
  const cleaned = rawFormat
    .trim()
    .toLowerCase()
    .replace(/^application\//, "")
    .replace(/^text\//, "")
    .replace(/^vnd\.ms-excel.*/, "xls")
    .replace(/^vnd\.openxmlformats-officedocument\.spreadsheetml.*/, "xlsx")
    .replace(/^vnd\.oasis\.opendocument\.spreadsheet.*/, "ods")
    .replace(/[^a-z0-9+-]/g, "");

  if (cleaned.includes("jsonld") || cleaned.includes("json-ld") || cleaned.includes("ld+json")) return "json-ld";
  if (cleaned.includes("jsonstat") || cleaned.includes("json-stat")) return "json-stat";
  if (cleaned.includes("geojson")) return "geojson";
  if (cleaned.includes("rdf") || cleaned.includes("turtle") || cleaned.includes("sparql")) return "rdf";
  if (cleaned.includes("csv")) return "csv";
  if (cleaned.includes("tsv")) return "tsv";
  if (cleaned.includes("parquet")) return "parquet";
  if (cleaned.includes("json")) return "json";
  if (cleaned.includes("xlsx")) return "xlsx";
  if (cleaned.includes("xls")) return "xls";
  if (cleaned.includes("ods")) return "ods";
  if (cleaned.includes("xml")) return "xml";
  if (cleaned.includes("pdf")) return "pdf";
  if (cleaned.includes("html") || cleaned.includes("htm")) return "html";
  if (cleaned.includes("zip")) return "zip";
  return cleaned || "unknown";
}

/**
 * Compute 5-Star Open Data rating for a normalized format list.
 * @param {string[]} formats
 * @returns {number} Integer 1..5 (0 if no distributions)
 */
export function computeFiveStarRating(formats) {
  if (!Array.isArray(formats) || formats.length === 0) return 0;
  let maxStars = 1;
  for (const fmt of formats) {
    const norm = normalizeFormatToken(fmt);
    const stars = FIVE_STAR_FORMAT_MAP[norm] || 1;
    if (stars > maxStars) maxStars = stars;
  }
  return maxStars;
}

/**
 * Score a normalized public dataset record across DCAT-AP metadata quality,
 * open-format machine readability, and EN 301 549 document risk.
 *
 * @param {Object} dataset
 * @returns {Object} Enriched metrics object
 */
export function evaluateDatasetQuality(dataset) {
  const formats = (dataset.formats || []).map(normalizeFormatToken).filter((f) => f !== "unknown");
  const uniqueFormats = Array.from(new Set(formats));
  const fiveStar = computeFiveStarRating(uniqueFormats);

  const hasMachineReadable = uniqueFormats.some((f) =>
    ["csv", "tsv", "json", "json-stat", "json-ld", "geojson", "parquet", "rdf", "xml", "ods"].includes(f)
  );
  const hasPdf = uniqueFormats.includes("pdf");
  const pdfOnlyLockIn = hasPdf && !hasMachineReadable;

  // DCAT-AP v3 Core Completeness Rubric (0..100)
  let dcatScore = 0;
  const checks = [];

  if (dataset.title && dataset.title.trim().length >= 10) {
    dcatScore += 15;
    checks.push({ id: "dcat:title", passed: true });
  } else {
    checks.push({ id: "dcat:title", passed: false });
  }

  if (dataset.description && dataset.description.trim().length >= 40) {
    dcatScore += 15;
    checks.push({ id: "dcat:description", passed: true });
  } else {
    checks.push({ id: "dcat:description", passed: false });
  }

  if (dataset.publisher && dataset.publisher.trim().length >= 2) {
    dcatScore += 15;
    checks.push({ id: "dct:publisher", passed: true });
  } else {
    checks.push({ id: "dct:publisher", passed: false });
  }

  if (dataset.license && dataset.license !== "unspecified") {
    dcatScore += 15;
    checks.push({ id: "dct:license", passed: true });
  } else {
    checks.push({ id: "dct:license", passed: false });
  }

  if (dataset.modified || dataset.issued) {
    dcatScore += 10;
    checks.push({ id: "dct:modified", passed: true });
  } else {
    checks.push({ id: "dct:modified", passed: false });
  }

  if (Array.isArray(dataset.keywords) && dataset.keywords.length > 0) {
    dcatScore += 10;
    checks.push({ id: "dcat:keyword", passed: true });
  } else {
    checks.push({ id: "dcat:keyword", passed: false });
  }

  if (hasMachineReadable) {
    dcatScore += 15;
    checks.push({ id: "dcat:machineReadableFormat", passed: true });
  } else {
    checks.push({ id: "dcat:machineReadableFormat", passed: false });
  }

  if (fiveStar >= 4) {
    dcatScore += 5;
    checks.push({ id: "w3c:linkedOrStandardSchema", passed: true });
  } else {
    checks.push({ id: "w3c:linkedOrStandardSchema", passed: false });
  }

  let grade = "C";
  if (dcatScore >= 90) grade = "A+";
  else if (dcatScore >= 80) grade = "A";
  else if (dcatScore >= 65) grade = "B";
  else if (dcatScore < 50) grade = "D";

  return {
    normalizedFormats: uniqueFormats,
    fiveStar,
    dcatScore,
    grade,
    hasMachineReadable,
    hasPdf,
    pdfOnlyLockIn,
    en301549Clause10Applicable: hasPdf,
    checks,
  };
}

/**
 * Aggregate publisher-level scorecards across a dataset collection.
 * @param {Object[]} evaluatedDatasets
 * @returns {Object[]} Sorted array of ministry/agency benchmarks
 */
export function aggregatePublisherBenchmarks(evaluatedDatasets) {
  const byPublisher = new Map();

  for (const ds of evaluatedDatasets) {
    const key = `${ds.portal}::${ds.publisher || "Unknown Public Body"}`;
    if (!byPublisher.has(key)) {
      byPublisher.set(key, {
        portal: ds.portal,
        country: ds.country,
        publisher: ds.publisher || "Unknown Public Body",
        datasetCount: 0,
        totalDcatScore: 0,
        totalStars: 0,
        machineReadableCount: 0,
        pdfOnlyCount: 0,
        totalDistributions: 0,
      });
    }
    const entry = byPublisher.get(key);
    const q = ds.quality || evaluateDatasetQuality(ds);
    entry.datasetCount += 1;
    entry.totalDcatScore += q.dcatScore;
    entry.totalStars += q.fiveStar;
    if (q.hasMachineReadable) entry.machineReadableCount += 1;
    if (q.pdfOnlyLockIn) entry.pdfOnlyCount += 1;
    entry.totalDistributions += ds.distributionsCount || q.normalizedFormats.length || 1;
  }

  return Array.from(byPublisher.values())
    .map((p) => ({
      portal: p.portal,
      country: p.country,
      publisher: p.publisher,
      datasetCount: p.datasetCount,
      totalDistributions: p.totalDistributions,
      avgDcatScore: Math.round((p.totalDcatScore / p.datasetCount) * 10) / 10,
      avgFiveStar: Math.round((p.totalStars / p.datasetCount) * 100) / 100,
      machineReadablePct: Math.round((p.machineReadableCount / p.datasetCount) * 100),
      pdfLockInPct: Math.round((p.pdfOnlyCount / p.datasetCount) * 100),
    }))
    .sort((a, b) => b.avgDcatScore - a.avgDcatScore || b.datasetCount - a.datasetCount);
}
