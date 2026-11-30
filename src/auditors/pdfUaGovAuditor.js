// SPDX-License-Identifier: MIT
/**
 * @file pdfUaGovAuditor.js
 * @description Client-side & CLI structural inspector for public-sector PDF documents
 * (Official Gazettes: BOE, Journal Officiel, OJEU, municipal decrees) against
 * European Standard EN 301 549 v3.2.1 Clause 10 (Non-web documents), Spain RD 1112/2018,
 * France RGAA 4.1, and ISO 14289-1 (PDF/UA-1) / Matterhorn Protocol 1.1 checkpoints.
 *
 * Zero network transmission: operates strictly on in-memory Uint8Array buffers.
 */

const LATIN1_DECODER = typeof TextDecoder !== "undefined" ? new TextDecoder("latin1") : null;

function decodeLatin1(bytes) {
  if (LATIN1_DECODER) return LATIN1_DECODER.decode(bytes);
  let out = "";
  for (let i = 0; i < bytes.length; i++) out += String.fromCharCode(bytes[i]);
  return out;
}

/**
 * Inspect an in-memory PDF byte array for ISO 14289-1 (PDF/UA-1) & EN 301 549 Clause 10 markers.
 *
 * @param {Uint8Array} bytes - Raw PDF binary bytes
 * @param {string} [fileName="document.pdf"] - File name for reporting
 * @returns {Object} Structured accessibility compliance report
 */
