---
title: "EUDR Dec 30: Polygon Traceability for Soy, Beef & Coffee"
description: "EUDR guide for Brazilian soy, beef, and coffee: Dec 30, 2026 deadline, > 4 ha polygons in TRACES, DDS, Agro Brasil + Sustentável, and PAA compliance."
datePublished: 2026-12-03
author: "ENSUC Editorial Team"
image: "/images/blog/artigo-eudr-rastreabilidade-poligono-soja-pecuaria-cafe.jpg"
badge: "Rural Guide"
category: "Rural Guide"
readTime: "8 min read"
keywords: "EUDR Brazil December 2026, polygon traceability soy beef coffee, EU Regulation 2023/1115, Agro Brasil Sustentavel, TRACES DDS, deforestation-free compliance, PAA ENSUC"
---

**Starting December 30, 2026, large and medium-sized companies exporting or importing soy, beef, and coffee into the European Union become fully subject to the EU Deforestation Regulation (EUDR — Regulation (EU) 2023/1115), requiring full polygon geolocation for every plot over 4 hectares and a Due Diligence Statement (DDS) filed in TRACES.** For micro and small enterprises (SMEs), enforcement begins on **June 30, 2027**, yet European grain traders, meatpackers, and coffee roasters are already demanding audit-ready land data during current crop origination.

