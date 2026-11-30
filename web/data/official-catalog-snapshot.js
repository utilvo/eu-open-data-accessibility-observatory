// SPDX-License-Identifier: MIT
// Auto-generated official open-data snapshot (datos.gob.es, data.gouv.fr, data.europa.eu, dane.gov.pl)
export const OFFICIAL_CATALOG_SNAPSHOT = {
  "schemaVersion": "1.1.0",
  "standard": "DCAT-AP v3.0 / DCAT-AP CH v2 / EN 301 549 v3.2.1",
  "generatedAt": "2026-11-30T14:45:29Z",
  "portals": [
    {
      "id": "datos.gob.es",
      "country": "ES",
      "name": "Catálogo Nacional de Datos Abiertos de España (Iniciativa Aporta)",
      "apiEndpoint": "https://datos.gob.es/apidata/catalog/dataset.json",
      "legalFramework": "Real Decreto 1112/2018 & Ley 37/2007 de Reutilización de la Información del Sector Público",
      "datasetCount": 18
    },
    {
      "id": "data.gouv.fr",
      "country": "FR",
      "name": "Plateforme Ouverte des Données Publiques Françaises (DINUM / Etalab)",
      "apiEndpoint": "https://www.data.gouv.fr/api/1/datasets/",
      "legalFramework": "RGAA 4.1 & Loi pour une République numérique (Licence Ouverte 2.0)",
      "datasetCount": 14
    },
    {
      "id": "opendata.swiss",
      "country": "CH",
      "name": "Swiss Public Administration Open Government Data Portal (BFS / FSO)",
      "apiEndpoint": "https://ckan.opendata.swiss/api/3/action/package_search",
      "legalFramework": "EMBAG / OGD Strategy Switzerland & eCH-0059 Accessibility Standard (EN 301 549)",
      "datasetCount": 10
    },
    {
      "id": "data.europa.eu",
      "country": "EU",
      "name": "Official Portal for European Data (Publications Office of the EU)",
      "apiEndpoint": "https://data.europa.eu/api/hub/search/search",
      "legalFramework": "Directive (EU) 2019/1024 (Open Data Directive) & Directive (EU) 2016/2102 (Web Accessibility)",
      "datasetCount": 10
    },
    {
      "id": "dane.gov.pl",
      "country": "PL",
      "name": "Portal Otwartych Danych Rzeczypospolitej Polskiej (Ministerstwo Cyfryzacji)",
      "apiEndpoint": "https://api.dane.gov.pl/1.4/datasets",
      "legalFramework": "Ustawa o otwartych danych (2021) & Ustawa o dostępności cyfrowej (WCAG 2.1 / EN 301 549)",
      "datasetCount": 8
    }
  ],
  "totalDatasets": 60,
  "datasets": [
    {
      "id": "es:a16003011-edificios-de-viviendas-de-la-c-a-de-euskadi-por-ambitos-territ",
      "portal": "datos.gob.es",
      "country": "ES",
      "title": "Edificios de viviendas de la C.A. de Euskadi por ámbitos territoriales y accesibilidad del edificio.",
      "description": "El conocimiento y la cuantificación de la población materia de educación, nivel de euskera, actividad y movilidad de las personas que residen en la C.A. de Euskadi así como de la información sobre las viviendas, precisa de diversas fuentes estadísticas. Por un lado, se han venido efectuando recuentos de población decenalmente mediante los Censos de Población y Viviendas, así como por la Estadística de Población y Viv",
      "publisher": "Eusko Jaurlaritza / Gobierno Vasco",
      "license": "https://datos.gob.es/avisolegal",
      "issued": "dom, 15 dic 2013 23:00:00",
      "modified": "dom, 15 dic 2013 23:00:00",
      "formats": [
        "csv",
        "csv",
        "vnd.ms-excel",
        "xls"
      ],
      "distributionsCount": 2,
      "keywords": [
        "sector-publico",
        "espana",
        "datos-abiertos"
      ],
      "sourceUrl": "https://datos.gob.es/es/catalogo/a16003011-edificios-de-viviendas-de-la-c-a-de-euskadi-por-ambitos-territoriales-y-accesibilidad-del-edificio"
    },
    {
      "id": "es:a16003011-indicadores-municipales-de-sostenibilidad-accesibilidad-del-mu",
      "portal": "datos.gob.es",
      "country": "ES",
      "title": "Indicadores municipales de sostenibilidad: Accesibilidad del municipio",
      "description": "Udalmap es un Sistema de Información municipal, cuya finalidad es mostrar con detalle la realidad en los municipios de la C.A. de Euskadi. Permite, a su vez, el diseño y evaluación de políticas públicas, orientadas a facilitar la toma de decisiones en múltiples ámbitos relacionados con el crecimiento y el desarrollo del territorio, en aras de un mayor grado de cohesión territorial, económica, social y respeto medioam",
      "publisher": "Eusko Jaurlaritza / Gobierno Vasco",
      "license": "https://datos.gob.es/avisolegal",
      "issued": "mié, 11 jul 2018 22:00:00",
      "modified": "sáb, 07 nov 2026 23:00:00",
      "formats": [
        "html",
        "csv",
        "csv",
        "vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        "xlsx",
        "api",
        "pdf",
        "pdf"
      ],
      "distributionsCount": 5,
      "keywords": [
        "adierazleak",
        "indicadores",
        "iraunkortasuna",
        "municipio",
        "sostenibilidad",
        "udalak",
        "udalmap",
        "udalmap"
      ],
      "sourceUrl": "https://datos.gob.es/es/catalogo/a16003011-indicadores-municipales-de-sostenibilidad-accesibilidad-del-municipio1"
    },
    {
      "id": "es:la0002292-mapa-de-accesibilidad-de-la-isla-de-tenerife",
      "portal": "datos.gob.es",
      "country": "ES",
      "title": "Mapa de accesibilidad de la isla de Tenerife",
      "description": "Contiene la recopilación de datos sobre el nivel de accesibilidad de lugares de uso público de interés en áreas consolidadas urbanísticamente de la isla de Tenerife realizada en el proyecto del Mapa de accesibilidad de la isla de Tenerife.",
      "publisher": "Organismo Público (LA0002292)",
      "license": "https://datos.gob.es/avisolegal",
      "issued": "mié, 30 abr 2025 09:04:41",
      "modified": "jue, 04 jun 2026 08:54:33",
      "formats": [
        "csv",
        "csv",
        "geopackage+sqlite3",
        "gpkg",
        "geo+json",
        "geo+json",
        "geo+json",
        "json",
        "json",
        "csv",
        "csv",
        "geo+json",
        "geopackage+sqlite3",
        "gpkg",
        "geopackage+sqlite3",
        "gpkg",
        "geopackage+sqlite3",
        "gpkg",
        "geo+json",
        "geopackage+sqlite3",
        "gpkg",
        "json",
        "json",
        "geopackage+sqlite3",
        "gpkg",
        "json",
        "json",
        "geopackage+sqlite3",
        "gpkg",
        "json",
        "json",
        "json",
        "json",
        "geo+json",
        "geopackage+sqlite3",
        "gpkg",
        "csv",
        "csv",
        "geo+json",
        "geopackage+sqlite3",
        "gpkg",
        "csv",
        "csv",
        "geopackage+sqlite3",
        "gpkg",
        "json",
        "json",
        "csv",
        "csv",
        "geopackage+sqlite3",
        "gpkg",
        "vnd.google-earth.kmz",
        "kmz",
        "csv",
        "csv",
        "json",
        "json",
        "json",
        "json",
        "geopackage+sqlite3",
        "gpkg",
        "geo+json",
        "csv",
        "csv",
        "json",
        "json",
        "json",
        "json",
        "csv",
        "csv",
        "geo+json",
        "json",
        "json",
        "csv",
        "csv",
        "json",
        "json",
        "geo+json",
        "csv",
        "csv",
        "json",
        "json",
        "json",
        "json",
        "geopackage+sqlite3",
        "gpkg",
        "html",
        "csv",
        "csv",
        "json",
        "json",
        "json",
        "json",
        "csv",
        "csv",
        "pdf",
        "pdf",
        "geo+json",
        "geo+json",
        "csv",
        "csv",
        "geo+json",
        "geo+json",
        "geopackage+sqlite3",
        "gpkg",
        "csv",
        "csv",
        "csv",
        "csv"
      ],
      "distributionsCount": 62,
      "keywords": [
        "accesibilidad"
      ],
      "sourceUrl": "https://datos.gob.es/es/catalogo/la0002292-mapa-de-accesibilidad-de-la-isla-de-tenerife"
    },
    {
      "id": "es:l01080193-accesibilidad-en-la-via-publica-de-la-ciudad-de-barcelona1",
      "portal": "datos.gob.es",
      "country": "ES",
      "title": "Accesibilidad en la vía pública de la ciudad de Barcelona",
      "description": "Lista geolocalizada de los parámetros de accesibilidad de la ciudad de Barcelona",
      "publisher": "Ajuntament de Barcelona",
      "license": "http://publications.europa.eu/resource/authority/licence/CC_BY_4_0",
      "issued": "vie, 15 nov 2019 00:00:00",
      "modified": "mar, 16 ene 2024 15:21:37",
      "formats": [
        "CSV",
        "CSV",
        "CSV"
      ],
      "distributionsCount": 3,
      "keywords": [
        "Accesibilidad",
        "Año 2019",
        "Año 2021",
        "Año 2022",
        "Discapacidad",
        "Estacionamiento reservado",
        "Obstáculos",
        "Pavimento"
      ],
      "sourceUrl": "https://datos.gob.es/es/catalogo/l01080193-accesibilidad-en-la-via-publica-de-la-ciudad-de-barcelona1"
    },
    {
      "id": "es:a09002970-fgc-accesibilidad",
      "portal": "datos.gob.es",
      "country": "ES",
      "title": "FGC - Accesibilidad",
      "description": "El dataset descriu les solucions d'itineraris accessibles per a tots els trajectes en FGC.&nbsp;",
      "publisher": "Generalitat de Catalunya",
      "license": "https://datos.gob.es/avisolegal",
      "issued": "jue, 17 dic 2020 23:00:00",
      "modified": "dom, 26 oct 2025 23:00:00",
      "formats": [
        "html"
      ],
      "distributionsCount": 1,
      "keywords": [
        "accessibilitat",
        "accessibles",
        "ferrocarrils",
        "fgc",
        "itineraris",
        "ods10_reducció de les desigualtats",
        "ods11_ciutats i comunitats sostenibles",
        "ods9_indústria innovació i infraestructures"
      ],
      "sourceUrl": "https://datos.gob.es/es/catalogo/a09002970-fgc-accesibilidad"
    },
    {
      "id": "es:a10002983-estudio-de-accesibilidad-universal-en-edificios-publicos-en-la",
      "portal": "datos.gob.es",
      "country": "ES",
      "title": "Estudio de accesibilidad universal en edificios públicos en la Comunidad Valenciana de titularidad municipal",
      "description": "Cartografía resultado del \"Estudio de accesibilidad en edificios públicos de titularidad municipal\" realizado en 2020. El estudio permite conocer la situación en que se encuentran los edificios públicos de titularidad municipal en relación con el cumplimiento de los parámetros exigidos, evaluando de forma aproximada el coste que supondría la resolución de los problemas detectados. Para ello se han analizado  más 1.10",
      "publisher": "Generalitat Valenciana",
      "license": "https://datos.gob.es/avisolegal",
      "issued": "lun, 08 jul 2024 22:00:00",
      "modified": "dom, 25 oct 2026 23:00:00",
      "formats": [
        "ecmascript",
        "es",
        "csv",
        "plain",
        "plain",
        "plain",
        "wms",
        "plain",
        "plain",
        "pdf",
        "pdf"
      ],
      "distributionsCount": 9,
      "keywords": [
        "Accesibilidad",
        "Comunitat Valenciana",
        "Datos abiertos",
        "España",
        "IDEV"
      ],
      "sourceUrl": "https://datos.gob.es/es/catalogo/a10002983-estudio-de-accesibilidad-universal-en-edificios-publicos-en-la-comunidad-valenciana-de-titularidad-municipal1"
    },
    {
      "id": "es:a10002983-estudio-de-itinerarios-dotados-de-accesibilidad-universal-en-e",
      "portal": "datos.gob.es",
      "country": "ES",
      "title": "Estudio de itinerarios dotados de accesibilidad universal en espacios públicos de la Comunidad Valenciana: Ámbitos de actuación",
      "description": "Ámbitos en los que se propone acometer una propuesta de adecuación según las incidencias detectadas en materia de accesibilidad en los itinerarios que recorren los espacios y edificios emblemáticos de municipios de menos de 10.000 habitantes de la Comunitat Valenciana. Cartografía resultado del Estudio de itinerarios dotados de accesibilidad universal en espacios públicos de la Comunidad Valenciana (año 2021)",
      "publisher": "Generalitat Valenciana",
      "license": "https://datos.gob.es/avisolegal",
      "issued": "lun, 08 jul 2024 22:00:00",
      "modified": "dom, 25 oct 2026 23:00:00",
      "formats": [
        "wms",
        "plain",
        "plain",
        "plain",
        "ecmascript",
        "es",
        "csv",
        "pdf",
        "pdf",
        "plain"
      ],
      "distributionsCount": 8,
      "keywords": [
        "Accesibilidad",
        "Comunitat Valenciana",
        "Datos abiertos",
        "Espacio público",
        "España",
        "IDEV",
        "Itinerarios"
      ],
      "sourceUrl": "https://datos.gob.es/es/catalogo/a10002983-estudio-de-itinerarios-dotados-de-accesibilidad-universal-en-espacios-publicos-de-la-comunidad-valenciana-ambitos-de-actuacion"
    },
    {
      "id": "es:a10002983-estudio-de-itinerarios-dotados-de-accesibilidad-universal-en-e",
      "portal": "datos.gob.es",
      "country": "ES",
      "title": "Estudio de itinerarios dotados de accesibilidad universal en espacios públicos de la Comunidad Valenciana: Incidencias detectadas",
      "description": "Incidencias detectadas en materia de accesibilidad de los itinerarios que recorren los espacios y edificios emblemáticos en los municipios de menos de 10.000 habitantes que forman parte del Estudio de itinerarios dotados de accesibilidad universal en espacios públicos de la Comunidad Valenciana (año 2021)",
      "publisher": "Generalitat Valenciana",
      "license": "https://datos.gob.es/avisolegal",
      "issued": "lun, 08 jul 2024 22:00:00",
      "modified": "dom, 25 oct 2026 23:00:00",
      "formats": [
        "wms",
        "plain",
        "plain",
        "ecmascript",
        "es",
        "plain",
        "csv",
        "pdf",
        "pdf",
        "plain"
      ],
      "distributionsCount": 8,
      "keywords": [
        "Accesibilidad",
        "Comunitat Valenciana",
        "Datos abiertos",
        "Espacio público",
        "España",
        "IDEV",
        "Itinerarios"
      ],
      "sourceUrl": "https://datos.gob.es/es/catalogo/a10002983-estudio-de-itinerarios-dotados-de-accesibilidad-universal-en-espacios-publicos-de-la-comunidad-valenciana-incidencias-detectadas"
    },
    {
      "id": "es:a10002983-estudio-de-itinerarios-dotados-de-accesibilidad-universal-en-e",
      "portal": "datos.gob.es",
      "country": "ES",
      "title": "Estudio de itinerarios dotados de accesibilidad universal en espacios públicos de la Comunidad Valenciana: Itinerarios peatonales",
      "description": "Itinerarios peatonales que relacionan los espacios y edificios públicos de referencia en municipios de menos de 10.000 habitantes de la Comunitat Valenciana. Cada itinerario cuenta con una longitud máxima de 1,5 km. En caso de excederse dicha longitud, se plantean varios itinerarios dentro del mismo municipio. Además, cada itinerario se subdivide en tramos para simplificar la planificación de su adecuación. Cartograf",
      "publisher": "Generalitat Valenciana",
      "license": "https://datos.gob.es/avisolegal",
      "issued": "lun, 08 jul 2024 22:00:00",
      "modified": "dom, 25 oct 2026 23:00:00",
      "formats": [
        "ecmascript",
        "es",
        "plain",
        "wms",
        "plain",
        "plain",
        "plain",
        "plain",
        "csv"
      ],
      "distributionsCount": 8,
      "keywords": [
        "Accesibilidad",
        "Comunitat Valenciana",
        "Datos abiertos",
        "Espacio público",
        "España",
        "IDEV",
        "Itinerarios"
      ],
      "sourceUrl": "https://datos.gob.es/es/catalogo/a10002983-estudio-de-itinerarios-dotados-de-accesibilidad-universal-en-espacios-publicos-de-la-comunidad-valenciana-itinerarios-peatonales1"
    },
    {
      "id": "es:a10002983-estudio-de-las-condiciones-de-accesibilidad-en-edificios-publi",
      "portal": "datos.gob.es",
      "country": "ES",
      "title": "Estudio de las condiciones de accesibilidad en edificios públicos de la Generalitat Valenciana",
      "description": "Cartografía resultado del \"Estudio de las condiciones de accesibilidad en edificios públicos de la Generalitat Valenciana\" realizado en 2019. El  estudio permite conocer la situación en que se encuentran los edificios públicos de titularidad de la Generalitat Valenciana en relación con el cumplimiento de los parámetros exigidos, evaluando de forma aproximada el coste que supondría la resolución de los problemas detec",
      "publisher": "Generalitat Valenciana",
      "license": "https://datos.gob.es/avisolegal",
      "issued": "lun, 14 oct 2024 22:00:00",
      "modified": "dom, 25 oct 2026 23:00:00",
      "formats": [
        "wms",
        "pdf",
        "pdf",
        "ecmascript",
        "es",
        "plain",
        "plain",
        "plain",
        "plain",
        "plain",
        "csv"
      ],
      "distributionsCount": 9,
      "keywords": [
        "Accesibilidad",
        "Comunitat Valenciana",
        "Datos abiertos",
        "España",
        "IDEV"
      ],
      "sourceUrl": "https://datos.gob.es/es/catalogo/a10002983-estudio-de-las-condiciones-de-accesibilidad-en-edificios-publicos-de-la-generalitat-valenciana1"
    },
    {
      "id": "es:a10002983-grado-de-accesibilidad-universal-por-municipios-de-la-comunita",
      "portal": "datos.gob.es",
      "country": "ES",
      "title": "Grado de accesibilidad universal por municipios de la Comunitat Valenciana",
      "description": "Diagnóstico de las condiciones de accesibilidad de todos los municipios de la Comunidad Valenciana mediante la evaluación del cumplimiento de los parámetros de la normativa de aplicación y con la calificación del grado de accesibilidad de cada municipio en siete categorías (A, B, C, D, E, F, y G).\n\nGrado de accesibilidad A: “Municipio con grado de cumplimiento de la normativa de accesibilidad del 95 al 100%. In",
      "publisher": "Generalitat Valenciana",
      "license": "https://datos.gob.es/avisolegal",
      "issued": "lun, 08 jul 2024 22:00:00",
      "modified": "dom, 25 oct 2026 23:00:00",
      "formats": [
        "csv",
        "pdf",
        "pdf",
        "plain",
        "ecmascript",
        "es",
        "plain",
        "plain",
        "plain",
        "wms"
      ],
      "distributionsCount": 8,
      "keywords": [
        "Accesibilidad",
        "Comunitat Valenciana",
        "Datos abiertos",
        "Espacio público",
        "España",
        "IDEV"
      ],
      "sourceUrl": "https://datos.gob.es/es/catalogo/a10002983-grado-de-accesibilidad-universal-por-municipios-de-la-comunitat-valenciana"
    },
    {
      "id": "es:a02002834-accesibilidad-de-museos-y-colecciones-museograficas",
      "portal": "datos.gob.es",
      "country": "ES",
      "title": "Accesibilidad de museos y colecciones museográficas",
      "description": "Recopilación, síntesis y difusión de indicadores museísticos en Aragón.",
      "publisher": "Junta de Andalucía",
      "license": "https://datos.gob.es/avisolegal",
      "issued": "mié, 19 mar 2025 23:00:00",
      "modified": "vie, 04 sep 2026 22:00:00",
      "formats": [
        "pc-axis",
        "px"
      ],
      "distributionsCount": 1,
      "keywords": [
        "Dato estadístico",
        "Museo",
        "Visitante"
      ],
      "sourceUrl": "https://datos.gob.es/es/catalogo/a02002834-accesibilidad-de-museos-y-colecciones-museograficas"
    },
    {
      "id": "es:a04027063-edificios-utilizados-principalmente-como-viviendas-por-isla-ac",
      "portal": "datos.gob.es",
      "country": "ES",
      "title": "Edificios utilizados principalmente como viviendas por isla, accesibilidad, tipo de edificio y tamaño del municipio en el que se localiza. 01/11/2001. Illes Balears",
      "description": "Edificios utilizados principalmente como viviendas por isla, accesibilidad, tipo de edificio y tamaño del municipio en el que se localiza. 01/11/2001. Illes Balears",
      "publisher": "Organismo Público (A04027063)",
      "license": "https://datos.gob.es/avisolegal",
      "issued": "mar, 14 oct 2025 08:40:41",
      "modified": "mar, 14 oct 2025 08:40:41",
      "formats": [
        "json",
        "do",
        "json",
        "do",
        "pc-axis",
        "do"
      ],
      "distributionsCount": 3,
      "keywords": [
        "Taula de dades estadístiques"
      ],
      "sourceUrl": "https://datos.gob.es/es/catalogo/a04027063-edificios-utilizados-principalmente-como-viviendas-por-isla-accesibilidad-tipo-de-edificio-y-tamano-del-municipio-en-el-que-se-localiza-01-11-2001-illes-balears"
    },
    {
      "id": "es:a04027063-viviendas-principales-segun-accesibilidad-del-edificio-tipo-de",
      "portal": "datos.gob.es",
      "country": "ES",
      "title": "Viviendas principales según accesibilidad del edificio, tipo de edificio y año de construcción. Illes Balears, islas y municipios de más de 50.000 habitantes. 2021",
      "description": "Viviendas principales según accesibilidad del edificio, tipo de edificio, año de construcción, isla (Mallorca, Menorca y Eivissa-Formentera) y municipio de más de 50.000 habitantes (Calvià, Eivissa y Palma). 2021.",
      "publisher": "Organismo Público (A04027063)",
      "license": "https://datos.gob.es/avisolegal",
      "issued": "lun, 13 oct 2025 11:35:41",
      "modified": "mié, 02 sep 2026 06:00:33",
      "formats": [
        "json",
        "csv",
        "csv",
        "json",
        "json",
        "tab-separated-values",
        "tsv",
        "xml",
        "xml",
        "vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        "xlsx"
      ],
      "distributionsCount": 6,
      "keywords": [
        "Taula de dades estadístiques"
      ],
      "sourceUrl": "https://datos.gob.es/es/catalogo/a04027063-viviendas-principales-segun-accesibilidad-del-edificio-tipo-de-edificio-y-ano-de-construccion-illes-balears-islas-y-municipios-de-mas-de-50-000-habitantes-2021"
    },
    {
      "id": "es:a04027063-viviendas-principales-segun-accesibilidad-del-edificio-y-nivel",
      "portal": "datos.gob.es",
      "country": "ES",
      "title": "Viviendas principales según accesibilidad del edificio y nivel de ingresos. Illes Balears, islas y municipios de más de 50.000 habitantes. 2021",
      "description": "Viviendas principales según accesibilidad del edificio, nivel de ingresos, isla (Mallorca, Menorca y Eivissa-Formentera) y municipio de más de 50.000 habitantes (Calvià, Eivissa y Palma). 2021.",
      "publisher": "Organismo Público (A04027063)",
      "license": "https://datos.gob.es/avisolegal",
      "issued": "lun, 13 oct 2025 11:35:46",
      "modified": "lun, 13 oct 2025 11:35:46",
      "formats": [
        "vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        "xlsx",
        "csv",
        "csv",
        "xml",
        "xml",
        "json",
        "json",
        "json",
        "tab-separated-values",
        "tsv"
      ],
      "distributionsCount": 6,
      "keywords": [
        "Taula de dades estadístiques"
      ],
      "sourceUrl": "https://datos.gob.es/es/catalogo/a04027063-viviendas-principales-segun-accesibilidad-del-edificio-y-nivel-de-ingresos-illes-balears-islas-y-municipios-de-mas-de-50-000-habitantes-2021"
    },
    {
      "id": "es:l01280796-accesibilidad-y-movilidad-en-aceras-y-calzadas-ano-20211",
      "portal": "datos.gob.es",
      "country": "ES",
      "title": "Accesibilidad y movilidad en aceras y calzadas. Año 2021",
      "description": "Actuaciones de mejora de las condiciones de accesibilidad y movilidad en aceras y calzadas en el año 2021. Se muestra la localización de viales y ejes afectados, así como simbología distinta en función de la situación de los trabajos.\n****\nAVISO: En el [geoportal ](https://geoportal.madrid.es/IDEAM_WBGEOPORTAL/index.iam) del Ayuntamiento de Madrid se encuentra disponible la información y los servicios completos de es",
      "publisher": "Ayuntamiento de Madrid",
      "license": "https://datos.madrid.es/bnode/N38402b5ddab24acbb15dc4ca16362435",
      "issued": "mié, 15 feb 2023 00:00:00",
      "modified": "",
      "formats": [
        "ZIP",
        "zip"
      ],
      "distributionsCount": 1,
      "keywords": [
        "accesibilidad",
        "mapas",
        "movilidad",
        "obras"
      ],
      "sourceUrl": "https://datos.gob.es/es/catalogo/l01280796-accesibilidad-y-movilidad-en-aceras-y-calzadas-ano-20211"
    },
    {
      "id": "es:l01280796-informe-anual-de-satisfaccion-de-clientes-externos-calidad-per",
      "portal": "datos.gob.es",
      "country": "ES",
      "title": "Informe anual de satisfacción de clientes externos. Calidad percibida en relación a la accesibilidad. SAMUR-Protección Civil",
      "description": "**Calidad percibida por los demandantes de servicios de SAMUR-Protección Civil, en relación a la accesibilidad.**\n****\nLa activación de un recurso de emergencias extra hospitalaria en Madrid sucede a través del teléfono europeo de urgencias 112 para ciudadanos y del Centro Integrado de Seguridad y Emergencias (CISEM).\n****\nLa eficacia de todo el sistema de emergencias empieza por una adecuada gestión de la llamada po",
      "publisher": "Ayuntamiento de Madrid",
      "license": "https://datos.madrid.es/bnode/N98518c57bdaa4838a3fbb00760967304",
      "issued": "jue, 07 abr 2022 00:00:00",
      "modified": "jue, 30 jul 2026 00:00:00",
      "formats": [
        "CSV",
        "csv",
        "CSV",
        "csv",
        "XLSX",
        "xlsx",
        "XLSX",
        "xlsx",
        "XLSX",
        "xlsx",
        "CSV",
        "csv",
        "XLSX",
        "xlsx",
        "CSV",
        "csv",
        "CSV",
        "csv",
        "XLSX",
        "xlsx"
      ],
      "distributionsCount": 10,
      "keywords": [
        "estudios de opinión",
        "protección civil",
        "salud",
        "samur",
        "seguridad",
        "servicios públicos"
      ],
      "sourceUrl": "https://datos.gob.es/es/catalogo/l01280796-informe-anual-de-satisfaccion-de-clientes-externos-calidad-percibida-en-relacion-a-la-accesibilidad-samur-proteccion-civil1"
    },
    {
      "id": "es:l01280796-accesibilidad-y-movilidad-en-aceras-y-calzadas-ano-20201",
      "portal": "datos.gob.es",
      "country": "ES",
      "title": "Accesibilidad y movilidad en aceras y calzadas. Año 2020",
      "description": "Actuaciones de mejora de las condiciones de accesibilidad y movilidad en aceras y calzadas en el año 2020. Se muestra la localización de viales y ejes afectados.\n****\nAVISO:En el [geoportal ](https://geoportal.madrid.es/IDEAM_WBGEOPORTAL/index.iam)del Ayuntamiento de Madrid se encuentra disponible la información y los servicios completos de este conjunto de datos a través del siguientes enlace: [Accesibilidad y movil",
      "publisher": "Ayuntamiento de Madrid",
      "license": "https://datos.madrid.es/bnode/N11284e89d7ac4e44b986c1f43a1b11f2",
      "issued": "mié, 15 feb 2023 00:00:00",
      "modified": "",
      "formats": [
        "ZIP",
        "zip"
      ],
      "distributionsCount": 1,
      "keywords": [
        "accesibilidad",
        "mapas",
        "movilidad",
        "obras"
      ],
      "sourceUrl": "https://datos.gob.es/es/catalogo/l01280796-accesibilidad-y-movilidad-en-aceras-y-calzadas-ano-20201"
    },
    {
      "id": "fr:observatoire-de-laccessibilite-numerique-rgaa",
      "portal": "data.gouv.fr",
      "country": "FR",
      "title": "Observatoire de l'accessibilité numérique (RGAA)",
      "description": "L'observatoire de l'accessibilité a pour but d'aider le **pilotage** de la mise en accessibilité des sites web publics. Il s'adresse autant à l'**élu** qu'au **développeur**. L'analyse se fait au regard du **RGAA** (Référentiel Générale d'Amélioration de l'Accessibilité). Ce dernier propose des indicateurs précis, mais difficiles à appréhender (tests conformes, non-conformes, non-applicables). L'observatoire renseign",
      "publisher": "Association ADULLACT",
      "license": "odc-odbl",
      "issued": "2023-10-24",
      "modified": "2026-07-27",
      "formats": [
        "html",
        "html",
        "html",
        "csv"
      ],
      "distributionsCount": 4,
      "keywords": [
        "a11y",
        "accessibilite",
        "collectivite-territoriale",
        "collectivites",
        "collectivites-locales",
        "collectivites-territoriales",
        "ministeres",
        "numerique"
      ],
      "sourceUrl": "https://www.data.gouv.fr/datasets/observatoire-de-laccessibilite-numerique-rgaa"
    },
    {
      "id": "fr:annuaire-des-prestataires-de-laccessibilite-numerique-en-france",
      "portal": "data.gouv.fr",
      "country": "FR",
      "title": "Annuaire des prestataires de l'accessibilité numérique en France",
      "description": "Liste de 374 entreprises, associations et indépendants qui proposent en France des services d'accessibilité numérique : audit RGAA ou WCAG, formation, accompagnement, développement et design accessibles, documents accessibles, FALC, applications mobiles. Chaque ligne indique le type de prestataire, la ville et la région, les services proposés, les référentiels cités (RGAA, WCAG, RAAM…), les certifications publiées et",
      "publisher": "Includdy",
      "license": "lov2",
      "issued": "2026-11-22",
      "modified": "2026-11-22",
      "formats": [
        "csv"
      ],
      "distributionsCount": 1,
      "keywords": [
        "accessibilite-numerique",
        "annuaire",
        "falc",
        "handicap",
        "rgaa",
        "wcag"
      ],
      "sourceUrl": "https://www.data.gouv.fr/datasets/annuaire-des-prestataires-de-laccessibilite-numerique-en-france"
    },
    {
      "id": "fr:outils-daccessibilite-numerique-utilises-en-france-offres-gratuites-et-p",
      "portal": "data.gouv.fr",
      "country": "FR",
      "title": "Outils d'accessibilité numérique utilisés en France : offres gratuites et payantes",
      "description": "Liste de 75 offres d'outils qui testent ou aident à corriger l'accessibilité numérique d'un site, d'une application ou d'un document, utilisés en France : extensions de navigateur, services en ligne, logiciels, plateformes et overlays. **Une ligne par offre.** Quand un éditeur propose une version gratuite et une version payante, elles occupent deux lignes (colonne `offre`). Pour les offres payantes, `prix_min_eur_moi",
      "publisher": "Includdy",
      "license": "lov2",
      "issued": "2026-11-22",
      "modified": "2026-11-22",
      "formats": [
        "csv",
        "csv"
      ],
      "distributionsCount": 2,
      "keywords": [
        "accessibilite-numerique",
        "handicap",
        "outils",
        "rgaa",
        "wcag"
      ],
      "sourceUrl": "https://www.data.gouv.fr/datasets/outils-daccessibilite-numerique-utilises-en-france-offres-gratuites-et-payantes"
    },
    {
      "id": "fr:ressources-publiques-francaises-pour-laccessibilite-numerique-des-sites-",
      "portal": "data.gouv.fr",
      "country": "FR",
      "title": "Ressources publiques françaises pour l’accessibilité numérique des sites et documents",
      "description": "Répertoire de 30 ressources publiques en français pour comprendre l’accessibilité numérique, préparer les documents et formulaires, organiser les projets et choisir les méthodes de contrôle. Chaque entrée comporte une URL source, l’organisme, le type de ressource, le public cible, le niveau indicatif, l’usage, la date de consultation et les limites constatées. Sélection réalisée le 25 octobre 2026. Métadonnées origin",
      "publisher": "Klymax",
      "license": "lov2",
      "issued": "2026-10-26",
      "modified": "2026-10-26",
      "formats": [
        "txt",
        "txt",
        "json",
        "csv"
      ],
      "distributionsCount": 4,
      "keywords": [
        "accessibilite-numerique",
        "associations",
        "collectivites-territoriales",
        "documents-accessibles",
        "handicap",
        "inclusion-numerique",
        "ressources-pedagogiques",
        "rgaa"
      ],
      "sourceUrl": "https://www.data.gouv.fr/datasets/ressources-publiques-francaises-pour-laccessibilite-numerique-des-sites-et-documents"
    },
    {
      "id": "fr:outils-gratuits-pour-tester-laccessibilite-numerique-dun-site-ou-dun-doc",
      "portal": "data.gouv.fr",
      "country": "FR",
      "title": "Outils gratuits pour tester l'accessibilité numérique d'un site ou d'un document (2026)",
      "description": "Liste de 25 outils gratuits qui aident à tester l'accessibilité numérique d'un site web ou d'un document : extensions de navigateur, outils en ligne, logiciels, bibliothèques et lecteur d'écran. Elle s'adresse aux agents des collectivités, aux webmestres et aux référents accessibilité qui préparent ou suivent un audit RGAA. ## Contenu Une ligne par outil, classée par ordre alphabétique : - **outil** et **editeur** ; ",
      "publisher": "Claren",
      "license": "cc-by",
      "issued": "2026-10-26",
      "modified": "2026-10-26",
      "formats": [
        "csv"
      ],
      "distributionsCount": 1,
      "keywords": [
        "accessibilite",
        "accessibilite-numerique",
        "collectivites",
        "handicap",
        "outils",
        "rgaa",
        "wcag"
      ],
      "sourceUrl": "https://www.data.gouv.fr/datasets/outils-gratuits-pour-tester-laccessibilite-numerique-dun-site-ou-dun-document-2026"
    },
    {
      "id": "fr:palmares-2026-de-la-transparence-sur-laccessibilite-numerique-des-100-pl",
      "portal": "data.gouv.fr",
      "country": "FR",
      "title": "Palmarès 2026 de la transparence sur l'accessibilité numérique des 100 plus grandes villes",
      "description": "Classement des communes les plus peuplées de France (86 classées sur 100, les 14 autres faute de lecture ou de test de leur site) selon les informations sur l'accessibilité numérique qu'elles publient sur leur site, vérifiées à la main le 13 novembre 2026, et selon six outils de test automatique open source. Présentation, barème, méthode, classement et preuves ville par ville : <https://claren.fr/barometre/palmares/>",
      "publisher": "Claren",
      "license": "cc-by",
      "issued": "2026-11-13",
      "modified": "2026-11-13",
      "formats": [
        "csv",
        "json"
      ],
      "distributionsCount": 2,
      "keywords": [
        "accessibilite-numerique",
        "communes",
        "declaration-d-accessibilite",
        "palmares",
        "rgaa"
      ],
      "sourceUrl": "https://www.data.gouv.fr/datasets/palmares-2026-de-la-transparence-sur-laccessibilite-numerique-des-100-plus-grandes-villes"
    },
    {
      "id": "fr:aides-du-fiphfp-pour-laccessibilite-numerique-des-employeurs-publics-pla",
      "portal": "data.gouv.fr",
      "country": "FR",
      "title": "Aides du FIPHFP pour l'accessibilité numérique des employeurs publics : plafonds et taux 2026",
      "description": "Plafonds et taux de prise en charge des six aides du Fonds pour l'insertion des personnes handicapées dans la fonction publique (FIPHFP) qui concernent l'accessibilité numérique, d'après le *Catalogue des interventions* 2026 (version définitive du 15 juin 2026, 190 pages). Chaque ligne cite la page du catalogue d'où vient la valeur. ## Aides couvertes - **27** : communication, information et sensibilisation des colla",
      "publisher": "Claren",
      "license": "lov2",
      "issued": "2026-10-26",
      "modified": "2026-10-26",
      "formats": [
        "csv"
      ],
      "distributionsCount": 1,
      "keywords": [
        "accessibilite-numerique",
        "collectivites",
        "financement",
        "fiphfp",
        "fonction-publique",
        "handicap",
        "rgaa"
      ],
      "sourceUrl": "https://www.data.gouv.fr/datasets/aides-du-fiphfp-pour-laccessibilite-numerique-des-employeurs-publics-plafonds-et-taux-2026"
    },
    {
      "id": "fr:barometre-de-laccessibilite-numerique-des-sites-des-communes-par-departe",
      "portal": "data.gouv.fr",
      "country": "FR",
      "title": "Baromètre de l'accessibilité numérique des sites des communes, par département et par taille (septembre 2026)",
      "description": "Effectifs agrégés du Baromètre de l'accessibilité numérique des sites des communes : relevé automatisé, le 27 septembre 2026, des informations d'accessibilité affichées par 5 202 sites de communes de 2 000 habitants et plus (5 469 communes recensées, 260 sites non lus, 7 portails partagés exclus). Présentation des résultats, carte et relevé par commune : https://claren.fr/barometre/ ## Ce que contiennent les fichiers",
      "publisher": "Claren",
      "license": "cc-by",
      "issued": "2026-10-26",
      "modified": "2026-11-13",
      "formats": [
        "txt",
        "json",
        "csv"
      ],
      "distributionsCount": 3,
      "keywords": [
        "accessibilite",
        "accessibilite-numerique",
        "communes",
        "declaration-d-accessibilite",
        "handicap",
        "rgaa",
        "sites-internet"
      ],
      "sourceUrl": "https://www.data.gouv.fr/datasets/barometre-de-laccessibilite-numerique-des-sites-des-communes-par-departement-et-par-taille-septembre-2026"
    },
    {
      "id": "fr:observatoire-2026-accessibilite-video-rgaa-4-1-durees-reelles-des-consei",
      "portal": "data.gouv.fr",
      "country": "FR",
      "title": "Observatoire 2026 — Accessibilité Vidéo (RGAA 4.1) & Durées Réelles des Conseils Municipaux Français sur YouTube",
      "description": "**Date du relevé vérifiable :** 22 novembre 2026 **Méthode reproductible :** Extraction directe via l'API officielle **YouTube Data API v3** (`videos.list` + `captions.list`) sur 18 séances officielles de conseils municipaux publiées en 2026 (6 communes de Bretagne + 12 métropoles et villes de 7 autres régions françaises). **Licence :** `CC-BY-4.0` (libre réutilisation presse, collectivités et recherche avec mention ",
      "publisher": "LE SCRIBE AUDIO",
      "license": "cc-by",
      "issued": "2026-11-22",
      "modified": "2026-11-22",
      "formats": [
        "json",
        "csv"
      ],
      "distributionsCount": 2,
      "keywords": [
        "rgaa",
        "accessibilite",
        "service-public"
      ],
      "sourceUrl": "https://www.data.gouv.fr/datasets/observatoire-2026-accessibilite-video-rgaa-4-1-durees-reelles-des-conseils-municipaux-francais-sur-youtube"
    },
    {
      "id": "fr:observatoire-de-la-qualite-des-demarches-en-ligne",
      "portal": "data.gouv.fr",
      "country": "FR",
      "title": "Observatoire de la qualité des démarches en ligne",
      "description": "L'Observatoire \"Vos Démarches Essentielles\" (VDE) est un dispositif gouvernemental chargé d’évaluer et d’améliorer la qualité des services publics numériques à destination des particuliers, entreprises et associations. Lancé en juin 2019, l’Observatoire s’inscrit dans la dynamique d’accélération de la transformation numérique du service public conduite par la Direction interministérielle du numérique (DINUM). Il répo",
      "publisher": "Direction interministérielle du numérique",
      "license": "lov2",
      "issued": "2019-06-19",
      "modified": "2026-10-20",
      "formats": [
        "ods",
        "ods",
        "ods",
        "ods",
        "ods",
        "ods",
        "ods",
        "ods",
        "ods",
        "ods",
        "ods",
        "ods",
        "ods",
        "ods",
        "ods",
        "ods",
        "ods",
        "ods",
        "ods",
        "ods",
        "ods",
        "ods",
        "ods",
        "ods",
        "ods",
        "xlsx",
        "csv",
        "ods",
        "csv",
        "xlsx",
        "xlsx"
      ],
      "distributionsCount": 31,
      "keywords": [
        "demarche",
        "demarche-administrative",
        "demarches-essentielles",
        "dematerialisation",
        "qualite",
        "satisfaction",
        "satisfaction-usagers",
        "service"
      ],
      "sourceUrl": "https://www.data.gouv.fr/datasets/observatoire-de-la-qualite-des-demarches-en-ligne"
    },
    {
      "id": "fr:associations-creations-au-journal-officiel-morbihan",
      "portal": "data.gouv.fr",
      "country": "FR",
      "title": "Associations - Créations au journal officiel (Morbihan)",
      "description": "Les annonces associations et fondations (JOAFE) ainsi que les dépôts des comptes annuels des associations (DCA)",
      "publisher": "Ville de Lanester",
      "license": "notspecified",
      "issued": "2021-06-16",
      "modified": "2021-06-16",
      "formats": [
        "csv",
        "json",
        "json",
        "zip"
      ],
      "distributionsCount": 4,
      "keywords": [
        "administration-gouvernement-finances-publiques-citoyennete"
      ],
      "sourceUrl": "https://www.data.gouv.fr/datasets/associations-creations-au-journal-officiel-morbihan"
    },
    {
      "id": "fr:decrets-de-naturalisation-publies-au-journal-officiel-2016-2026",
      "portal": "data.gouv.fr",
      "country": "FR",
      "title": "Décrets de naturalisation publiés au Journal officiel (2016-2026)",
      "description": "Liste des décrets relatifs à la naturalisation française publiés au Journal officiel depuis 2016, extraite de l'API officielle Légifrance (PISTE, DILA). Chaque ligne correspond à un texte JORF dont le titre mentionne la naturalisation, classé en 4 catégories : décret accordant la naturalisation (`portant_naturalisation`), décret rapportant (annulant) une naturalisation précédente (`rapportant`), décret modifiant un o",
      "publisher": "France Naturalisation Infos",
      "license": "lov2",
      "issued": "2026-09-26",
      "modified": "2026-11-27",
      "formats": [
        "csv"
      ],
      "distributionsCount": 1,
      "keywords": [
        "decret",
        "journal-officiel",
        "legifrance",
        "nationalite-francaise",
        "naturalisation"
      ],
      "sourceUrl": "https://www.data.gouv.fr/datasets/decrets-de-naturalisation-publies-au-journal-officiel-2016-2026"
    },
    {
      "id": "fr:jorf-les-donnees-de-l-edition-lois-et-decrets-du-journal-officiel",
      "portal": "data.gouv.fr",
      "country": "FR",
      "title": "JORF: les données de l'édition ''Lois et décrets'' du Journal officiel",
      "description": "Le fonds documentaire des documents publiés dans l'édition \" Lois et décrets \" du Journal officiel depuis 1990 est constitué : * des lois, ordonnances, décrets, arrêtés et circulaires * des décisions émanant d'institutions ou de juridictions qui doivent être publiés au Journal officiel (Conseil constitutionnel, Conseil supérieur de l'audiovisuel, Autorité de régulation des télécommunications …) * des avis et communic",
      "publisher": "Premier ministre",
      "license": "fr-lo",
      "issued": "2014-07-18",
      "modified": "2026-11-09",
      "formats": [
        "pdf",
        "pdf",
        "xml",
        "dtd",
        "xml"
      ],
      "distributionsCount": 5,
      "keywords": [
        "arretes",
        "circulaires",
        "decrets",
        "dila",
        "donnees-juridiques",
        "information-legale",
        "lois",
        "ordonnances"
      ],
      "sourceUrl": "https://www.data.gouv.fr/datasets/jorf-les-donnees-de-l-edition-lois-et-decrets-du-journal-officiel"
    },
    {
      "id": "fr:decisions-de-catastrophe-naturelle-publiees-au-journal-officiel-communes",
      "portal": "data.gouv.fr",
      "country": "FR",
      "title": "Décisions de catastrophe naturelle publiées au Journal officiel : communes reconnues et refusées",
      "description": "Chaque décision des arrêtés interministériels de catastrophe naturelle publiés au Journal officiel depuis le 15 juillet 2025, commune par commune : phénomène, période, décision (reconnue ou refusée), motif résumé et motivation officielle du refus telle qu'elle figure en annexe de l'arrêté. Le fichier est produit depuis le Journal officiel de la République française et vérifié chaque matin, week-ends et jours fériés c",
      "publisher": "ClimaScore",
      "license": "lov2",
      "issued": "2026-10-16",
      "modified": "2026-11-05",
      "formats": [
        "csv"
      ],
      "distributionsCount": 1,
      "keywords": [
        "assurance",
        "catastrophe-naturelle",
        "catnat",
        "inondation",
        "journal-officiel",
        "risques-naturels",
        "secheresse"
      ],
      "sourceUrl": "https://www.data.gouv.fr/datasets/decisions-de-catastrophe-naturelle-publiees-au-journal-officiel-communes-reconnues-et-refusees"
    },
    {
      "id": "ch:barrierefreiheit",
      "portal": "opendata.swiss",
      "country": "CH",
      "title": "Barrierefreiheit",
      "description": "Pro Infirmis ZUERST - Barrierefreiheit: Angebote für Menschen mit Behinderung, Rollstuhlparkplätze, Rollstuhl-WC, barrierefreie Zugänge.",
      "publisher": "Office of Geoinformation, Canton of Glarus",
      "license": "terms_open",
      "issued": "2025-05-29",
      "modified": "2021-01-11",
      "formats": [
        "zip",
        "wms",
        "wms",
        "wms",
        "wms"
      ],
      "distributionsCount": 5,
      "keywords": [
        "erschliessung",
        "offentliches-gebaude",
        "begegnugsort"
      ],
      "sourceUrl": "https://opendata.swiss/en/dataset/barrierefreiheit"
    },
    {
      "id": "ch:landwirtschaftsbetriebe-benutzte-digitalisierung-grunde-risiken-und-vorg",
      "portal": "opendata.swiss",
      "country": "CH",
      "title": "Exploitations agricoles: digitalisation utilisée, raisons, risques et utilisation prévue selon le canton",
      "description": "Ce dataset présente le nombre d'exploitations agricoles selon le canton et la digitalisation employée, en 2020.",
      "publisher": "Federal Statistical Office FSO",
      "license": "terms_open",
      "issued": "2021-11-23",
      "modified": "2026-11-30",
      "formats": [
        "service",
        "html",
        "html",
        "service"
      ],
      "distributionsCount": 4,
      "keywords": [
        "agriculture-and-forestry",
        "land--und-forstwirtschaft",
        "agriculture-et-sylviculture",
        "agricoltura-e-selvicoltura"
      ],
      "sourceUrl": "https://opendata.swiss/en/dataset/landwirtschaftsbetriebe-benutzte-digitalisierung-grunde-risiken-und-vorgesehene-nutzung-nach-ka"
    },
    {
      "id": "ch:landwirtschaftsbetriebe-benutzte-digitalisierung-grunde-risiken-und-vorg",
      "portal": "opendata.swiss",
      "country": "CH",
      "title": "Exploitations agricoles: digitalisation utilisée, risques et utilisation prévue selon la région",
      "description": "Ce dataset présente le nombre d'exploitations agricoles selon la région (plaine, collines, montagne) et la digitalisation employée, en 2020.",
      "publisher": "Federal Statistical Office FSO",
      "license": "terms_open",
      "issued": "2021-11-23",
      "modified": "2026-11-30",
      "formats": [
        "html",
        "service",
        "service",
        "html"
      ],
      "distributionsCount": 4,
      "keywords": [
        "agriculture-and-forestry",
        "land--und-forstwirtschaft",
        "agriculture-et-sylviculture",
        "agricoltura-e-selvicoltura"
      ],
      "sourceUrl": "https://opendata.swiss/en/dataset/landwirtschaftsbetriebe-benutzte-digitalisierung-grunde-risiken-und-vorgesehene-nutzung-nach-re"
    },
    {
      "id": "ch:e-commerce-und-e-banking1",
      "portal": "opendata.swiss",
      "country": "CH",
      "title": "e-commerce et e-banking",
      "description": "Ce dataset présente les données annuelles des dépenses effectuées par internet (dépenses mensuelles effectuées par internet par ménage, part des dépenses mensuelles totales effectuées par internet, part des ménages ayant effectué des dépenses par internet et total annuel des dépenses par internet pour l'ensemble des ménages) selon la catégorie de dépense, depuis 2002. Les descriptions des variables du fichier CSV son",
      "publisher": "Federal Statistical Office FSO",
      "license": "terms_open",
      "issued": "2026-06-02",
      "modified": "2026-11-30",
      "formats": [
        "ods",
        "csv",
        "html",
        "html"
      ],
      "distributionsCount": 4,
      "keywords": [
        "culture-media-information-society-sports",
        "kultur-medien-informationsgesellschaft-sport",
        "culture-medias-societe-de-linformation-sport",
        "cultura-media-societa-dellinformazione-sport"
      ],
      "sourceUrl": "https://opendata.swiss/en/dataset/e-commerce-und-e-banking1"
    },
    {
      "id": "ch:staatsausgaben-nach-aufgabenbereichen-cofog6",
      "portal": "opendata.swiss",
      "country": "CH",
      "title": "Expenditure of general government by function (COFOG)",
      "description": "This dataset presents the annual figures for the expenditure of general government by function (COFOG), as well as their variation, by institutional sector (general government, central government, state government, local government and social security funds) and classification of the functions of government, since 1995. Descriptions of the variables in the CSV file are available in the Appendix.",
      "publisher": "Federal Statistical Office FSO",
      "license": "terms_open",
      "issued": "2024-02-02",
      "modified": "2026-11-30",
      "formats": [
        "html",
        "html",
        "csv",
        "html",
        "html",
        "ods"
      ],
      "distributionsCount": 6,
      "keywords": [
        "national-economy",
        "volkswirtschaft",
        "economie-nationale",
        "economia-nazionale"
      ],
      "sourceUrl": "https://opendata.swiss/en/dataset/staatsausgaben-nach-aufgabenbereichen-cofog6"
    },
    {
      "id": "ch:informationen-zur-zuganglichkeit-offentlicher-gebaude-der-stadt-zurich",
      "portal": "opendata.swiss",
      "country": "CH",
      "title": "Informationen zur Zugänglichkeit öffentlicher Gebäude der Stadt Zürich",
      "description": "Dieser Datensatz enthält Informationen zur Zugänglichkeit öffentlicher Gebäude, die von Pro Infirmis erfasst wurden. Abgedeckt werden verschiedene Aspekte der Zugänglichkeit, darunter Rollstuhlgängigkeit, Zugänglichkeit für Menschen mit Seh- oder kognitiver Beeinträchtigung.",
      "publisher": "City of Zurich",
      "license": "terms_open",
      "issued": "2026-06-01",
      "modified": "2026-11-28",
      "formats": [
        "csv"
      ],
      "distributionsCount": 1,
      "keywords": [
        "api",
        "barrierefreiheit",
        "gebaeude",
        "github",
        "parkplatz",
        "rollstuhl",
        "tabelle",
        "wc"
      ],
      "sourceUrl": "https://opendata.swiss/en/dataset/informationen-zur-zuganglichkeit-offentlicher-gebaude-der-stadt-zurich"
    },
    {
      "id": "ch:landwirtschaftsbetriebe-benutzte-digitalisierung-grunde-risiken-und-vorg",
      "portal": "opendata.swiss",
      "country": "CH",
      "title": "Exploitations agricoles: digitalisation utilisée, risques et utilisation prévue selon la classe de taille SAU",
      "description": "Ce dataset présente le nombre d'exploitations agricoles selon la classe de taille de la surface agricole utile et la digitalisation employée, en 2020.",
      "publisher": "Federal Statistical Office FSO",
      "license": "terms_open",
      "issued": "2021-11-23",
      "modified": "2026-11-30",
      "formats": [
        "service",
        "html",
        "html",
        "service"
      ],
      "distributionsCount": 4,
      "keywords": [
        "agriculture-and-forestry",
        "land--und-forstwirtschaft",
        "agriculture-et-sylviculture",
        "agricoltura-e-selvicoltura"
      ],
      "sourceUrl": "https://opendata.swiss/en/dataset/landwirtschaftsbetriebe-benutzte-digitalisierung-grunde-risiken-und-vorgesehene-nutzung-nach-gr"
    },
    {
      "id": "ch:hepatitis-e",
      "portal": "opendata.swiss",
      "country": "CH",
      "title": "Hepatitis E",
      "description": "Data on the spread and development of hepatitis E infections and cases in Switzerland and the Principality of Liechtenstein. You will find data on cases from the mandatory reporting system.",
      "publisher": "Communicable Diseases Division",
      "license": "terms_open",
      "issued": "2025-08-12",
      "modified": "2026-11-25",
      "formats": [
        "csv"
      ],
      "distributionsCount": 1,
      "keywords": [
        "hepatitis-e-foph",
        "hepatitis-e-bag",
        "hepatite-e-ofsp",
        "epatite-e-ufsp"
      ],
      "sourceUrl": "https://opendata.swiss/en/dataset/hepatitis-e"
    },
    {
      "id": "ch:nettoaufwand-allgemeine-verwaltung-fr-einw",
      "portal": "opendata.swiss",
      "country": "CH",
      "title": "Nettoaufwand allgemeine Verwaltung [Fr./Einw.]",
      "description": "Bruttoaufwand - Bruttoertrag (der Laufenden Rechnung). Aussage: Durch Steuern zu finanzierender Anteil des betreffenden Hauptaufgabenbereichs. Grundlage ist die Konsolidierte Gemeinde. Der Haushalt der Schulgemeinde wird dabei anteilsmässig in den Haushalt der poltischen Gemeinden umgelegt. Umstellung des Rechnungsmodells von HRM1 auf HRM2 ab Rechnungsjahr 2019.",
      "publisher": "Amt für Statistik und Daten Kanton Zürich",
      "license": "terms_open",
      "issued": "2016-01-20",
      "modified": "2026-03-28",
      "formats": [
        "csv"
      ],
      "distributionsCount": 1,
      "keywords": [
        "nichtweitergefuehrt",
        "gemeindeverwaltung",
        "bezirke",
        "finanzaufwand",
        "kantonzuerich",
        "oeffentlichefinanzen",
        "gemeindefinanzen",
        "gemeinden"
      ],
      "sourceUrl": "https://opendata.swiss/en/dataset/nettoaufwand-allgemeine-verwaltung-fr-einw"
    },
    {
      "id": "ch:mitarbeitende-kantonale-verwaltung-zug",
      "portal": "opendata.swiss",
      "country": "CH",
      "title": "Mitarbeitende kantonale Verwaltung Zug",
      "description": "Anzahl Mitarbeitende inklusive den kantonalen Lehrpersonen nach Direktionen und Geschlecht (ohne Aushilfen und Hilfskräfte), Jahre 2012 bis 2024. Jeweils am Stichtag 31.12. Ab 2014 neu inkl. befristet angestellter Lehrpersonen, die im Hauptamt verbucht werden. Ab 2015 neu inkl. Reinigungspersonal. (QUELLE: Kanton Zug, Personalamt)",
      "publisher": "Canton of Zug",
      "license": "terms_open",
      "issued": "2024-12-02",
      "modified": "2025-09-17",
      "formats": [
        "csv",
        "json"
      ],
      "distributionsCount": 2,
      "keywords": [
        "beschaftigung",
        "kantonale-verwaltung"
      ],
      "sourceUrl": "https://opendata.swiss/en/dataset/mitarbeitende-kantonale-verwaltung-zug"
    },
    {
      "id": "eu:public-sector-facility-time-publication",
      "portal": "data.europa.eu",
      "country": "EU",
      "title": "Public Sector Facility Time Publication",
      "description": "Public Sector Facility Time Publication of Trade Union Facilities data derived from records held on trade union representatives both at branch and local level.",
      "publisher": "Manchester City Council",
      "license": "https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/",
      "issued": "",
      "modified": "",
      "formats": [
        "csv",
        "json"
      ],
      "distributionsCount": 2,
      "keywords": [
        "european-union",
        "dcat-ap",
        "accessibility"
      ],
      "sourceUrl": "https://data.europa.eu/data/datasets/public-sector-facility-time-publication?locale=en"
    },
    {
      "id": "eu:dwp_equality_duty_report",
      "portal": "data.europa.eu",
      "country": "EU",
      "title": "DWP Public Sector Equality Duty report",
      "description": "Under the Public Sector Equality Duty, part of the Equality Act 2010, as a public body the Department for Work and Pensions has a specific duty to publish relevant proportionate information to demonstrate our compliance. This report contains both DWP customer and employee information looking at this issue. ",
      "publisher": "Department for Work and Pensions",
      "license": "http://reference.data.gov.uk/id/open-government-licence",
      "issued": "",
      "modified": "",
      "formats": [
        "CSV",
        "CSV",
        "CSV",
        "CSV",
        "CSV",
        "CSV",
        "CSV",
        "CSV",
        "CSV",
        "CSV",
        "CSV",
        "CSV",
        "CSV",
        "CSV",
        "CSV",
        "CSV",
        "CSV",
        "CSV",
        "CSV",
        "CSV",
        "CSV",
        "CSV",
        "CSV",
        "CSV",
        "CSV",
        "CSV",
        "CSV",
        "CSV",
        "CSV",
        "CSV",
        "CSV",
        "CSV",
        "CSV",
        "CSV",
        "CSV",
        "CSV",
        "CSV",
        "CSV",
        "CSV",
        "CSV"
      ],
      "distributionsCount": 40,
      "keywords": [
        "european-union",
        "dcat-ap",
        "accessibility"
      ],
      "sourceUrl": "https://data.europa.eu/data/datasets/dwp_equality_duty_report?locale=en"
    },
    {
      "id": "eu:public-sector-apprenticeship-data-publication",
      "portal": "data.europa.eu",
      "country": "EU",
      "title": "Public Sector Apprenticeship Data Publication",
      "description": "This data set includes workforce information on Public Sector Apprenticeship Data for a number of measures listed in the metadata.",
      "publisher": "Manchester City Council",
      "license": "CC-BY-4.0",
      "issued": "",
      "modified": "",
      "formats": [
        "csv",
        "json"
      ],
      "distributionsCount": 1,
      "keywords": [
        "european-union",
        "dcat-ap",
        "accessibility"
      ],
      "sourceUrl": "https://data.europa.eu/data/datasets/public-sector-apprenticeship-data-publication?locale=en"
    },
    {
      "id": "eu:https-doi-org-10-5878-002396",
      "portal": "data.europa.eu",
      "country": "EU",
      "title": "ISSP 2006 - Role of government IV: Sweden",
      "description": "This survey is the Swedish part of the 2006 'International Social Survey Program' (ISSP), and it is the second time Sweden participates in an ISSP-survey focusing on the role of government. Purpose: ISSP aims to design and implement internationally comparable attitude surveys. The study in 2006 investigating the Role of Government.",
      "publisher": "Umeå universitet",
      "license": "CC-BY-4.0",
      "issued": "2009-08-28",
      "modified": "2024-04-12",
      "formats": [
        "csv",
        "json"
      ],
      "distributionsCount": 1,
      "keywords": [
        "POLITISK EXTREMISM",
        "OFFENTLIG SEKTOR",
        "PUBLIC EXPENDITURE",
        "SOCIAL TRYGGHET",
        "INRIKESPOLITIK",
        "SOCIAL SECURITY",
        "GOVERNMENT ROLE",
        "PUBLIC SERVICES"
      ],
      "sourceUrl": "https://data.europa.eu/data/datasets/https-doi-org-10-5878-002396?locale=en"
    },
    {
      "id": "eu:94067d11-765e-4797-8db5-cccd88fc2d2b",
      "portal": "data.europa.eu",
      "country": "EU",
      "title": "PSA01 - Public Sector Average Weekly Earnings (1988 to 2008)",
      "description": "Public Sector Average Weekly Earnings (1988 to 2008)",
      "publisher": "Central Statistics Office",
      "license": "https://creativecommons.org/licenses/by/4.0/",
      "issued": "2021-07-09",
      "modified": "2022-01-03",
      "formats": [
        "CSV",
        "PX",
        "JSON-STAT",
        "Excel XLSX"
      ],
      "distributionsCount": 4,
      "keywords": [
        "earnings",
        "cso",
        "PSA01"
      ],
      "sourceUrl": "https://data.europa.eu/data/datasets/94067d11-765e-4797-8db5-cccd88fc2d2b?locale=en"
    },
    {
      "id": "eu:bb5365e9-15c8-438a-8447-44ceda274c93",
      "portal": "data.europa.eu",
      "country": "EU",
      "title": "Infoportal Accessibility - Public WC in Facilities (WFS Service)",
      "description": "In the Infoportal Accessibility, facilities with public use are: - barrier-free accessibility and accessibility - the equipment with barrier-free toilets and their characteristics - the provision of technical aids for persons with disabilities; - special offers and services for people with disabilities. For each recorded facility there is detailed information, each of which is summarized on its own website. All infor",
      "publisher": "Publications Office of the European Union",
      "license": "CC-BY-4.0",
      "issued": "2026-09-11",
      "modified": "2020-04-30",
      "formats": [
        "WFS"
      ],
      "distributionsCount": 1,
      "keywords": [
        "infoFeatureAccessService",
        "opendata",
        "OGC::WFS"
      ],
      "sourceUrl": "https://data.europa.eu/data/datasets/bb5365e9-15c8-438a-8447-44ceda274c93?locale=en"
    },
    {
      "id": "eu:848b8d77-de2c-4f3a-b66b-e24b44536e09",
      "portal": "data.europa.eu",
      "country": "EU",
      "title": "Infoportal Accessibility - Public WC in Facilities (WMS Service)",
      "description": "In the Infoportal Accessibility, facilities with public use are: - barrier-free accessibility and accessibility - the equipment with barrier-free toilets and their characteristics - the provision of technical aids for persons with disabilities; - special offers and services for people with disabilities. For each recorded facility there is detailed information, each of which is summarized on its own website. All infor",
      "publisher": "Publications Office of the European Union",
      "license": "CC-BY-4.0",
      "issued": "2026-08-20",
      "modified": "2020-04-30",
      "formats": [
        "WMS"
      ],
      "distributionsCount": 1,
      "keywords": [
        "infoMapAccessService",
        "OGC::WMS",
        "opendata"
      ],
      "sourceUrl": "https://data.europa.eu/data/datasets/848b8d77-de2c-4f3a-b66b-e24b44536e09?locale=en"
    },
    {
      "id": "eu:df743dde-1326-4871-a9f1-5dd77d32f19f",
      "portal": "data.europa.eu",
      "country": "EU",
      "title": "PSQ01 - Employment and Earnings in Public Sector (1988Q1 to 2009Q3)",
      "description": "Employment and Earnings in Public Sector (1988Q1 to 2009Q3)",
      "publisher": "Central Statistics Office",
      "license": "https://creativecommons.org/licenses/by/4.0/",
      "issued": "2021-07-09",
      "modified": "2022-01-03",
      "formats": [
        "CSV",
        "JSON-STAT",
        "Excel XLSX",
        "PX"
      ],
      "distributionsCount": 4,
      "keywords": [
        "earnings",
        "cso",
        "PSQ01"
      ],
      "sourceUrl": "https://data.europa.eu/data/datasets/df743dde-1326-4871-a9f1-5dd77d32f19f?locale=en"
    },
    {
      "id": "eu:ine-0007319",
      "portal": "data.europa.eu",
      "country": "EU",
      "title": "Share of managers in the general government sector (%)",
      "description": "Share of managers in the general government sector (%) by gender, age group, position and subsector of administration; Annual - Directorate-General for Administration and Public Employment https://www.ine.pt/xurl/indx/0007319",
      "publisher": "Instituto Nacional de Estatística",
      "license": "https://creativecommons.org/licenses/by/4.0/",
      "issued": "",
      "modified": "2026-09-29",
      "formats": [
        "JSON",
        "JSON"
      ],
      "distributionsCount": 2,
      "keywords": [
        "publico",
        "www-ine-pt",
        "dirigentes",
        "ine",
        "proporcao",
        "administracoes-publicas",
        "administracao-central"
      ],
      "sourceUrl": "https://data.europa.eu/data/datasets/ine-0007319?locale=en"
    },
    {
      "id": "eu:fa1fedf9-1e3c-4cbf-a4a6-0b74e8b830c0",
      "portal": "data.europa.eu",
      "country": "EU",
      "title": "Accessibility data",
      "description": "Contains information on stops that are accessible to people with a handicap or reduced mobility. C = conforme (the stop is compliant and you can move without help) P = praticable (the assistance of a person may be necessary to embark or disembark) ",
      "publisher": "TEC",
      "license": "CC-BY-4.0",
      "issued": "2022-10-19",
      "modified": "2024-12-18",
      "formats": [
        "Excel XLS"
      ],
      "distributionsCount": 1,
      "keywords": [
        "european-union",
        "dcat-ap",
        "accessibility"
      ],
      "sourceUrl": "https://data.europa.eu/data/datasets/fa1fedf9-1e3c-4cbf-a4a6-0b74e8b830c0?locale=en"
    },
    {
      "id": "pl:183-inwentaryzacja-publicznych-punktow-dostepu-do-internetu-",
      "portal": "dane.gov.pl",
      "country": "PL",
      "title": "Inwentaryzacja publicznych punktów dostępu do internetu w Polsce",
      "description": "ich wykorzystywania oraz potrzeb związanych z dalszym ich rozwojem, gdyż wraz ze wzrostem dostępności łączy",
      "publisher": "Instytucja Publiczna RP (#333)",
      "license": "CC0 1.0",
      "issued": "2015-05-18",
      "modified": "2024-03-19",
      "formats": [
        "pdf"
      ],
      "distributionsCount": 1,
      "keywords": [
        "raport",
        "tekst"
      ],
      "sourceUrl": "https://dane.gov.pl/pl/dataset/183,inwentaryzacja-publicznych-punktow-dostepu-do-internetu-w-polsce"
    },
    {
      "id": "pl:990-wykaz-kandydatow-na-ekspertow-w-ramach-dziaania-21-oraz-",
      "portal": "dane.gov.pl",
      "country": "PL",
      "title": "wykaz kandydatów na ekspertów w ramach  Działania 2.1 oraz 2.2",
      "description": "wykaz ekspertów - Działanie 2.1 \"Wysoka dostępność i jakość e-usług publicznych\" oraz 2.2",
      "publisher": "Instytucja Publiczna RP (#110)",
      "license": "CC0 1.0",
      "issued": "2017-12-27",
      "modified": "2024-03-19",
      "formats": [
        "xlsx"
      ],
      "distributionsCount": 1,
      "keywords": [
        "ekspert",
        "wykaz",
        "cyfryzacja"
      ],
      "sourceUrl": "https://dane.gov.pl/pl/dataset/990,wykaz-kandydatow-na-ekspertow-w-ramach-dziaania-21-oraz-22"
    },
    {
      "id": "pl:997-wykaz-kandydatow-na-ekspertow-wyznaczonych-przez-ministr",
      "portal": "dane.gov.pl",
      "country": "PL",
      "title": "Wykaz kandydatów na ekspertów wyznaczonych przez Ministra Cyfryzacji",
      "description": "\"Wysoka dostępność i jakość e-usług publicznych\" oraz Działania 2.2 \"Cyfryzacja procesów back-office",
      "publisher": "Instytucja Publiczna RP (#110)",
      "license": "CC0 1.0",
      "issued": "2017-12-27",
      "modified": "2024-03-19",
      "formats": [
        "xlsx"
      ],
      "distributionsCount": 1,
      "keywords": [
        "cyfryzacja",
        "wykaz",
        "ekspert"
      ],
      "sourceUrl": "https://dane.gov.pl/pl/dataset/997,wykaz-kandydatow-na-ekspertow-wyznaczonych-przez-ministra-cyfryzacji"
    },
    {
      "id": "pl:1001-wykaz-kandydatow-na-ekspertow-w-ramach-dziaania-21-oraz-",
      "portal": "dane.gov.pl",
      "country": "PL",
      "title": "wykaz kandydatów na ekspertów w ramach Działania 2.1 oraz 2.2_dziedzina analiza finansowa i ekonomiczna",
      "description": "wykaz ekspertów - Działanie 2.1 \"Wysoka dostępność i jakość e-usług publicznych\" oraz 2.2",
      "publisher": "Instytucja Publiczna RP (#110)",
      "license": "CC0 1.0",
      "issued": "2017-12-27",
      "modified": "2024-03-19",
      "formats": [
        "xlsx"
      ],
      "distributionsCount": 1,
      "keywords": [
        "cyfryzacja",
        "wykaz",
        "ekspert"
      ],
      "sourceUrl": "https://dane.gov.pl/pl/dataset/1001,wykaz-kandydatow-na-ekspertow-w-ramach-dziaania-21-oraz-22_dziedzina-analiza-finansowa-i-ekonomiczna"
    },
    {
      "id": "pl:1036-bank-danych-lokalnych",
      "portal": "dane.gov.pl",
      "country": "PL",
      "title": "Bank Danych Lokalnych - BDL",
      "description": "o dostępności danych z wielu dziedzin pogrupowanych w kategorie, zgodnie z programem badań statystycznych",
      "publisher": "Instytucja Publiczna RP (#34)",
      "license": "CC BY 4.0",
      "issued": "2015-06-29",
      "modified": "2025-06-30",
      "formats": [
        "html"
      ],
      "distributionsCount": 1,
      "keywords": [
        "api",
        "BDL",
        "bank danych lokalnych",
        "API BDL"
      ],
      "sourceUrl": "https://dane.gov.pl/pl/dataset/1036,bank-danych-lokalnych"
    },
    {
      "id": "pl:1155-transgraniczny-polsko-czesko-niemiecki-bank-danych-cross",
      "portal": "dane.gov.pl",
      "country": "PL",
      "title": "Transgraniczny polsko-czesko-niemiecki bank danych (Cross-border friendship database – CBFD)",
      "description": ". metadanymi (definicje pojęć, informacje o badanej zbiorowości, przekroje i terminy dostępności",
      "publisher": "Instytucja Publiczna RP (#34)",
      "license": "CC BY 4.0",
      "issued": "2017-01-31",
      "modified": "2023-03-08",
      "formats": [
        "html"
      ],
      "distributionsCount": 1,
      "keywords": [
        "bank danych",
        "transgraniczny bank danych"
      ],
      "sourceUrl": "https://dane.gov.pl/pl/dataset/1155,transgraniczny-polsko-czesko-niemiecki-bank-danych-cross-border-friendship-database-cbfd"
    },
    {
      "id": "pl:1301-program-operacyjny-polska-wschodnia-2014-2020-dokumenty-",
      "portal": "dane.gov.pl",
      "country": "PL",
      "title": "Program Operacyjny Polska Wschodnia 2014-2020 - dokumenty i wytyczne",
      "description": "innowacyjnej przedsiębiorczości oraz na ważne, z punktu widzenia spójności i dostępności",
      "publisher": "Instytucja Publiczna RP (#131)",
      "license": "CC0 1.0",
      "issued": "2018-11-02",
      "modified": "2024-03-19",
      "formats": [
        "pdf"
      ],
      "distributionsCount": 1,
      "keywords": [
        "dostepnosc-cyfrowa",
        "polska"
      ],
      "sourceUrl": "https://dane.gov.pl/pl/dataset/1301,program-operacyjny-polska-wschodnia-2014-2020-dokumenty-i-wytyczne-1"
    },
    {
      "id": "pl:1656-systemy",
      "portal": "dane.gov.pl",
      "country": "PL",
      "title": "Dane dotyczące <mark>dostępności</mark> systemów państwowych w COI</mark>",
      "description": "Dane dotyczące dostępności systemów państwowych w COI",
      "publisher": "Instytucja Publiczna RP (#124)",
      "license": "CC0 1.0",
      "issued": "2019-07-03",
      "modified": "2024-03-19",
      "formats": [
        "xlsx"
      ],
      "distributionsCount": 1,
      "keywords": [
        "dostępność systemów"
      ],
      "sourceUrl": "https://dane.gov.pl/pl/dataset/1656,systemy"
    }
  ]
};
