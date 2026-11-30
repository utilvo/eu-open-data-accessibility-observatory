// SPDX-License-Identifier: MIT
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import {
  normalizeFormatToken,
  computeFiveStarRating,
  evaluateDatasetQuality,
  aggregatePublisherBenchmarks,
} from "../src/auditors/dcatQualityScorer.js";
import { auditGovernmentPdfBytes } from "../src/auditors/pdfUaGovAuditor.js";
import {
  detectCsvDelimiter,
  parseCsvRow,
  auditOpenTabularText,
} from "../src/auditors/tabularSchemaAuditor.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SNAPSHOT_PATH = path.resolve(__dirname, "..", "data", "official-catalog-snapshot.json");

test("5-Star Open Data format normalization & scoring", () => {
  assert.equal(normalizeFormatToken("text/csv"), "csv");
  assert.equal(normalizeFormatToken("application/ld+json"), "json-ld");
  assert.equal(normalizeFormatToken("application/vnd.ms-excel"), "xls");
  assert.equal(computeFiveStarRating(["pdf"]), 1);
  assert.equal(computeFiveStarRating(["xls", "pdf"]), 2);
  assert.equal(computeFiveStarRating(["csv", "pdf"]), 3);
  assert.equal(computeFiveStarRating(["json-stat"]), 4);
  assert.equal(computeFiveStarRating(["rdf+xml", "csv"]), 5);
});

test("DCAT-AP v3 dataset quality evaluation detects PDF-only lock-in vs open formats", () => {
  const pdfOnly = evaluateDatasetQuality({
    title: "Boletín Municipal Escaneado",
    description: "Publicación histórica de decretos municipales únicamente en formato PDF sin tablas estructuradas.",
    publisher: "Ayuntamiento Demo",
    license: "CC-BY-4.0",
    modified: "2026-05-01",
    keywords: ["boletin"],
    formats: ["application/pdf"],
  });
  assert.equal(pdfOnly.fiveStar, 1);
  assert.equal(pdfOnly.pdfOnlyLockIn, true);
  assert.equal(pdfOnly.hasMachineReadable, false);

  const openDataset = evaluateDatasetQuality({
    title: "Observatorio de Accesibilidad Web RD 1112/2018",
    description: "Indicadores oficiales de cumplimiento de accesibilidad digital en los portales de la Administración General del Estado.",
    publisher: "Ministerio para la Transformación Digital",
    license: "https://datos.gob.es/avisolegal",
    modified: "2026-10-12",
    keywords: ["accesibilidad", "rd-1112-2018"],
    formats: ["csv", "json-ld", "pdf"],
  });
  assert.equal(openDataset.fiveStar, 5);
  assert.equal(openDataset.pdfOnlyLockIn, false);
  assert.equal(openDataset.hasMachineReadable, true);
  assert.ok(openDataset.dcatScore >= 95);
});

test("EN 301 549 Clause 10 / ISO 14289-1 PDF/UA binary inspector distinguishes tagged vs untagged PDFs", () => {
  const encoder = new TextEncoder();
  const compliantPdf = encoder.encode(`%PDF-1.7
1 0 obj << /Type /Catalog /Pages 2 0 R /Lang (es-ES) /MarkInfo << /Marked true >> /StructTreeRoot 5 0 R /ViewerPreferences << /DisplayDocTitle true >> /Metadata 6 0 R >> endobj
2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj
3 0 obj << /Type /Page /Parent 2 0 R /Tabs /S >> endobj
4 0 obj << /Type /Font /ToUnicode 8 0 R >> endobj
5 0 obj << /Type /StructTreeRoot /K << /S /H1 >> << /S /Table >> << /S /TH >> >> endobj
6 0 obj << /Type /Metadata >> stream
<?xpacket begin="" id="W5M0MpCehiHzreSzNTczkc9d"?><dc:title>Informe Accesible</dc:title><pdfuaid:part>1</pdfuaid:part><?xpacket end="w"?>
endstream endobj
%%EOF`);

  const passReport = auditGovernmentPdfBytes(compliantPdf, "boe-accessible.pdf");
  assert.equal(passReport.score, 100);
  assert.equal(passReport.detectedLang, "es-ES");
  assert.equal(passReport.pdfUaPart, "PDF/UA-1");

  const untaggedPdf = encoder.encode(`%PDF-1.4
1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj
2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj
3 0 obj << /Type /Page /Parent 2 0 R >> endobj
5 0 obj << /Type /Font >> endobj
%%EOF`);

  const failReport = auditGovernmentPdfBytes(untaggedPdf, "scan.pdf");
  assert.ok(failReport.score < 40);
  assert.equal(failReport.detectedLang, null);
});

test("Open Tabular Schema Auditor validates European semicolon CSVs and JSON-stat v2.0 cubes", () => {
  const csv = "organismo;fecha;tasa_conformidad\n\"Ministerio Digital\";2026-09-01;93.5\n\"INE\";2026-09-01;97.1";
  assert.equal(detectCsvDelimiter(csv.split("\n")[0]), ";");
  assert.deepEqual(parseCsvRow('"Ministerio; Digital";2026-09-01;93.5', ";"), [
    "Ministerio; Digital",
    "2026-09-01",
    "93.5",
  ]);
  const csvReport = auditOpenTabularText(csv, "indicadores.csv");
  assert.equal(csvReport.validSyntax, true);
  assert.equal(csvReport.score, 100);

  const jsonStat = JSON.stringify({
    version: "2.0",
    class: "dataset",
    label: "INE Accessibility Series",
    id: ["sector", "year"],
    size: [2, 2],
    dimension: { sector: {}, year: {} },
    value: [85.1, 88.4, 79.2, 83.0],
  });
  const cubeReport = auditOpenTabularText(jsonStat, "cube.json");
  assert.equal(cubeReport.fiveStar, 4);
  assert.equal(cubeReport.score, 100);
});

test("Official harvested catalog snapshot contains verified ES, FR, CH, EU, and PL datasets", () => {
  const snapshot = JSON.parse(fs.readFileSync(SNAPSHOT_PATH, "utf8"));
  assert.ok(snapshot.totalDatasets >= 55, "Expected at least 55 verified official datasets");
  const portals = new Set(snapshot.datasets.map((d) => d.portal));
  assert.ok(portals.has("datos.gob.es"));
  assert.ok(portals.has("data.gouv.fr"));
  assert.ok(portals.has("opendata.swiss"));
  assert.ok(portals.has("data.europa.eu"));
  assert.ok(portals.has("dane.gov.pl"));

  const evaluated = snapshot.datasets.map((d) => ({ ...d, quality: evaluateDatasetQuality(d) }));
  const benchmarks = aggregatePublisherBenchmarks(evaluated);
  assert.ok(benchmarks.length >= 10);
});
