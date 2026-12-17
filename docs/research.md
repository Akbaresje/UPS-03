# Research notes

Reference material behind the site content and structure. Two inputs: the UPS company
profile (`UPS_Compro_Jul2026_Rev.02.pdf`) and a review of comparable service companies.
Everything published on the site traces back to one of these — nothing was invented.

---

## 1. Company profile inventory

25 pages. Text extracted verbatim, then rewritten for the web (same facts, tighter
sentences, consistent units).

| PDF page | Content | Where it went |
| --- | --- | --- |
| 1 | Cover: positioning "electromechanical equipment services provider", sales office and workshop addresses, phone, email | Footer, contact page, hero metadata |
| 2 | Milestones 2004 → 2025 (EASA 2010, ISO 9001 2012, SBUJPTL 2020, CSMS 2021, ISO 14001 + 45001 2025) | Home timeline, about milestones, footer certificate strip |
| 3 | Product & services overview: assessment, transformer maintenance, electromotor/generator repair | Services page (six service blocks) |
| 4 | Generator electrical assessment: stator tests (PD/TD, ELCID, SWA, bump test, winding resistance, IR/PI), rotor tests (RSO, impedance), excitation system, online/offline | Services → Motor & Generator, project cards |
| 5 | Transformer assessment: online (grounding, load, ultrasonic, DGA, BDV, water, acidity, furan) and offline (IR, winding resistance, TTR, PD/TD, SFRA, DIRANA) | Services → Transformer & Oil; contact form hint |
| 6 | Experience list: Freeport KATO 4,400 kW; Pertamina Drilling ABB 1,600 kW/600 V; Labuan Angin CWP 800 kW/6 kV; Tarahan 125 MVA; Semen Tonasa 70 kV; PLN UPT Bogor oil regeneration; PLN Disjabar 20 kV cable; CNOOC subsea; Donggi Senoro DGA; Sekayan 60 MW; EPCC: KDL battery charger, Djarum 3×1 MW, KPJB DCS PSU | Projects page |
| 7–8 | Workshop repair, re-stacking (132 kW/400 V motor: stator core re-stack + rewinding) | About facilities, home gallery |
| 9 | Labuan Angin CWP 800 kW/6 kV: rewinding, sleeve bearing, onsite commissioning | Project card |
| 10 | Pertamina EP Zona 7 Jatibarang P&M rotary 450 kW/400 V: re-bearing, cleaning, re-varnish, fan mod | Project card |
| 11 | Freeport KATO 4,400 kW overhaul: rotor pull-out/in, inspection, cleaning, bearing | Featured project |
| 12 | Badak NGL 3,300 kW/13.2 kV stator coil recondition | Project card |
| 13 | PLTU Asam Asam 60 MW generator assessment (PD, TD, WRT/IRT/PI, bump test, RSO) | Project card, services test list |
| 14 | ATA Energi 60 MW Meidensha assessment (ELCID, WTD) | Services test list |
| 15 | Andritz Hydro, PLTA Larona 80 MVA/11 kV assessment | Project card (largest generator claim) |
| 16 | OTIS elevator motors, four Jakarta sites | Project card |
| 17 | BASF HVAC cooling tower: gearbox, blade balancing, shaft fabrication, motor repair | Project card |
| 18 | Vale TT21 60 MVA/6.6 kV transformer repair | Project card |
| 19 | PLN GI Cibinong 60 MVA 150/20 kV re-gasket (OLTC, tank, valve, radiator, Buchholz, oil purification) | Project card |
| 20 | Komipo / KPJB Tanjung Jati B units 3 & 4, DCS PSU fabrication & installation | Project card (EPCC) |
| 21 | Pertamina EP Aset-5 Balikpapan, Aset-2 Prabumulih transformer assessment (BDV, THD, oil analysis) | Services → Transformer |
| 22 | Oil regeneration experience: Semen Tonasa, GI Cibinong, Semarang, Racaekek, Bogor | Project card |
| 23 | MV cable assessment: PD per IEEE 400.3-2006, tan delta, withstand, fault locator, mapping; clients PLN, CNOOC, Holcim Cilacap, Haleyora, Pertamina | Services → MV Cable, project cards |
| 24 | Four-step reliability model: baseline → preventive → predictive → risk-based asset management | Home process strip, services approach section |
| 25 | Closing | — |

