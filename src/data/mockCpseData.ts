/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface CpseLegacyCode {
  id: string;
  cpseName: string;
  sector: string;
  system: string;
  materialCode: string;
  rawDescription: string;
  stockQty: number;
  unit: string;
  unitPriceInr: number;
  location: string;
  specAttributes: Record<string, string>;
}

export const DUPLICATE_ASSET_CASE = {
  assetName: "2-Inch Stainless Steel 316 Flanged Ball Valve Class 150",
  unifiedNid: "NID-40-14-02-08901",
  physicalReality: "Identical physical item sourced independently by 5 CPSEs under different legacy identifiers",
  examples: [
    {
      cpseName: "CPCL (Chennai Petroleum)",
      sector: "Refining & Petrochemicals",
      system: "SAP ERP ECC 6.0",
      materialCode: "CPCL-M-VL-004812",
      rawDescription: "VALVE BALL FLG 2IN SS316 CL150 RF FB LEVER OP",
      stockQty: 42,
      unit: "NOS",
      unitPriceInr: 18450,
      location: "Manali Refinery Yard 4",
      specNotes: "Full bore, ASME B16.5 flange, 150# rating"
    },
    {
      cpseName: "ONGC (Oil & Natural Gas)",
      sector: "Exploration & Production",
      system: "IBM Maximo Asset Mgmt",
      materialCode: "ONGC/OFF/4492-B",
      rawDescription: "VLV,BALL,2\",150#,RF,SS316,FLGD,ANSI-B16.5",
      stockQty: 88,
      unit: "EA",
      unitPriceInr: 21200,
      location: "Mumbai Offshore Base - Nhava",
      specNotes: "Matches ANSI B16.5, Class 150, CF8M/316"
    },
    {
      cpseName: "BHEL (Heavy Electricals)",
      sector: "Heavy Engineering",
      system: "In-house Oracle ERP",
      materialCode: "BHEL-18990421",
      rawDescription: "BALL VALVE SS 50MM NB 150LBS FLANGED END",
      stockQty: 15,
      unit: "NUM",
      unitPriceInr: 19800,
      location: "Tiruchirappalli Boiler Aux Plant",
      specNotes: "DN50 (2-inch equivalent), 150 lbs, SS grade"
    },
    {
      cpseName: "SAIL (Steel Authority)",
      sector: "Steel & Metallurgy",
      system: "SAP S/4HANA",
      materialCode: "SAIL-MTR-90412",
      rawDescription: "FLANGED 2INCH STAINLESS BALL VALVE #150 CLASS",
      stockQty: 34,
      unit: "PC",
      unitPriceInr: 17900,
      location: "Bhilai Steel Plant Store 12",
      specNotes: "2\" flange mount, SS316 body, manual lever"
    },
    {
      cpseName: "NTPC (Power Generation)",
      sector: "Thermal & Renewable Power",
      system: "SAP ERP",
      materialCode: "NTPC-GEN-002934",
      rawDescription: "VALVE,BALL,FLANGE,DN50,PN20,SS316 BODY",
      stockQty: 60,
      unit: "NOS",
      unitPriceInr: 19100,
      location: "Ramagundam STPP Central Warehouse",
      specNotes: "PN20 / Class 150 rating, DN50 nominal bore"
    }
  ]
};

export const NORMALIZATION_SAMPLE = {
  raw: 'VLV BL 2" SS-316 150# FLG RF LEVER OP TEMP -29TO200C',
  normalized: {
    category: "Valves / Ball Valves",
    attributes: {
      valve_type: "Ball Valve",
      nominal_size: "50.8 mm (2 in)",
      material_grade: "SS316 / CF8M",
      pressure_class: "Class 150 (PN20)",
      end_connection: "Flanged Raised Face (RF)",
      operation: "Manual Lever Operated",
      min_temperature: "-29 °C",
      max_temperature: "200 °C",
      design_standard: "ASME B16.34 / API 608"
    },
    unitConversions: [
      { from: '2" (inches)', to: "50.8 mm (metric standard)" },
      { from: "150# (Class rating)", to: "PN20 / 19.6 bar" },
      { from: "SS-316 (shorthand)", to: "AISI 316 / ASTM A351 CF8M" }
    ]
  }
};

export const NID_SEGMENTS = [
  {
    code: "40",
    label: "Segment",
    digits: "2 digits",
    description: "Broad industrial division matching UNSPSC / eCl@ss Level 1",
    value: "Distribution & Piping Systems",
    standard: "UNSPSC Segment 40"
  },
  {
    code: "14",
    label: "Family",
    digits: "2 digits",
    description: "Functional equipment family within piping",
    value: "Fluid & Gas Control Valves",
    standard: "UNSPSC Family 14"
  },
  {
    code: "02",
    label: "Class",
    digits: "2 digits",
    description: "Mechanical valve actuation & closure class",
    value: "Quarter-Turn Ball Valves",
    standard: "UNSPSC Class 02"
  },
  {
    code: "08901",
    label: "Item",
    digits: "5 digits",
    description: "Deterministic sequential item serial (00001 - 99999)",
    value: "Standard Flanged 50mm Ball Valve",
    standard: "Master Catalog Hash Entry"
  }
];