Classified by the European Commission as a **standard-risk** country, Brazil cannot use simplified due diligence: every shipment bound for the EU must prove zero deforestation or forest degradation after the **December 31, 2020** cut-off date — even on land where clearing would be legally permitted under Brazil's Forest Code. To meet this bar without losing EU market access, producers and cooperatives are pairing Brazil's official **Agro Brasil + Sustentável** platform ([MAPA](https://www.gov.br/agricultura/pt-br) and [Embrapa](https://www.embrapa.br/)) with geospatial clean-up structured under [PAA — Rural Property Projects](/paa).

### In a Nutshell: What Changes on December 30, 2026

* **Non-negotiable cut-off date (Dec 31, 2020):** any soy field, cattle pasture, or coffee plot cleared of native forest after December 31, 2020 is barred from EU export, even if covered by a valid Brazilian state clearing permit (ASV).
* **The 4-hectare rule and full cattle lifecycle tracking:** plots larger than **4 hectares** require a complete **polygon** (exact GeoJSON perimeter), while plots up to 4 ha accept a single GPS coordinate (6 decimal places); for beef, geolocation must cover **all** farms and feedlots from birth to slaughter.
* **Brazil's standard-risk tier triggers 3% checks:** *standard risk* requires EU importers to complete all three due diligence steps (data collection, risk assessment, and mitigation), with EU competent authorities inspecting at least **3%** of operators annually.

---

## What Regulation (EU) 2023/1115 (EUDR) Requires in Practice

[Regulation (EU) 2023/1115](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32023R1115) prohibits placing seven commodities — **soy, cattle, coffee, cocoa, wood, rubber, and oil palm** — and their derived products on the EU market unless they meet three cumulative conditions: they are **deforestation-free** after Dec 31, 2020, produced in compliance with **relevant local legislation**, and backed by a **Due Diligence Statement (DDS)** submitted in the EU **TRACES** portal.

For Brazilian producers, the sharpest legal friction lies in the **gap between domestic legality and EU eligibility**. Under Brazil's Forest Code, landowners may legally clear native vegetation above mandatory Legal Reserve thresholds with an official Vegetation Suppression Authorization (ASV). Under the EUDR, however, the **December 31, 2020** cut-off for FAO-defined forest conversion is absolute: post-2020 forest clearing renders that polygon ineligible for Europe, forcing cooperatives and traders to segregate silos and commodity lots.

```
[Farm: > 4 ha Polygons + CAR] ➔ [Agro Brasil + Sustentável / Embrapa Trace]
                 ↓                                       ↓
   Post-Dec 2020 & Legality Check           Audit-Ready Geospatial Package
                 ↓                                       ↓
   [Brazilian Exporter / Coop]   ➔ [EU Importer: DDS Filing in TRACES]
```

---

## Commodity Rules: Soy, Cattle/Beef, and Coffee

Each Brazilian agricultural supply chain faces distinct operational bottlenecks when compiling plot-level polygons and origin proofs prior to shipment:

| Commodity Chain | EUDR Geolocation Requirement | Core Bottleneck in Brazil | Recommended Operational Fix |
| :--- | :--- | :--- | :--- |
| **Soy & Meal** | Full polygon per plot (> 4 ha) linked to the exported lot | Commingling beans from multiple farms in cooperative silos and warehouses | Segregate intake by validated CAR and block lots with post-2020 clearing overlaps |
| **Cattle & Beef** | Polygons for **every** holding (breeding, rearing, fattening, and feedlot) | Tracking only direct slaughterhouse suppliers while missing indirect ranches | Link Animal Transit Guides (GTA) with validated polygons across the full chain |
| **Coffee (Arabica & Conilon)** | Single GPS point (≤ 4 ha) for smallholders or full polygon (> 4 ha) | Fragmented smallholdings lacking updated CAR georeferencing | Collective cooperative onboarding with 6-decimal GPS capture and QR Code passports |

Across biomes, consolidated Atlantic Forest farms and pre-2020 compliant estates in the Cerrado or Amazon enjoy an immediate export advantage. To evaluate your region's environmental profile and turn standing vegetation into additional revenue, visit the [ENSUC Biomes page](/biomas).

---

## Agro Brasil + Sustentável, CAR, and TRACES: Integrating the Data

**Agro Brasil + Sustentável (AB+S)** — built by Brazil's Ministry of Agriculture (MAPA) alongside Serpro and Embrapa — is the official federal platform that screens rural polygons for socio-environmental compliance before data is shared with EU buyers. Free to access via a Gov.br account, it cross-checks **Rural Environmental Registry (CAR/SICAR)** boundaries against environmental embargoes, conservation units, indigenous lands, quilombola territories, and post-December 31, 2020 deforestation alerts.

Paired with **Embrapa Trace**, AB+S generates a verifiable technical report and QR Code digital passport, keeping strategic farm data under Brazilian sovereignty while supplying EU importers with TRACES-ready coordinates.

However, a basic CAR receipt must never be mistaken for automatic EU compliance. Because CAR is self-declared, polygons often suffer from **boundary overlaps** with neighboring farms, vertex errors, or discrepancies against SIGEF/INCRA land titles — defects that trigger automated *sanity check* flags in TRACES and stall customs clearance at European ports.

---

## Action Checklist to Prevent Export Blocks and Monetize Zero-Deforestation

Producers and exporters aiming for uninterrupted EU market access after December 30, 2026 should execute four immediate governance steps:

1. **Clean Up & Rectify CAR Polygons:** resolve boundary overlaps and align GeoJSON/Shapefile files for every plot (> 4 ha) and point (≤ 4 ha) with actual production perimeters and Permanent Preservation Areas (APPs).
2. **Run Post-2020 Satellite Back-Audits:** cross-check productive polygons against high-resolution December 2020 satellite baselines (Prodes, MapBiomas, and Sentinel-2) to document zero recent clearing and archive audit evidence.
3. **Segregate Physical Flows at Silos & Meatpackers:** ensure EUDR-eligible soy, coffee, or cattle are never mixed in transit or storage with unverified lots (including indirect cattle suppliers).
4. **Monetize Zero-Deforestation via Carbon Assets:** estates with intact Legal Reserves and zero post-2020 clearing have already cleared the hardest land-tenure hurdle demanded by carbon buyers. Enrolling these farms in [PAA — Rural Property Projects](/paa) unlocks soil carbon (VM0042), reforestation (ARR), or forest surplus revenue alongside export premiums.

To estimate how environmental compliance and native vegetation conservation can generate carbon credit income on your property, test scenarios in the [ENSUC Carbon Simulator](/simulador).

---

## Frequently Asked Questions

**What are the exact EUDR enforcement dates for large, medium, and small businesses?**
Regulation (EU) 2023/1115 takes effect on **December 30, 2026** for large and medium-sized operators and traders, and on **June 30, 2027** for micro and small enterprises (SMEs). However, Brazilian producers supplying large European traders must deliver polygon data well ahead of the December 2026 cutoff.

**What happens if a plot is larger than 4 hectares and only a single GPS point is submitted?**
The EU TRACES portal will reject the Due Diligence Statement (DDS). For any plot exceeding **4 hectares**, the EUDR mandates a **full georeferenced polygon** (latitude/longitude coordinates to at least 6 decimal places tracing the full perimeter). A single point is only valid for plots of 4 hectares or less.

**Can soy or beef from an area legally cleared in 2022 under a Brazilian permit enter the EU?**
No. The EUDR cut-off date of **December 31, 2020** applies regardless of domestic clearing permits. Even if vegetation suppression was fully legal under Brazilian law in 2022, commodities harvested from that specific polygon cannot be placed on the European market.

**How does ENSUC help farms and cooperatives prepare for the EUDR?**
Through [PAA](/paa) geospatial diagnostics, ENSUC's technical team audits and resolves CAR overlaps, verifies post-2020 orbital history, and structures the estate both for EUDR export compliance and carbon credit origination. Request an assessment via [Commercial Contact & Diagnostics](/#contato).
