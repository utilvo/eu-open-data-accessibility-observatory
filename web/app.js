// SPDX-License-Identifier: MIT
/**
 * @file app.js
 * @description Interactive client controller for the European Public-Sector Open-Data
 * & Document Accessibility Observatory.
 */

import { OFFICIAL_CATALOG_SNAPSHOT } from "./data/official-catalog-snapshot.js";
import { I18N } from "./i18n.js";
import {
  evaluateDatasetQuality,
  aggregatePublisherBenchmarks,
} from "../src/auditors/dcatQualityScorer.js";
import { auditGovernmentPdfBytes } from "../src/auditors/pdfUaGovAuditor.js";
import { auditOpenTabularText } from "../src/auditors/tabularSchemaAuditor.js";
import {
  searchDatosGobEs,
  searchDataGouvFr,
  searchDataEuropaEu,
  searchOpendataSwiss,
} from "../src/connectors/livePortalClient.js";

const urlParams = new URLSearchParams(window.location.search);
const initialLang = ["es", "fr", "en", "pl"].includes(urlParams.get("lang"))
  ? urlParams.get("lang")
  : (navigator.language || "es").slice(0, 2).toLowerCase() === "fr"
  ? "fr"
  : (navigator.language || "es").slice(0, 2).toLowerCase() === "pl"
  ? "pl"
  : (navigator.language || "es").slice(0, 2).toLowerCase() === "es"
  ? "es"
  : "es"; // Default institutional Spanish for datos.gob.es / Iniciativa Aporta

const state = {
  lang: initialLang,
  activeTab: "catalog",
  datasets: OFFICIAL_CATALOG_SNAPSHOT.datasets.map((d) => ({
    ...d,
    quality: evaluateDatasetQuality(d),
  })),
  portalFilter: urlParams.get("portal") || "all",
  formatFilter: "all",
  starsFilter: "all",
  searchQuery: "",
  liveStatus: "",
};