export const TECH_STACK_GROUPS = [
  {
    title: "Frontend & Interface",
    items: [
      { name: "React 19", role: "Component architecture & reactive client states" },
      { name: "Tailwind CSS v4", role: "Design system tokens & industrial blueprint UI" },
      { name: "Radix UI & Lucide", role: "Accessible headless primitives & icon set" },
      { name: "TanStack", role: "Client-side state management & virtualized tables" }
    ]
  },
  {
    title: "Backend & Automation",
    items: [
      { name: "Python / FastAPI", role: "High-throughput asynchronous API microservices" },
      { name: "Async SQLAlchemy", role: "Type-safe database ORM & transaction isolation" },
      { name: "Celery & Redis", role: "Distributed task queues for async sweeper loops" },
      { name: "n8n Workflows", role: "Orchestrated ETL connectors for SAP/Oracle triggers" }
    ]
  },
  {
    title: "AI & Decision Matching",
    items: [
      { name: "spaCy + Pint", role: "Entity recognition & deterministic metric unit conversion" },
      { name: "pgvector Embeddings", role: "Dense vector shortlisting (top 50 candidate retrieval)" },
      { name: "Jev Decision Engine", role: "Fast non-generative calibrated confidence scoring" },
      { name: "Local LLM Fallback", role: "Sovereign on-premise model runner for edge deployments" }
    ]
  },
  {
    title: "Database & Search",
    items: [
      { name: "PostgreSQL 16", role: "Multi-tenant relational database with schema isolation" },
      { name: "pg_trgm", role: "Trigram fuzzy keyword matching for raw item codes" },
      { name: "pgvector", role: "HNSW index for sub-10ms semantic candidate search" },
      { name: "MinIO", role: "S3-compatible sovereign object storage for spec sheets" }
    ]
  },
  {
    title: "Security & Sovereign Cloud",
    items: [
      { name: "OAuth2 / JWT + RBAC", role: "Fine-grained role separation (Operator, Reviewer, Admin)" },
      { name: "Redaction Gateway", role: "Hardware/proxy strip of commercial secrets before AI" },
      { name: "Docker & Nginx", role: "Containerized deployment with zero external dependencies" },
      { name: "Prometheus / Grafana", role: "Audit logging, pipeline throughput & rule veto telemetry" }
    ]
  }
];

export const ROLLOUT_STAGES = [
  {
    number: "01",
    title: "Pilot Onboarding",
    tagline: "Foundational Vault Isolation",
    description: "Deploy private data vaults for 2-3 vanguard CPSEs (e.g., CPCL refinery and ONGC offshore). Conduct secure operator onboarding and establish isolated schema instances.",
    deliverables: [
      "2-3 CPSE tenant schemas provisioned",
      "Safe Entry private vaults active",
      "Operator role-based credentialing",
      "Baseline ERP data export pipelines established"
    ]
  },
  {
    number: "02",
    title: "Data Migration & Benchmark",
    tagline: "Legacy Ingestion & Ground Truth",
    description: "Ingest legacy ERP material masters into private vaults. Run the spaCy + Pint normalization engine and construct a rigorously hand-labeled national catalog accuracy benchmark.",
    deliverables: [
      "Legacy SAP/Maximo column mapping completed",
      "spaCy + Pint entity extraction validated",
      "Hand-labeled evaluation benchmark dataset created",
      "Baseline unit conversion accuracy verified"
    ]
  },
  {
    number: "03",
    title: "Governance Activation",
    tagline: "Calibrated Routing & Rule Guards",
    description: "Activate the confidence-gated routing engine. Enable the deterministic physical dimension rule guards, human-in-the-loop review queues, and complete immutable audit logging.",
    deliverables: [
      "90%+ confidence auto-triage queue enabled",
      "Deterministic spec veto layer operational",
      "CPSE peer review workflow active",
      "Full audit trail for compliance verification"
    ]
  },
  {
    number: "04",
    title: "ERP Integration & Sync-back",
    tagline: "Bidirectional Sovereign Sync",
    description: "Connect native SAP ECC/S4HANA and Oracle ERP adapters. Write assigned NID identifiers back to source enterprise databases as non-disruptive cross-reference attributes.",
    deliverables: [
      "SAP BAPI and Oracle connector integration",
      "Non-destructive NID field write-back",
      "Real-time purchase order cross-reference checks",
      "Inter-CPSE surplus inventory query bridge"
    ]
  },
  {
    number: "05",
    title: "National Rollout & Authority",
    tagline: "Cross-Ministry Federation",
    description: "Scale ingestion across all central PSUs in Oil & Gas, Power, Steel, and Heavy Engineering. Transition governance to a permanent standing National Material Standardization Authority.",
    deliverables: [
      "Pan-CPSE consortium federation",
      "Unified National Material Catalog expansion",
      "Standing NID Governance Board transition",
      "Continuous background deduplication sweeper"
    ]
  }
];
