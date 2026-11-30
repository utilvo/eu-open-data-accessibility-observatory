// SPDX-License-Identifier: MIT
/**
 * @file tabularSchemaAuditor.js
 * @description Client-side & CLI validator for public-sector tabular open data:
 * - RFC 4180 / semicolon-delimited European CSV distributions (datos.gob.es, data.gouv.fr, dane.gov.pl)
 * - JSON-stat v2.0 multidimensional statistical cubes (INE Spain, Eurostat, INSEE)
 * - Standard JSON array / DCAT-AP JSON distributions
 */

/**
 * Detect delimiter (; vs , vs \t) respecting quoted fields in European public-sector CSVs.
 * @param {string} headerLine
 * @returns {string}
 */
export function detectCsvDelimiter(headerLine) {
  const candidates = [";", ",", "\t", "|"];
  let best = ",";
  let bestCount = -1;

  for (const delim of candidates) {
    let count = 0;
    let inQuotes = false;
    for (let i = 0; i < headerLine.length; i++) {
      const ch = headerLine[i];
      if (ch === '"') inQuotes = !inQuotes;
      else if (!inQuotes && ch === delim) count++;
    }
    if (count > bestCount) {
      bestCount = count;
      best = delim;
    }
  }
  return best;
}

/**
 * Parse a single CSV line respecting RFC 4180 double-quote escaping.
 * @param {string} line
 * @param {string} delimiter
 * @returns {string[]}
 */
export function parseCsvRow(line, delimiter) {
  const cells = [];
  let cur = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (!inQuotes && ch === delimiter) {
      cells.push(cur.trim());
      cur = "";
    } else {
      cur += ch;
    }
  }
  cells.push(cur.trim());
  return cells;
}

/**
 * Audit a CSV or JSON/JSON-stat text payload for open-data interoperability & schema quality.
 * @param {string} text - UTF-8 decoded file content
 * @param {string} [fileName="dataset.csv"]
 * @returns {Object} Interoperability & schema quality report
 */
export function auditOpenTabularText(text, fileName = "dataset.csv") {
  if (typeof text !== "string" || text.trim().length === 0) {
    throw new Error("Empty dataset payload.");
  }

  const hasUtf8Bom = text.charCodeAt(0) === 0xfeff;
  const cleanText = hasUtf8Bom ? text.slice(1) : text;
  const hasMojibake = /Ã±|Ã¡|Ã©|Ã­|Ã³|Ãº|Ã¨|Ã§|\uFFFD/.test(cleanText);

  const trimmed = cleanText.trim();
  const looksJson = trimmed.startsWith("{") || trimmed.startsWith("[") || fileName.toLowerCase().endsWith(".json");

  if (looksJson) {
    return auditJsonOrJsonStat(trimmed, fileName, { hasUtf8Bom, hasMojibake });
  }
  return auditCsvDistribution(cleanText, fileName, { hasUtf8Bom, hasMojibake });
}

function auditJsonOrJsonStat(trimmed, fileName, encodingFlags) {
  let parsed;
  try {
    parsed = JSON.parse(trimmed);
  } catch (err) {
    return {
      fileName,
      format: "JSON (Malformed)",
      fiveStar: 0,
      score: 15,
      validSyntax: false,
      error: err.message,
      checks: [{ code: "RFC 8259", title: "Valid JSON Syntax", passed: false, detail: err.message }],
    };
  }

  // Check JSON-stat v2.0 (used by INE Spain & Eurostat)
  const isJsonStat =
    parsed &&
    typeof parsed === "object" &&
    !Array.isArray(parsed) &&
    (parsed.class === "dataset" || (Array.isArray(parsed.id) && Array.isArray(parsed.size) && parsed.dimension));

  if (isJsonStat) {
    const dims = parsed.id || Object.keys(parsed.dimension || {});
    const valuesCount = Array.isArray(parsed.value)
      ? parsed.value.length
      : Object.keys(parsed.value || {}).length;
    const checks = [
      {
        code: "JSON-stat 2.0",
        title: "Multidimensional Cube Structure (id, size, dimension, value)",
        passed: dims.length > 0 && valuesCount > 0,
        detail: `${dims.length} dimension(s) [${dims.join(", ")}], ${valuesCount} observation cell(s).`,
      },
      {
        code: "UTF-8 Cleanliness",
        title: "Character Encoding Integrity (No Latin-1 Mojibake)",
        passed: !encodingFlags.hasMojibake,
        detail: encodingFlags.hasMojibake
          ? "Detected mojibake sequences (e.g. Ã±/Ã©) indicating mis-encoded UTF-8."
          : "Clean UTF-8 character representation.",
      },
      {
        code: "DCAT Metadata",
        title: "Dataset Label & Updated Timestamp",
        passed: Boolean(parsed.label),
        detail: parsed.label ? `Label: "${parsed.label}"` : "Missing top-level 'label' property.",
      },
    ];
    const score = checks.reduce((acc, c) => acc + (c.passed ? 33 : 0), 1);
    return {
      fileName,
      format: "JSON-stat 2.0 (INE / Eurostat Cube)",
      fiveStar: 4,
      score,
      validSyntax: true,
      rowCount: valuesCount,
      columnCount: dims.length,
      columns: dims,
      checks,
    };
  }

  const records = Array.isArray(parsed)
    ? parsed
    : Array.isArray(parsed.data)
    ? parsed.data
    : Array.isArray(parsed.results)
    ? parsed.results
    : parsed["@graph"] && Array.isArray(parsed["@graph"])
    ? parsed["@graph"]
    : [parsed];

  const isJsonLd = Boolean(parsed && typeof parsed === "object" && parsed["@context"]);
  const sampleKeys = records[0] && typeof records[0] === "object" ? Object.keys(records[0]) : [];

  const checks = [
    {
      code: "RFC 8259",
      title: "Valid Structured JSON Serialization",
      passed: true,
      detail: `Parsed ${records.length} record(s) with ${sampleKeys.length} top-level field(s).`,
    },
    {
      code: "W3C JSON-LD / Schema",
      title: "Semantic Context (@context) or Uniform Record Keys",
      passed: isJsonLd || sampleKeys.length >= 2,
      detail: isJsonLd ? "W3C JSON-LD @context Linked Data detected (5-Star)." : `Keys: ${sampleKeys.slice(0, 8).join(", ")}`,
    },
    {
      code: "UTF-8 Cleanliness",
      title: "Character Encoding Integrity (No Mojibake)",
      passed: !encodingFlags.hasMojibake,
      detail: encodingFlags.hasMojibake ? "Mojibake character corruption detected." : "Clean UTF-8 strings.",
    },
  ];

  const score = checks.reduce((acc, c) => acc + (c.passed ? 33 : 0), 1);
  return {
    fileName,
    format: isJsonLd ? "JSON-LD (5-Star Linked Data)" : "JSON (3-Star Structured)",
    fiveStar: isJsonLd ? 5 : 3,
    score,
    validSyntax: true,
    rowCount: records.length,
    columnCount: sampleKeys.length,
    columns: sampleKeys,
    checks,
  };
}