export function auditGovernmentPdfBytes(bytes, fileName = "document.pdf") {
  if (!(bytes instanceof Uint8Array) || bytes.length < 16) {
    throw new Error("Invalid or empty binary buffer: expected a valid ISO 32000 PDF byte stream.");
  }

  const raw = decodeLatin1(bytes);
  const headerMatch = raw.slice(0, 64).match(/%PDF-(\d+\.\d+)/);
  if (!headerMatch) {
    throw new Error("File header does not match %PDF-1.x / %PDF-2.0 specification (ISO 32000).");
  }

  const pdfVersion = headerMatch[1];
  const isLinearized = /\/Linearized\s+\d/.test(raw.slice(0, 2048));
  const isEncrypted = /\/Encrypt\s+\d+\s+\d+\s+R/.test(raw) || /\/Filter\s*\/Standard/.test(raw);

  // Core ISO 14289-1 / EN 301 549 Clause 10 Structural Checkpoints
  const hasStructTreeRoot = /\/StructTreeRoot\b/.test(raw);
  const hasMarkedTrue = /\/MarkInfo\s*<<[^>]*\/Marked\s+true/i.test(raw) || /\/Marked\s+true\b/.test(raw);
  const langMatch =
    raw.match(/\/Lang\s*\(\s*([A-Za-z]{2,3}(?:-[A-Za-z0-9]{2,8})*)\s*\)/) ||
    raw.match(/<dc:language[^>]*>[\s\S]{0,80}?<rdf:li[^>]*>([A-Za-z]{2,3}(?:-[A-Za-z0-9]{2,8})*)<\/rdf:li>/i);
  const detectedLang = langMatch ? langMatch[1] : null;

  const hasDisplayDocTitle = /\/ViewerPreferences\s*<<[^>]*\/DisplayDocTitle\s+true/i.test(raw) || /\/DisplayDocTitle\s+true\b/.test(raw);
  const hasXmpMetadata = /\/Metadata\s+\d+\s+\d+\s+R/.test(raw) && /xpacket\s+begin=/i.test(raw);
  const pdfUaPartMatch =
    raw.match(/<pdfuaid:part>\s*(\d+)\s*<\/pdfuaid:part>/i) ||
    raw.match(/pdfuaid:part\s*=\s*["'](\d+)["']/i);
  const pdfAPartMatch =
    raw.match(/<pdfaid:part>\s*(\d+)\s*<\/pdfaid:part>/i) ||
    raw.match(/pdfaid:part\s*=\s*["'](\d+)["']/i);

  const hasTitleEntry =
    /\/Title\s*\([^)]{2,}\)/.test(raw) ||
    /\/Title\s*<[0-9A-Fa-f]{8,}>/.test(raw) ||
    /<dc:title>[\s\S]{1,400}?<\/dc:title>/i.test(raw);

  const hasOutlines = /\/Outlines\s+\d+\s+\d+\s+R/.test(raw);
  const pageMatches = raw.match(/\/Type\s*\/Page\b(?!s)/g);
  const estimatedPages = pageMatches ? pageMatches.length : 1;

  // Semantic Tag inventory (Headings, Tables, Lists, Figures, Alt Text, TabOrder)
  const headingTags = (raw.match(/\/H[1-6]\b/g) || []).length;
  const tableTags = (raw.match(/\/Table\b/g) || []).length;
  const tableHeaderTags = (raw.match(/\/TH\b/g) || []).length;
  const figureTags = (raw.match(/\/Figure\b/g) || []).length;
  const altAttributes = (raw.match(/\/Alt\s*(\(|<)/g) || []).length;
  const tabOrderStructure = /\/Tabs\s*\/S\b/.test(raw);
  const toUnicodeMaps = (raw.match(/\/ToUnicode\b/g) || []).length;
  const fontCount = (raw.match(/\/Type\s*\/Font\b/g) || []).length;

  const checkpoints = [
    {
      code: "EN 301 549 §10.1.3.1 / Matterhorn 01-001",
      title: "Logical Structure Tree (/StructTreeRoot & /Marked true)",
      passed: hasStructTreeRoot && hasMarkedTrue,
      severity: "critical",
      detail:
        hasStructTreeRoot && hasMarkedTrue
          ? "Tagged PDF structure tree and MarkInfo dictionary present."
          : "Untagged PDF stream: screen readers cannot deterministically traverse reading order.",
    },
    {
      code: "EN 301 549 §10.3.1.1 / Matterhorn 11-001",
      title: "Natural Language Declaration (/Lang BCP-47)",
      passed: Boolean(detectedLang),
      severity: "critical",
      detail: detectedLang
        ? `Catalog language declared as '${detectedLang}'.`
        : "Missing primary /Lang tag in Document Catalog (required by RD 1112/2018 & RGAA 4.1).",
    },
    {
      code: "EN 301 549 §10.2.4.2 / Matterhorn 06-002 & 07-001",
      title: "Document Title & ViewerPreferences (/DisplayDocTitle true)",
      passed: hasTitleEntry && hasDisplayDocTitle,
      severity: "major",
      detail:
        hasTitleEntry && hasDisplayDocTitle
          ? "Document metadata title and DisplayDocTitle=true verified."
          : `Title present: ${hasTitleEntry ? "yes" : "no"}; DisplayDocTitle=true: ${hasDisplayDocTitle ? "yes" : "no"}.`,
    },
    {
      code: "ISO 14289-1 §5 / Matterhorn 06-001",
      title: "XMP Metadata Stream & pdfuaid:part Identification",
      passed: hasXmpMetadata && Boolean(pdfUaPartMatch),
      severity: "major",
      detail: pdfUaPartMatch
        ? `XMP packet declares PDF/UA-${pdfUaPartMatch[1]} conformance.`
        : hasXmpMetadata
        ? "XMP metadata stream found, but pdfuaid:part conformance flag is absent."
        : "No XMP /Metadata packet found in catalog.",
    },
    {
      code: "EN 301 549 §10.2.4.6 / Matterhorn 14-001",
      title: "Semantic Heading Hierarchy (/H1../H6) & Bookmarks",
      passed: headingTags > 0 && (estimatedPages < 4 || hasOutlines),
      severity: "major",
      detail: `Detected ${headingTags} heading structure references; document outlines: ${hasOutlines ? "present" : "absent"} (${estimatedPages} page(s)).`,
    },
    {
      code: "EN 301 549 §10.1.3.1 / Matterhorn 15-001",
      title: "Accessible Data Tables (/Table with /TH Header Cells)",
      passed: tableTags === 0 || tableHeaderTags > 0,
      severity: "major",
      detail:
        tableTags === 0
          ? "No /Table elements detected (or tables are untagged vector lines)."
          : `Detected ${tableTags} /Table tag(s) and ${tableHeaderTags} /TH header cell tag(s).`,
    },
    {
      code: "EN 301 549 §10.1.1.1 / Matterhorn 13-004",
      title: "Non-Text Figures Alternative Descriptions (/Figure -> /Alt)",
      passed: figureTags === 0 || altAttributes >= figureTags,
      severity: "major",
      detail:
        figureTags === 0
          ? "No tagged /Figure elements requiring /Alt."
          : `Detected ${figureTags} /Figure tag(s) and ${altAttributes} /Alt text entries.`,
    },
    {
      code: "EN 301 549 §10.2.4.3 / ISO 14289-1 §7.18.3",
      title: "Page Tab Order Follows Structure (/Tabs /S) & Unicode Font Mapping",
      passed: (tabOrderStructure || estimatedPages === 1) && (fontCount === 0 || toUnicodeMaps > 0),
      severity: "minor",
      detail: `/Tabs /S: ${tabOrderStructure ? "yes" : "no"}; /ToUnicode maps: ${toUnicodeMaps} across ${fontCount} font descriptor(s).`,
    },
  ];

  // Weighted EN 301 549 Readiness Score (0..100)
  const weights = { critical: 22, major: 11, minor: 12 };
  let earned = 0;
  let total = 0;
  for (const cp of checkpoints) {
    const w = weights[cp.severity] || 10;
    total += w;
    if (cp.passed) earned += w;
  }
  const score = Math.round((earned / total) * 100);

  let status = "Non-Compliant (Untagged / Scan)";
  if (score >= 90 && hasStructTreeRoot && detectedLang) {
    status = "Compliant (EN 301 549 / PDF/UA Ready)";
  } else if (score >= 55 && hasStructTreeRoot) {
    status = "Partially Compliant (Remediation Needed)";
  }

  return {
    fileName,
    byteLength: bytes.length,
    pdfVersion,
    estimatedPages,
    isLinearized,
    isEncrypted,
    detectedLang,
    pdfUaPart: pdfUaPartMatch ? `PDF/UA-${pdfUaPartMatch[1]}` : null,
    pdfAPart: pdfAPartMatch ? `PDF/A-${pdfAPartMatch[1]}` : null,
    score,
    status,
    tagInventory: {
      headings: headingTags,
      tables: tableTags,
      tableHeaders: tableHeaderTags,
      figures: figureTags,
      altTexts: altAttributes,
      toUnicodeMaps,
      fonts: fontCount,
    },
    checkpoints,
  };
}