function t(key) {
  return (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function getFilteredDatasets() {
  return state.datasets.filter((d) => {
    if (state.portalFilter !== "all" && d.portal !== state.portalFilter) return false;
    if (state.formatFilter !== "all" && !d.quality.normalizedFormats.includes(state.formatFilter)) return false;
    if (state.starsFilter !== "all" && String(d.quality.fiveStar) !== state.starsFilter) return false;
    if (state.searchQuery) {
      const q = state.searchQuery.toLowerCase();
      const hay = `${d.title} ${d.publisher} ${d.description} ${(d.keywords || []).join(" ")}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

function applyTranslations() {
  document.documentElement.lang = state.lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    el.textContent = t(key);
  });
  const searchInput = document.getElementById("search-input");
  if (searchInput) searchInput.placeholder = t("searchPlaceholder");

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.lang === state.lang));
  });
}

function renderKpisAndCharts(filtered) {
  const total = filtered.length;
  const avgDcat =
    total > 0
      ? Math.round((filtered.reduce((s, d) => s + d.quality.dcatScore, 0) / total) * 10) / 10
      : 0;
  const machineCount = filtered.filter((d) => d.quality.hasMachineReadable).length;
  const machinePct = total > 0 ? Math.round((machineCount / total) * 100) : 0;
  const pdfCount = filtered.filter((d) => d.quality.hasPdf).length;

  document.getElementById("kpi-datasets").textContent = String(total);
  document.getElementById("kpi-dcat").textContent = `${avgDcat} / 100`;
  document.getElementById("kpi-machine").textContent = `${machinePct}%`;
  document.getElementById("kpi-pdf").textContent = `${pdfCount} (${total > 0 ? Math.round((pdfCount / total) * 100) : 0}%)`;

  // 5-Star bar chart
  const starCounts = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: filtered.filter((d) => d.quality.fiveStar === star).length,
  }));
  const starContainer = document.getElementById("chart-stars");
  starContainer.innerHTML = starCounts
    .map(({ star, count }) => {
      const pct = total > 0 ? Math.round((count / total) * 100) : 0;
      return `
        <div class="bar-row">
          <span class="bar-label">${"★".repeat(star)}${"☆".repeat(5 - star)} (${star}★)</span>
          <div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div>
          <span class="bar-count">${count} (${pct}%)</span>
        </div>`;
    })
    .join("");

  // Portal coverage bar chart
  const portals = ["datos.gob.es", "data.gouv.fr", "opendata.swiss", "data.europa.eu", "dane.gov.pl"];
  const portalContainer = document.getElementById("chart-portals");
  portalContainer.innerHTML = portals
    .map((p) => {
      const count = filtered.filter((d) => d.portal === p).length;
      const pct = total > 0 ? Math.round((count / total) * 100) : 0;
      return `
        <div class="bar-row">
          <span class="bar-label">${escapeHtml(p)}</span>
          <div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div>
          <span class="bar-count">${count} (${pct}%)</span>
        </div>`;
    })
    .join("");
}

function renderCatalogTable(filtered) {
  const tbody = document.getElementById("catalog-tbody");
  if (!filtered.length) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;padding:24px;">0 datasets match current filters.</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered
    .map((d) => {
      const q = d.quality;
      const fmtHtml = q.normalizedFormats
        .map((f) => {
          const cls = f === "pdf" ? "fmt-pdf" : ["csv", "json", "json-stat", "json-ld", "rdf", "xml", "geojson", "ods", "parquet"].includes(f) ? "fmt-open" : "";
          return `<span class="fmt-tag ${cls}">${escapeHtml(f)}</span>`;
        })
        .join("");

      let riskHtml = `<span class="badge-status status-pass">${escapeHtml(t("clause10Open"))}</span>`;
      if (q.pdfOnlyLockIn) {
        riskHtml = `<span class="badge-status status-fail">${escapeHtml(t("clause10PdfOnly"))}</span>`;
      } else if (q.hasPdf) {
        riskHtml = `<span class="badge-status status-warn">${escapeHtml(t("clause10Hybrid"))}</span>`;
      }

      const scoreCls = q.dcatScore >= 80 ? "status-pass" : q.dcatScore >= 60 ? "status-warn" : "status-fail";

      return `
        <tr>
          <td>
            <div><span class="portal-pill">${escapeHtml(d.country)} · ${escapeHtml(d.portal)}</span></div>
            <strong style="display:block;margin:4px 0;">${escapeHtml(d.title)}</strong>
            <div style="font-size:12.5px;color:#475467;margin-bottom:4px;">${escapeHtml((d.description || "").slice(0, 160))}${d.description && d.description.length > 160 ? "…" : ""}</div>
            <a href="${escapeHtml(d.sourceUrl)}" target="_blank" rel="noopener noreferrer" style="font-size:12.5px;font-weight:600;color:#003399;">
              ${escapeHtml(t("viewOfficialSource"))} ${escapeHtml(d.portal)} ↗
            </a>
          </td>
          <td><strong>${escapeHtml(d.publisher)}</strong><div style="font-size:12px;color:#475467;margin-top:3px;">${escapeHtml(d.modified || d.issued || "")}</div></td>
          <td>${fmtHtml}</td>
          <td><span class="stars" aria-label="${q.fiveStar} stars">${"★".repeat(q.fiveStar)}${"☆".repeat(5 - q.fiveStar)}</span></td>
          <td><span class="badge-status ${scoreCls}">${q.dcatScore}/100 (${q.grade})</span></td>
          <td>${riskHtml}</td>
        </tr>`;
    })
    .join("");
}

function renderPublisherTable(filtered) {
  const benchmarks = aggregatePublisherBenchmarks(filtered);
  const tbody = document.getElementById("publishers-tbody");
  tbody.innerHTML = benchmarks
    .map((b) => {
      const cls = b.avgDcatScore >= 80 ? "status-pass" : b.avgDcatScore >= 65 ? "status-warn" : "status-fail";
      return `
        <tr>
          <td><strong>${escapeHtml(b.publisher)}</strong></td>
          <td><span class="portal-pill">${escapeHtml(b.country)} · ${escapeHtml(b.portal)}</span></td>
          <td><strong>${b.datasetCount}</strong> (${b.totalDistributions} dist.)</td>
          <td><span class="badge-status ${cls}">${b.avgDcatScore} / 100</span></td>
          <td><span class="stars">${b.avgFiveStar} ★</span></td>
          <td>${b.machineReadablePct}%</td>
          <td>${b.pdfLockInPct}%</td>
        </tr>`;
    })
    .join("");
}

function refreshView() {
  applyTranslations();
  const filtered = getFilteredDatasets();
  renderKpisAndCharts(filtered);
  renderCatalogTable(filtered);
  renderPublisherTable(filtered);
}

// --- Live Portal REST Query ---
async function handleLivePortalQuery() {
  const input = document.getElementById("live-query-input");
  const statusEl = document.getElementById("live-query-status");
  const kw = (input.value || "accesibilidad").trim();
  const targetPortal = state.portalFilter === "all" ? "datos.gob.es" : state.portalFilter;

  statusEl.textContent = `Querying ${targetPortal} REST API...`;
  try {
    let fetched = [];
    if (targetPortal === "datos.gob.es") {
      fetched = await searchDatosGobEs(kw, 12);
    } else if (targetPortal === "data.gouv.fr") {
      fetched = await searchDataGouvFr(kw, 12);
    } else if (targetPortal === "opendata.swiss") {
      fetched = await searchOpendataSwiss(kw, 12);
    } else {
      fetched = await searchDataEuropaEu(kw, 12);
    }
    const existingIds = new Set(state.datasets.map((d) => d.id));
    let added = 0;
    for (const item of fetched) {
      if (!existingIds.has(item.id)) {
        state.datasets.unshift({ ...item, quality: evaluateDatasetQuality(item) });
        existingIds.add(item.id);
        added++;
      }
    }
    statusEl.textContent = `${targetPortal}: ${fetched.length} official records retrieved (${added} new added to table).`;
    refreshView();
  } catch (err) {
    statusEl.textContent = `Live API notice (${targetPortal}): ${err.message}. Displaying verified snapshot (${state.datasets.length} datasets).`;
  }
}

// --- Derived Dataset Exporters (CSV & DCAT JSON-LD) ---
function downloadBlob(content, filename, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function exportDerivedCsv() {
  const filtered = getFilteredDatasets();
  const header = [
    "id",
    "portal",
    "country",
    "publisher",
    "title",
    "formats",
    "five_star_rating",
    "dcat_ap_score",
    "en301549_pdf_clause10",
    "official_source_url",
  ];
  const rows = filtered.map((d) =>
    [
      d.id,
      d.portal,
      d.country,
      d.publisher,
      d.title,
      d.quality.normalizedFormats.join("|"),
      d.quality.fiveStar,
      d.quality.dcatScore,
      d.quality.hasPdf ? "true" : "false",
      d.sourceUrl,
    ]
      .map((v) => `"${String(v || "").replace(/"/g, '""')}"`)
      .join(",")
  );
  downloadBlob([header.join(","), ...rows].join("\n"), "eu-open-data-accessibility-benchmark.csv", "text/csv;charset=utf-8");
}

function exportDerivedJsonLd() {
  const filtered = getFilteredDatasets();
  const graph = {
    "@context": {
      dcat: "http://www.w3.org/ns/dcat#",
      dct: "http://purl.org/dc/terms/",
      dqv: "http://www.w3.org/ns/dqv#",
    },
    "@type": "dcat:Catalog",
    "dct:title": "European Public-Sector Open-Data & Document Accessibility Observatory Derived Benchmark",
    "dct:license": "https://creativecommons.org/licenses/by/4.0/",
    "dcat:dataset": filtered.map((d) => ({
      "@type": "dcat:Dataset",
      "@id": d.sourceUrl,
      "dct:identifier": d.id,
      "dct:title": d.title,
      "dct:publisher": d.publisher,
      "dqv:hasQualityMeasurement": [
        { "dqv:isMeasurementOf": "dcatApCompleteness", "dqv:value": d.quality.dcatScore },
        { "dqv:isMeasurementOf": "fiveStarOpenData", "dqv:value": d.quality.fiveStar },
      ],
    })),
  };
  downloadBlob(JSON.stringify(graph, null, 2), "eu-open-data-observatory-dcat.jsonld", "application/ld+json;charset=utf-8");
}

// --- Client-Side EN 301 549 PDF/UA & Open Tabular Inspector ---
function renderPdfAuditReport(report) {
  const container = document.getElementById("audit-output");
  const cls = report.score >= 85 ? "status-pass" : report.score >= 55 ? "status-warn" : "status-fail";
  container.hidden = false;
  container.innerHTML = `
    <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">
      <div>
        <h3 style="margin:0;">${escapeHtml(report.fileName)} (PDF ${escapeHtml(report.pdfVersion)} · ${report.estimatedPages} pág.)</h3>
        <div style="font-size:13px;color:#475467;margin-top:4px;">
          Idioma /Lang: <strong>${escapeHtml(report.detectedLang || "No declarado")}</strong> ·
          Estándar XMP: <strong>${escapeHtml(report.pdfUaPart || "Sin bandera pdfuaid")}</strong> ·
          Tamaño: ${(report.byteLength / 1024).toFixed(1)} KB
        </div>
      </div>
      <div>
        <span class="badge-status ${cls}" style="font-size:14px;padding:6px 12px;">
          EN 301 549 §10 Score: ${report.score}/100 · ${escapeHtml(report.status)}
        </span>
      </div>
    </div>
    <ul class="checkpoint-list">
      ${report.checkpoints
        .map(
          (cp) => `
        <li class="checkpoint-item">
          <div>
            <strong>${escapeHtml(cp.code)} — ${escapeHtml(cp.title)}</strong>
            <div style="font-size:13px;color:#475467;">${escapeHtml(cp.detail)}</div>
          </div>
          <span class="badge-status ${cp.passed ? "status-pass" : "status-fail"}">${cp.passed ? "PASS" : "FAIL"}</span>
        </li>`
        )
        .join("")}
    </ul>`;
}

function renderTabularAuditReport(report) {
  const container = document.getElementById("audit-output");
  const cls = report.score >= 80 ? "status-pass" : report.score >= 50 ? "status-warn" : "status-fail";
  container.hidden = false;
  container.innerHTML = `
    <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">
      <div>
        <h3 style="margin:0;">${escapeHtml(report.fileName)} — ${escapeHtml(report.format)}</h3>
        <div style="font-size:13px;color:#475467;margin-top:4px;">
          Filas / Celdas: <strong>${report.rowCount || 0}</strong> ·
          Columnas / Dimensiones: <strong>${report.columnCount || 0}</strong> (${escapeHtml((report.columns || []).slice(0, 6).join(", "))})
        </div>
      </div>
      <div>
        <span class="badge-status ${cls}" style="font-size:14px;padding:6px 12px;">
          ${"★".repeat(report.fiveStar || 1)} · Interoperabilidad: ${report.score}/100
        </span>
      </div>
    </div>
    <ul class="checkpoint-list">
      ${(report.checks || [])
        .map(
          (c) => `
        <li class="checkpoint-item">
          <div>
            <strong>${escapeHtml(c.code)} — ${escapeHtml(c.title)}</strong>
            <div style="font-size:13px;color:#475467;">${escapeHtml(c.detail)}</div>
          </div>
          <span class="badge-status ${c.passed ? "status-pass" : "status-fail"}">${c.passed ? "PASS" : "FAIL"}</span>
        </li>`
        )
        .join("")}
    </ul>`;
}

async function handleLocalFile(file) {
  if (!file) return;
  const lower = file.name.toLowerCase();
  if (lower.endsWith(".pdf")) {
    const buf = new Uint8Array(await file.arrayBuffer());
    renderPdfAuditReport(auditGovernmentPdfBytes(buf, file.name));
  } else {
    const text = await file.text();
    renderTabularAuditReport(auditOpenTabularText(text, file.name));
  }
}

function buildSyntheticPdfBytes(compliant) {
  const content = compliant
    ? `%PDF-1.7
1 0 obj << /Type /Catalog /Pages 2 0 R /Lang (es-ES) /MarkInfo << /Marked true >> /StructTreeRoot 5 0 R /ViewerPreferences << /DisplayDocTitle true >> /Metadata 6 0 R /Outlines 7 0 R >> endobj
2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj
3 0 obj << /Type /Page /Parent 2 0 R /Tabs /S >> endobj
4 0 obj << /Type /Font /ToUnicode 8 0 R >> endobj
5 0 obj << /Type /StructTreeRoot /K << /S /H1 >> << /S /Table >> << /S /TH >> >> endobj
6 0 obj << /Type /Metadata >> stream
<?xpacket begin="ï»¿" id="W5M0MpCehiHzreSzNTczkc9d"?>
<dc:title>Resolucion Oficial de Accesibilidad RD 1112/2018</dc:title>
<pdfuaid:part>1</pdfuaid:part>
<?xpacket end="w"?>
endstream endobj
%%EOF`
    : `%PDF-1.4
1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj
2 0 obj << /Type /Pages /Kids [3 0 R 4 0 R] /Count 2 >> endobj
3 0 obj << /Type /Page /Parent 2 0 R >> endobj
4 0 obj << /Type /Page /Parent 2 0 R >> endobj
5 0 obj << /Type /Font >> endobj
%%EOF`;
  return new TextEncoder().encode(content);
}

function wireEvents() {
  // Language switcher
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.lang = btn.dataset.lang;
      const url = new URL(window.location.href);
      url.searchParams.set("lang", state.lang);
      window.history.replaceState({}, "", url);
      refreshView();
    });
  });

  // Tabs
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.tab;
      state.activeTab = target;
      document.querySelectorAll(".tab-btn").forEach((b) => b.setAttribute("aria-selected", String(b === btn)));
      document.querySelectorAll(".tab-panel").forEach((p) => {
        p.hidden = p.id !== `panel-${target}`;
      });
    });
  });

  // Filters
  document.getElementById("filter-portal").value = state.portalFilter;
  document.getElementById("filter-portal").addEventListener("change", (e) => {
    state.portalFilter = e.target.value;
    refreshView();
  });
  document.getElementById("filter-format").addEventListener("change", (e) => {
    state.formatFilter = e.target.value;
    refreshView();
  });
  document.getElementById("filter-stars").addEventListener("change", (e) => {
    state.starsFilter = e.target.value;
    refreshView();
  });
  document.getElementById("search-input").addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    refreshView();
  });

  // Live API & Exporters
  document.getElementById("btn-live-query").addEventListener("click", handleLivePortalQuery);
  document.getElementById("btn-export-csv").addEventListener("click", exportDerivedCsv);
  document.getElementById("btn-export-jsonld").addEventListener("click", exportDerivedJsonLd);

  // Local Auditor file input & drag-drop
  const fileInput = document.getElementById("auditor-file-input");
  const dropzone = document.getElementById("auditor-dropzone");
  document.getElementById("btn-select-file").addEventListener("click", () => fileInput.click());
  fileInput.addEventListener("change", (e) => handleLocalFile(e.target.files[0]));

  dropzone.addEventListener("dragover", (e) => {
    e.preventDefault();
    dropzone.classList.add("dragover");
  });
  dropzone.addEventListener("dragleave", () => dropzone.classList.remove("dragover"));
  dropzone.addEventListener("drop", (e) => {
    e.preventDefault();
    dropzone.classList.remove("dragover");
    if (e.dataTransfer.files && e.dataTransfer.files[0]) handleLocalFile(e.dataTransfer.files[0]);
  });

  // Reference fixtures
  document.getElementById("sample-pdf-pass").addEventListener("click", () => {
    renderPdfAuditReport(
      auditGovernmentPdfBytes(buildSyntheticPdfBytes(true), "BOE-A-2026-Resolucion-RD1112-Conforme-PDFUA1.pdf")
    );
  });
  document.getElementById("sample-pdf-fail").addEventListener("click", () => {
    renderPdfAuditReport(
      auditGovernmentPdfBytes(buildSyntheticPdfBytes(false), "Decreto-Municipal-Escaneado-Sin-Etiquetas.pdf")
    );
  });
  document.getElementById("sample-csv-pass").addEventListener("click", () => {
    const csv = [
      "codigo_organismo;ministerio;fecha_auditoria;sitios_evaluados;conformidad_rd1112_pct;formato_abierto",
      "E05024401;Ministerio para la Transformación Digital;2026-09-15;142;91.4;CSV",
      "E00003901;Instituto Nacional de Estadística (INE);2026-09-15;68;96.2;JSON-stat",
      "E04921401;Agencia Estatal Boletín Oficial del Estado (BOE);2026-09-15;24;94.8;XML",
      "L01280796;Ayuntamiento de Madrid;2026-09-15;89;88.5;CSV",
    ].join("\n");
    renderTabularAuditReport(auditOpenTabularText(csv, "observatorio-accesibilidad-age-2026.csv"));
  });
  document.getElementById("sample-jsonstat").addEventListener("click", () => {
    const cube = JSON.stringify({
      version: "2.0",
      class: "dataset",
      label: "Indicadores de Accesibilidad Digital en Administraciones Públicas (INE / Eurostat)",
      updated: "2026-10-01",
      id: ["administracion", "periodo", "indicador"],
      size: [3, 2, 1],
      dimension: {
        administracion: { label: "Nivel administrativo", category: { index: ["AGE", "CCAA", "EELL"] } },
        periodo: { label: "Año", category: { index: ["2025", "2026"] } },
        indicador: { label: "Tasa de cumplimiento EN 301 549 (%)", category: { index: ["tasa_global"] } },
      },
      value: [88.4, 92.1, 81.2, 86.7, 74.5, 80.9],
    });
    renderTabularAuditReport(auditOpenTabularText(cube, "ine-eurostat-accesibilidad-cube.json"));
  });
}

document.addEventListener("DOMContentLoaded", () => {
  wireEvents();
  refreshView();
});
