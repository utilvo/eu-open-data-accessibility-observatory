// SPDX-License-Identifier: MIT
/**
 * @file index.js
 * @description Main programmatic entry point for the EU & National Open-Data
 * & Public Document Accessibility Observatory.
 */

export {
  normalizeFormatToken,
  computeFiveStarRating,
  evaluateDatasetQuality,
  aggregatePublisherBenchmarks,
} from "./auditors/dcatQualityScorer.js";

export { auditGovernmentPdfBytes } from "./auditors/pdfUaGovAuditor.js";

export {
  detectCsvDelimiter,
  parseCsvRow,
  auditOpenTabularText,
} from "./auditors/tabularSchemaAuditor.js";

export {
  searchDatosGobEs,
  searchDataGouvFr,
  searchDataEuropaEu,
  searchOpendataSwiss,
} from "./connectors/livePortalClient.js";