### Facts to keep consistent

- Founded **2004**; EASA member **2010**; ISO 9001 since **2012**; SBUJPTL **2020**;
  CSMS High Risk **2021**; ISO 14001 + ISO 45001 **2025**.
- Motor capability **up to 13.2 kV / 4.4 MW**; transformer overhaul **up to 125 MVA**;
  generator assessment **up to 80 MVA**; MV cable **20–40 kV**.
- Three phone numbers: (021) 8686 3110, (021) 2971 5842, (021) 8686 1733.
- WhatsApp **+62 818-116-968**; `sales@` for quotations, `care@` for after-sales.
- The PDF address says "Talavera Office Park Lt28"; the site spells it out as Lt. 28 for
  readability. Workshop address is unchanged.

### Deliberate edits to source copy

The profile and old website contain typos and compressed phrasing ("Oscillosgraph",
"Racaekek", "Dissolve Gas Analysis", "Holchim"). Corrected to standard industry terms:
RSO, Rancaekek, dissolved gas analysis, Holcim. Where the PDF lists a client without a
plant, the site names the client only — no invented locations.

---

## 2. Competitor review

Looked at how Sulzer and IPS (Integrated Power Services) present the same services, plus
the existing UPS site for continuity.

### Sulzer — electromechanical services

- Service pages split by asset (motors, generators, transformers, switchgear) with a
  short "capabilities" list and a dense specifications table.
- Heavy emphasis on **in-house vs field service** as two distinct buying paths.
- Case studies are one paragraph plus a spec line (asset, rating, location, outcome).
- Trust signals sit high: years in operation, number of service centers, certifications,
  OEM agreements.

### IPS — technical field services

- Very action-oriented: "24/7 emergency support", "request a quote", phone number in the
  header.
- Content organized around **failure modes and symptoms** ("vibration, overheating,
  insulation failure"), which maps to how plant engineers actually search.
- Strong use of process diagrams and numbered steps.
- Industries are a first-class navigation axis (power, oil & gas, mining, water).

### Existing upscompany.co.id

- Correct core content but weak hierarchy: long paragraphs, inconsistent headings,
  duplicated navigation, typos, and no clear conversion path.
- Contact data and project list are accurate; wording is the main liability.

### What we borrowed

| Pattern | Applied as |
| --- | --- |
| Asset-based service split | Six service blocks, each with scope + test list |
| In-house vs on-site paths | "Workshop / On-site" labels on project cards and service copy |
| Spec-line case studies | `proj-card` with client, scope, and 2–3 spec chips |
| Symptom-led entry | Contact page asks for nameplate data, symptoms, or test results |
| Numbered process | 4-step strip on home, 4-step reliability model on services |
| Trust band near top | Certificate marquee under the hero |
| Persistent contact CTA | Header quote button, floating WhatsApp, CTA band per page |

### What we avoided

- Invented response times, headcounts, or service-center counts. Only facts from the PDF.
- Stock photography. All images come from the company's own profile.
- Generic "solutions" language; copy stays specific about equipment and test methods.
- A blog or news section with no source material to fill it.

---

## 3. Design direction

- **Palette** — deep navy/petrol backgrounds (`#05151e` family) to read as industrial and
  technical, brand green `#45c34a` for verification/positive states, orange `#f58220`
  used sparingly for the logo dot and highlights.
- **Type** — Space Grotesk for display (engineered, slightly technical), Inter for body.
  Large headline scale with tight tracking; small uppercase eyebrows for section labels.
- **Layout** — 12-column container, generous vertical rhythm, alternating light/dark
  bands so long pages stay scannable.
- **Imagery** — real workshop and site photography, darkened with gradients for text
  contrast rather than decorative overlays.
- **Motion** — short reveal-on-scroll and hover lifts only; no parallax or autoplay.

## 4. Open questions for the client

1. Confirm whether the sales office is still at Talavera Lt. 28 and whether the phone
   numbers are current.
2. Provide higher-resolution project photos where the PDF only has small images.
3. Confirm permission to publish client names on a public website (some are listed in
   the PDF, but a written OK is safer for PLN, Freeport, and Pertamina).
4. Decide whether English needs indexable URLs (`/en/`) or the current in-page toggle is
   sufficient.
5. Choose the production domain for `sitemap.xml` and Open Graph absolute URLs.