function auditCsvDistribution(cleanText, fileName, encodingFlags) {
  const lines = cleanText
    .split(/\r?\n/)
    .map((l) => l.trimEnd())
    .filter((l) => l.length > 0);

  if (lines.length < 2) {
    return {
      fileName,
      format: "CSV (Insufficient Rows)",
      fiveStar: 1,
      score: 30,
      validSyntax: false,
      rowCount: lines.length,
      columnCount: 0,
      columns: [],
      checks: [{ code: "RFC 4180", title: "Header + Data Rows", passed: false, detail: "Fewer than 2 non-empty lines." }],
    };
  }

  const delimiter = detectCsvDelimiter(lines[0]);
  const headers = parseCsvRow(lines[0], delimiter);
  const colCount = headers.length;

  let raggedRows = 0;
  let emptyCells = 0;
  let totalCells = 0;
  let isoDateHits = 0;
  let nonIsoDateHits = 0;

  const dataLines = lines.slice(1, Math.min(lines.length, 2001));
  for (const line of dataLines) {
    const row = parseCsvRow(line, delimiter);
    if (row.length !== colCount) raggedRows++;
    for (const cell of row) {
      totalCells++;
      if (cell === "" || cell.toLowerCase() === "null" || cell.toLowerCase() === "na") {
        emptyCells++;
      } else if (/^\d{4}-\d{2}-\d{2}/.test(cell)) {
        isoDateHits++;
      } else if (/^\d{1,2}\/\d{1,2}\/\d{2,4}$/.test(cell)) {
        nonIsoDateHits++;
      }
    }
  }

  const uniqueHeaders = new Set(headers.filter(Boolean));
  const headersValid = colCount >= 2 && uniqueHeaders.size === colCount;
  const rectangularValid = raggedRows === 0;
  const completenessRatio = totalCells > 0 ? 1 - emptyCells / totalCells : 0;
  const datesStandardized = nonIsoDateHits === 0 || isoDateHits >= nonIsoDateHits;

  const checks = [
    {
      code: "RFC 4180 / UNE 178301",
      title: "Unique Non-Empty Column Headers",
      passed: headersValid,
      detail: `${colCount} column(s) detected (delimiter '${delimiter === "\t" ? "TAB" : delimiter}').`,
    },
    {
      code: "Tabular Rectangularity",
      title: "Consistent Column Arity Across Rows",
      passed: rectangularValid,
      detail: rectangularValid
        ? `All ${dataLines.length} inspected data rows match ${colCount} columns.`
        : `${raggedRows} row(s) deviate from header column count (${colCount}).`,
    },
    {
      code: "UTF-8 Encoding (RD 1112/2018)",
      title: "UTF-8 Diacritic Integrity (No Mojibake)",
      passed: !encodingFlags.hasMojibake,
      detail: encodingFlags.hasMojibake
        ? "Mojibake artifacts detected (ISO-8859-1 / UTF-8 mismatch)."
        : `Clean UTF-8 text (BOM: ${encodingFlags.hasUtf8Bom ? "present" : "none"}).`,
    },
    {
      code: "Data Completeness",
      title: "Non-Null Observation Density (>= 85%)",
      passed: completenessRatio >= 0.85,
      detail: `${Math.round(completenessRatio * 1000) / 10}% populated cells across ${totalCells} values.`,
    },
    {
      code: "ISO 8601 Temporal Format",
      title: "Standardized Date Representation (YYYY-MM-DD)",
      passed: datesStandardized,
      detail:
        nonIsoDateHits > 0 && !datesStandardized
          ? `Found ${nonIsoDateHits} ambiguous locale date(s) (DD/MM/YYYY); prefer ISO 8601.`
          : `ISO 8601 date cells: ${isoDateHits}.`,
    },
  ];

  const passedCount = checks.filter((c) => c.passed).length;
  const score = Math.round((passedCount / checks.length) * 100);

  return {
    fileName,
    format: "CSV (3-Star Open Tabular)",
    delimiter,
    fiveStar: 3,
    score,
    validSyntax: rectangularValid && headersValid,
    rowCount: lines.length - 1,
    columnCount: colCount,
    columns: headers,
    completenessPct: Math.round(completenessRatio * 1000) / 10,
    checks,
  };
}
