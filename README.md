# European Public-Sector Open-Data & Document Accessibility Observatory

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![Standard: DCAT-AP v3.0](https://img.shields.io/badge/Metadata-DCAT--AP%20v3.0-003399)](https://interoperable-europe.ec.europa.eu/)
[![Standard: EN 301 549](https://img.shields.io/badge/Accessibility-EN%20301%20549%20%2F%20PDF--UA-065f46)](https://www.etsi.org/)
[![PublicCode](https://img.shields.io/badge/EU-publiccode.yml-ffcc00)](./publiccode.yml)

**ES · Observatorio Europeo de Datos Abiertos y Accesibilidad Documental del Sector Público**  
**FR · Observatoire Européen des Données Ouvertes et de l'Accessibilité Documentaire Publique**  
**PL · Europejskie Obserwatorium Otwartych Danych i Dostępności Dokumentów Publicznych**

An open-source **Open-Data Re-use Application, ESM SDK, and CLI** (`publiccode.yml` v0.4 compliant) whose primary mission is ingesting, cross-referencing, and auditing official datasets from Europe's sovereign open-data portals:

1. **Spain (`datos.gob.es` — Iniciativa Aporta / Red.es / AGE):** RDF/Linked-Data JSON catalog API (`https://datos.gob.es/apidata/catalog/dataset.json`), evaluating compliance with **Ley 37/2007** and **Real Decreto 1112/2018**.
2. **France (`data.gouv.fr` — DINUM / Etalab):** REST API v1 (`https://www.data.gouv.fr/api/1/datasets/`), reusing *Observatoire de l'accessibilité numérique (RGAA)*, *Observatoire de la qualité des démarches en ligne*, and *Journal Officiel* datasets under *Licence Ouverte 2.0*.
3. **European Union (`data.europa.eu` — Publications Office of the EU):** DCAT-AP Hub Search API under **Directive (EU) 2019/1024** (Open Data Directive) & **Directive (EU) 2016/2102** (Web Accessibility Directive).
4. **Poland (`dane.gov.pl` — Ministerstwo Cyfryzacji):** API v1.4 (`https://api.dane.gov.pl/1.4/datasets`) evaluating *Ustawa o otwartych danych* & *Ustawa o dostępności cyfrowej*.

---

## Core Capabilities

- **DCAT-AP v3 Metadata & 5-Star Open Data Scorer (`src/auditors/dcatQualityScorer.js`):** Evaluates official catalog distributions across Tim Berners-Lee's 5-Star Open Data scale (`1★ PDF` to `5★ Linked RDF/JSON-LD`), identifying public administrations with high machine-readability vs. legacy `1★ PDF-only` lock-in.
- **EN 301 549 Clause 10 / ISO 14289-1 (PDF/UA-1) Gazette Inspector (`src/auditors/pdfUaGovAuditor.js`):** Zero-upload, in-memory binary parser (`Uint8Array`) auditing official public PDFs (*BOE*, *Journal Officiel*, *OJEU*, municipal decrees) for `/StructTreeRoot`, `/Marked true`, BCP-47 `/Lang`, `/DisplayDocTitle`, `pdfuaid:part`, `/H1–/H6`, `/Table` + `/TH` headers, and `/ToUnicode` maps.
- **Open Tabular & JSON-stat v2.0 Validator (`src/auditors/tabularSchemaAuditor.js`):** Audits European semicolon/comma CSVs and INE/Eurostat **JSON-stat 2.0** multidimensional cubes for UTF-8 diacritic integrity (detecting Latin-1 mojibake), rectangular column arity, observation completeness, and ISO 8601 dates.
- **Derived Open-Data Export (`CC-BY 4.0`):** Exports derived ministry benchmarks as clean **CSV** and semantic **W3C DCAT / DQV JSON-LD** graphs.

---

## Quick Start (CLI & Automated Tests)

Requires **Node.js >= 18** (zero external npm runtime dependencies — pure auditable ES modules):

```bash
# Run the automated unit & official catalog verification suite
npm test

# Print multi-portal DCAT-AP v3 & 5-Star summary in terminal
node src/cli.js summary

# Filter specifically by Spain's datos.gob.es or France's data.gouv.fr
node src/cli.js summary --portal datos.gob.es
node src/cli.js summary --portal data.gouv.fr

# Audit a local official gazette PDF or open CSV dataset
node src/cli.js audit-pdf path/to/boletin-oficial.pdf
node src/cli.js audit-tabular path/to/indicadores.csv

# Refresh the official multi-portal snapshot from live government APIs
python scripts/sync_catalogs.py
```

---

## Architecture & Repository Layout

```text
eu-open-data-accessibility-observatory/
├── index.html                           # Multilingual (ES/FR/EN/PL) WCAG 2.2 AA Web Observatory
├── publiccode.yml                       # EU Public Administration Open-Source Standard v0.4
├── package.json                         # Zero-dependency ESM package & CLI manifest
├── data/
│   └── official-catalog-snapshot.json   # Verified datasets harvested from ES, FR, EU, PL portals
├── scripts/
│   └── sync_catalogs.py                 # Official portal harvester & DCAT-AP normalizer
├── src/
│   ├── index.js                         # Programmatic SDK entry point
│   ├── cli.js                           # Command-line auditor (summary, audit-pdf, audit-tabular)
│   ├── auditors/
│   │   ├── dcatQualityScorer.js         # DCAT-AP v3 & 5-Star Open Data scoring engine
│   │   ├── pdfUaGovAuditor.js           # EN 301 549 §10 / ISO 14289-1 binary PDF inspector
│   │   └── tabularSchemaAuditor.js      # RFC 4180 CSV & INE/Eurostat JSON-stat 2.0 validator
│   └── connectors/
│       └── livePortalClient.js          # Isomorphic REST clients for datos.gob.es, data.gouv.fr, EU
├── web/
│   ├── app.js                           # Interactive UI controller, charts & CSV/JSON-LD exporters
│   ├── i18n.js                          # Institutional ES, FR, EN, PL localization dictionary
│   ├── styles.css                       # High-contrast European public-sector stylesheet
│   └── data/official-catalog-snapshot.js
└── tests/
    └── observatory.test.js              # Automated Node test runner suite
```

---

## Maintainer & Companion Technical Research

Developed and maintained by **Islam Ayoub** at the **Utilvo Document & Open-Data Accessibility Lab** ([utilvo.com](https://utilvo.com)):
- Deep browser-based ISO 14289-1 & Matterhorn Protocol inspection: [Utilvo PDF/UA Accessibility Checker](https://utilvo.com/pdf-tools/pdf-accessibility-checker)
- Interactive open tabular CSV validation & editing: [Utilvo CSV Schema Viewer & Editor](https://utilvo.com/developer-utilities/csv-viewer-editor)

Licensed under the [MIT License](./LICENSE). Derived benchmark datasets are released under **CC-BY 4.0** with full attribution to `datos.gob.es`, `data.gouv.fr`, `data.europa.eu`, and `dane.gov.pl`.
