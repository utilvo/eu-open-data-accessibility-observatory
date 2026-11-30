#!/usr/bin/env node
// SPDX-License-Identifier: MIT
/**
 * @file cli.js
 * @description Command-line interface for auditing national open-data catalog snapshots,
 * public-sector PDF gazettes (EN 301 549 Clause 10 / ISO 14289-1), and CSV/JSON-stat files.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  evaluateDatasetQuality,
  aggregatePublisherBenchmarks,
} from "./auditors/dcatQualityScorer.js";
import { auditGovernmentPdfBytes } from "./auditors/pdfUaGovAuditor.js";
import { auditOpenTabularText } from "./auditors/tabularSchemaAuditor.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DEFAULT_SNAPSHOT = path.resolve(__dirname, "..", "data", "official-catalog-snapshot.json");

function printUsage() {
  console.log(`
Open-Data & Public Document Accessibility Observatory CLI (v1.0.0)
Standards: DCAT-AP v3.0 | EN 301 549 v3.2.1 | ISO 14289-1 (PDF/UA-1) | RD 1112/2018 | RGAA 4.1

Usage:
  observatory summary [--portal datos.gob.es|data.gouv.fr|data.europa.eu|dane.gov.pl] [--json]
  observatory audit-pdf <path-to-public-document.pdf> [--json]
  observatory audit-tabular <path-to-dataset.csv|json> [--json]
`);
}

function runSummary(args) {
  const portalIdx = args.indexOf("--portal");
  const portalFilter = portalIdx !== -1 ? args[portalIdx + 1] : null;
  const asJson = args.includes("--json");

  const raw = JSON.parse(fs.readFileSync(DEFAULT_SNAPSHOT, "utf8"));
  let datasets = raw.datasets || [];
  if (portalFilter) {
    datasets = datasets.filter((d) => d.portal === portalFilter);
  }

  const evaluated = datasets.map((d) => ({ ...d, quality: evaluateDatasetQuality(d) }));
  const benchmarks = aggregatePublisherBenchmarks(evaluated);

  const avgDcat =
    evaluated.length > 0
      ? Math.round((evaluated.reduce((s, d) => s + d.quality.dcatScore, 0) / evaluated.length) * 10) / 10
      : 0;
  const machineReadablePct =
    evaluated.length > 0
      ? Math.round((evaluated.filter((d) => d.quality.hasMachineReadable).length / evaluated.length) * 100)
      : 0;

  if (asJson) {
    console.log(
      JSON.stringify(
        {
          totalDatasets: evaluated.length,
          avgDcatScore: avgDcat,
          machineReadablePct,
          topPublishers: benchmarks.slice(0, 10),
        },
        null,
        2
      )
    );
    return;
  }

  console.log(`=== Sovereign Open-Data Catalog Audit (${portalFilter || "All Portals"}) ===`);
  console.log(`Total Verified Official Datasets : ${evaluated.length}`);
  console.log(`Mean DCAT-AP v3 Quality Score    : ${avgDcat} / 100`);
  console.log(`Machine-Readable (3★+ Formats)   : ${machineReadablePct}%`);
  console.log(`\nTop Public Administration Publishers:`);
  for (const b of benchmarks.slice(0, 8)) {
    console.log(
      `  [${b.country}] ${b.publisher.padEnd(52).slice(0, 52)} | Datasets: ${String(b.datasetCount).padStart(2)} | DCAT: ${String(b.avgDcatScore).padStart(5)} | ★ ${b.avgFiveStar}`
    );
  }
}

function runAuditPdf(args) {
  const target = args.find((a) => !a.startsWith("--"));
  if (!target) {
    console.error("Error: missing PDF file path.");
    process.exit(1);
  }
  const bytes = new Uint8Array(fs.readFileSync(path.resolve(target)));
  const report = auditGovernmentPdfBytes(bytes, path.basename(target));
  if (args.includes("--json")) {
    console.log(JSON.stringify(report, null, 2));
    return;
  }
  console.log(`=== EN 301 549 Clause 10 / ISO 14289-1 Audit: ${report.fileName} ===`);
  console.log(`PDF Version: ${report.pdfVersion} | Pages: ${report.estimatedPages} | Lang: ${report.detectedLang || "MISSING"}`);
  console.log(`Score: ${report.score}/100 | Status: ${report.status}`);
  for (const cp of report.checkpoints) {
    console.log(`  [${cp.passed ? "PASS" : "FAIL"}] ${cp.code}: ${cp.title} -> ${cp.detail}`);
  }
}

function runAuditTabular(args) {
  const target = args.find((a) => !a.startsWith("--"));
  if (!target) {
    console.error("Error: missing CSV/JSON file path.");
    process.exit(1);
  }
  const text = fs.readFileSync(path.resolve(target), "utf8");
  const report = auditOpenTabularText(text, path.basename(target));
  if (args.includes("--json")) {
    console.log(JSON.stringify(report, null, 2));
    return;
  }
  console.log(`=== Open Tabular Schema Audit: ${report.fileName} ===`);
  console.log(`Format: ${report.format} (${report.fiveStar}★) | Score: ${report.score}/100`);
  console.log(`Rows/Observations: ${report.rowCount} | Columns/Dimensions: ${report.columnCount}`);
  for (const c of report.checks) {
    console.log(`  [${c.passed ? "PASS" : "FAIL"}] ${c.code}: ${c.title} -> ${c.detail}`);
  }
}

const [, , cmd, ...rest] = process.argv;
if (cmd === "summary") runSummary(rest);
else if (cmd === "audit-pdf") runAuditPdf(rest);
else if (cmd === "audit-tabular") runAuditTabular(rest);
else printUsage();
