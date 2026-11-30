# European Public-Sector Open-Data & Document Accessibility Observatory

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![npm version](https://img.shields.io/npm/v/eu-open-data-accessibility-observatory.svg)](https://www.npmjs.com/package/eu-open-data-accessibility-observatory)
[![Standard: DCAT-AP v3.0](https://img.shields.io/badge/Metadata-DCAT--AP%20v3.0-003399)](https://interoperable-europe.ec.europa.eu/)
[![Standard: EN 301 549](https://img.shields.io/badge/Accessibility-EN%20301%20549%20%2F%20PDF--UA-065f46)](https://www.etsi.org/)
[![PublicCode](https://img.shields.io/badge/EU-publiccode.yml-ffcc00)](./publiccode.yml)

**ES · Observatorio Europeo de Datos Abiertos y Accesibilidad Documental del Sector Público**  
**FR · Observatoire Européen des Données Ouvertes et de l'Accessibilité Documentaire Publique**  
**DE · Europäisches Observatorium für Offene Verwaltungsdaten und Dokumenten-Barrierefreiheit**  
**PL · Europejskie Obserwatorium Otwartych Danych i Dostępności Dokumentów Publicznych**

![European Public-Sector Open-Data & Document Accessibility Observatory](./docs/observatory-overview.png)

Open-source **Open-Data Re-use Application, ECMAScript Module (ESM) SDK, and CLI** (`publiccode.yml` v0.4 & `REUSE.toml` compliant) designed to harvest, normalize, and audit official public-sector datasets across 5 sovereign European open-data catalogs (`60` verified datasets in the reproducible snapshot + live REST connectors):

1. **Spain (`datos.gob.es` — Iniciativa Aporta / Red.es / AGE):** Linked-Data JSON catalog API (`https://datos.gob.es/apidata/catalog/dataset.json`), evaluating compliance with **Ley 37/2007** and **Real Decreto 1112/2018**.
2. **France (`data.gouv.fr` — DINUM / Etalab):** REST API v1 (`https://www.data.gouv.fr/api/1/datasets/`), reusing *Observatoire de l'accessibilité numérique (RGAA 4.1)*, *Observatoire de la qualité des démarches en ligne*, and *Journal Officiel* datasets under *Licence Ouverte 2.0*.
3. **Switzerland (`opendata.swiss` — Bundesamt für Statistik BFS / OGD):** CKAN REST API v3 (`https://opendata.swiss/api/3/action/package_search`), evaluating compliance with **DCAT-AP CH**, **eCH-0059**, and **P028 PDF/UA** federal accessibility guidelines.
4. **European Union (`data.europa.eu` — Publications Office of the EU):** DCAT-AP Hub Search API under **Directive (EU) 2019/1024** (Open Data Directive) & **Directive (EU) 2016/2102** (Web Accessibility Directive).
5. **Poland (`dane.gov.pl` — Ministerstwo Cyfryzacji):** API v1.4 (`https://api.dane.gov.pl/1.4/datasets`), evaluating *Ustawa o otwartych danych* & *Ustawa o dostępności cyfrowej*.

---

## Installation

Requires **Node.js >= 18** (pure ES modules, **zero external runtime npm dependencies**):

```bash
npm install eu-open-data-accessibility-observatory
```

Or invoke the CLI directly via `npx`:

```bash
npx gov-open-data-audit summary
```

---

## Specification Mapping & Audit Methodology

### 1. DCAT-AP v3.0 Metadata & 5-Star Open Data Scoring (`src/auditors/dcatQualityScorer.js`)

| Dimension | Specification Criteria | Weight / Output |
| :--- | :--- | :--- |
| **Descriptive Metadata** | Non-empty `dct:title` (`>= 10` chars) and `dct:description` (`>= 40` chars) | `25 pts` |
| **Legal Interoperability** | Explicit machine-readable `dct:license` (`CC-BY-4.0`, `CC0`, `Etalab-2.0`, `ODbL`) | `20 pts` |
| **Distribution Openness** | Tim Berners-Lee 5-Star Open Data tier (`1★ PDF/DOC` → `3★ CSV/JSON/JSON-stat/ODS` → `4★ RDF/XML` → `5★ JSON-LD/Turtle/SPARQL`) | `25 pts` |
| **Publisher & Theme** | Canonical `dct:publisher` authority + EU Data Theme (`dcat:theme` / EuroVoc) | `15 pts` |
| **Temporal & Access** | Valid `dct:modified` / `dct:issued` ISO 8601 date + resolvable `dcat:accessURL` | `15 pts` |
| **Clause 10 Risk Flag** | Classifies datasets into `open-structured`, `hybrid`, or `pdf-only-lock-in` (subject to **EN 301 549 §10**) | Categorical flag |

### 2. EN 301 549 Clause 10 / ISO 14289-1 (PDF/UA-1) Binary Checks (`src/auditors/pdfUaGovAuditor.js`)

| Check ID | Standard Clause | Inspected PDF Byte-Stream Structure |
| :--- | :--- | :--- |
| `PDFUA-STRUCT-TREE` | ISO 14289-1 §7.1 / EN 301 549 §10.1.3.1 | Presence of logical `/StructTreeRoot` dictionary in `/Catalog` |
| `PDFUA-MARKED` | ISO 14289-1 §7.1 | `/MarkInfo << /Marked true >>` flag distinguishing tagged content from artifacts |
| `PDFUA-LANG` | ISO 14289-1 §7.2 / EN 301 549 §10.3.1.1 | Document-level BCP-47 `/Lang` entry (e.g. `(es-ES)`, `(fr-FR)`, `(de-CH)`) |
| `PDFUA-DOC-TITLE` | ISO 14289-1 §7.1 / EN 301 549 §10.2.4.2 | `/ViewerPreferences << /DisplayDocTitle true >>` + XMP `dc:title` / `/Title` |
| `PDFUA-XMP-ID` | ISO 14289-1 §5 | Embedded XMP metadata stream declaring `pdfuaid:part` |
| `PDFUA-SEMANTIC-TAGS` | ISO 14289-1 §7.4–§7.5 | Heading hierarchy (`/H1`–`/H6`) and accessible table header cells (`/Table` + `/TH`) |
| `PDFUA-TOUNICODE` | ISO 14289-1 §7.21.7 | `/ToUnicode` CMap streams enabling deterministic screen-reader glyph extraction |

---

## Programmatic ESM SDK Usage

```javascript
import fs from "node:fs";
import {
  evaluateDatasetQuality,
  auditGovernmentPdfBytes,
  auditOpenTabularText,
  searchDataGouvFr,
} from "eu-open-data-accessibility-observatory";

// 1. Score a DCAT-AP dataset record
const quality = evaluateDatasetQuality({
  id: "es-boe-sumarios",
  portal: "datos.gob.es",
  title: "Sumarios del Boletín Oficial del Estado (BOE)",
  description: "Metadatos diarios y referencias XML/PDF de disposiciones oficiales publicadas en el BOE.",
  publisher: "Agencia Estatal Boletín Oficial del Estado",
  license: "https://datos.gob.es/avisolegal",
  formats: ["XML", "PDF"],
  modified: "2026-11-25",
  url: "https://datos.gob.es/es/catalogo/e00003901-boe",
});
console.log(quality.dcatScore, quality.stars, quality.clause10Status);
// => 100, 4, "hybrid"

// 2. Audit a local official gazette PDF against EN 301 549 Clause 10 (PDF/UA-1)
const pdfBytes = new Uint8Array(fs.readFileSync("decreto-oficial.pdf"));
const pdfReport = auditGovernmentPdfBytes(pdfBytes, "decreto-oficial.pdf");
console.log(pdfReport.compliant, pdfReport.score, pdfReport.checks);

// 3. Validate a semicolon/comma CSV or INE/Eurostat JSON-stat 2.0 cube
const csvReport = auditOpenTabularText(
  "anio;comunidad;indice_accesibilidad\n2025;Madrid;88.4\n2026;Cataluña;91.2\n",
  "indicadores.csv"
);
console.log(csvReport.valid, csvReport.detectedDelimiter, csvReport.rowCount);

// 4. Query live sovereign portal REST APIs directly
const liveFrenchDatasets = await searchDataGouvFr("accessibilité numérique", 5);
console.log(liveFrenchDatasets.length);
```

---

## Command-Line Interface (CLI)

```bash
# Run the automated unit & official 5-portal catalog verification suite
npm test

# Print multi-portal DCAT-AP v3 & 5-Star summary in terminal
node src/cli.js summary

# Filter by sovereign open-data portal
node src/cli.js summary --portal datos.gob.es
node src/cli.js summary --portal data.gouv.fr
node src/cli.js summary --portal opendata.swiss

# Audit a local official gazette PDF or open CSV / JSON-stat dataset
node src/cli.js audit-pdf path/to/boletin-oficial.pdf
node src/cli.js audit-tabular path/to/indicadores.csv

# Refresh the official multi-portal snapshot from live government APIs
python scripts/sync_catalogs.py
```

---

## Architecture & Repository Layout

```text
eu-open-data-accessibility-observatory/
├── index.html                           # Multilingual (ES/FR/DE/EN/PL) WCAG 2.2 AA Web Observatory
├── publiccode.yml                       # EU Public Administration Open-Source Standard v0.4
├── REUSE.toml                           # FSFE REUSE / SPDX machine-readable licensing manifest
├── CITATION.cff                         # Research software citation metadata
├── package.json                         # Zero-dependency ESM package & CLI manifest
├── data/
│   └── official-catalog-snapshot.json   # 60 verified datasets across ES, FR, CH, EU, PL portals
├── scripts/
│   └── sync_catalogs.py                 # Official portal harvester & DCAT-AP normalizer
├── src/
│   ├── index.js                         # Programmatic SDK entry point
│   ├── cli.js                           # Command-line auditor (`summary`, `audit-pdf`, `audit-tabular`)
│   ├── auditors/
│   │   ├── dcatQualityScorer.js         # DCAT-AP v3 & 5-Star Open Data scoring engine
│   │   ├── pdfUaGovAuditor.js           # EN 301 549 §10 / ISO 14289-1 binary PDF inspector
│   │   └── tabularSchemaAuditor.js      # RFC 4180 CSV & INE/Eurostat JSON-stat 2.0 validator
│   └── connectors/
│       └── livePortalClient.js          # Isomorphic REST clients for ES, FR, CH, EU portals
├── web/
│   ├── app.js                           # Interactive UI controller, charts & CSV/JSON-LD exporters
│   ├── i18n.js                          # Institutional ES, FR, DE, EN, PL localization dictionary
│   ├── styles.css                       # High-contrast European public-sector stylesheet
│   └── data/official-catalog-snapshot.js
└── tests/
    └── observatory.test.js              # Automated Node test runner suite (`npm test`)
```

---

## License & Maintainer

Released under the [MIT License](./LICENSE). Derived benchmark datasets are released under **CC-BY 4.0** with full attribution to `datos.gob.es`, `data.gouv.fr`, `opendata.swiss`, `data.europa.eu`, and `dane.gov.pl`. Maintained by Islam Ayoub ([Utilvo](https://utilvo.com)).
- Interactive Web Observatory: https://utilvo.github.io/eu-open-data-accessibility-observatory/
