import rawData from "./data/observatory.json";

interface Opportunity {
  opportunity_id: string;
  title: string;
  category: string;
  domain: string;
  portfolio_status: string;
  track_policy: string;
  readiness_level: number;
  score_gap: number;
  score_verification: number;
  score_data_access: number;
  score_originality: number;
  score_significance: number;
  score_automation: number;
  score_resource_fit: number;
  weighted_total: number;
  priority_rank: number;
  thesis_summary: string;
  why_ranked_here: string;
  primary_datasets: string;
  competing_work_note: string;
  verification_path: string;
  stop_rule: string;
  compute_verdict?: string;
}

interface PublicMedia {
  id: string;
  project_id: string;
  title: string;
  caption: string;
  epistemic_badge: string;
  media_url: string;
}

interface KilledIdeaItem {
  id: string;
  title: string;
  domain: string;
  stage: string;
  category: string;
  reason: string;
  source_kind: string;
}

interface KilledIdeasGraveyard {
  total_screened_factory: number;
  factory_killed: number;
  factory_survived: number;
  historical_tracks_killed: number;
  total_killed_public: number;
  factory_rejection_rate_pct: number;
  category_counts: Record<string, number>;
  items: KilledIdeaItem[];
}

interface CatalogSurvivor {
  idea_id: string;
  title: string;
  domain: string;
  discovery_pillar: string;
  scientific_score: number;
  hook_1_liner: string;
  prior_art_bucket: string;
}

interface ProjectReadiness {
  project_id: string;
  readiness_level: number;
  readiness_label: string;
  untested_dependencies: string;
  next_discriminating_experiment: string;
}

const data = rawData as {
  generated_at_utc: string;
  brand: {
    name: string;
    tagline: string;
    founder: string;
    location: string;
    orcid_id: string;
    email?: string;
    public_contact_note: string;
  };
  scorecard: {
    externally_confirmed_discoveries: number;
    useful_rediscoveries_self_filtered: number;
    unresolved_leads_awaiting_verification: number;
    false_alerts_logged_for_benchmarks: number;
    projects_at_level_5_operational: number;
    datasets_content_verified_total: number;
  };
  opportunities: Opportunity[];
  project_readiness?: ProjectReadiness[];
  public_media: PublicMedia[];
  killed_ideas_graveyard?: KilledIdeasGraveyard;
  discovery_catalog_survivors?: CatalogSurvivor[];
};

interface FeaturedPlate {
  id: string;
  plateCode: string;
  projectId: string;
  title: string;
  badge: string;
  mediaUrl: string;
  summary: string;
  provenance: string;
}

const FEATURED_PLATES: Record<string, FeaturedPlate> = {
  plate01: {
    id: "plate01",
    plateCode: "PLATE 01 · BARE-EARTH LIDAR MORPHOMETRY",
    projectId: "02-impact-core",
    title: "Barringer Crater, Arizona — USGS 3DEP 1 m Bare-Earth LiDAR Positive Control (Impact Crater Benchmark v1.1)",
    badge: "Published v1.1 · EarthArXiv 10.31223/X5ZN79 · Zenodo 10.5281/zenodo.25718898",
    mediaUrl: "./assets/plates/foldout-map-plate.webp",
    summary:
      "Real USGS 3DEP 1 m bare-earth LiDAR elevation model (resampled to a 5 m grid) showing Barringer Crater's measured 593 m rim radius and steep simple-crater bowl. In our published v1.1 benchmark (43/43 SHA-256 verified files), Track 1 falsified 400 m national potential-field screening for buried complex craters (0/1,011 unexplained WA drill-core clusters), while Track 2 zero-training LiDAR morphometry reached 0.968 masked Young/Preserved AUC (0.878 raw unmasked, proving strong mask dependence), failed its karst false-positive gate (2.70% FPR), and found 0 novel impact craters across 11,639 km².",
    provenance: "Open source: USGS 3DEP 1 m Bare-Earth LiDAR (Public Domain) · EarthArXiv Preprint: https://doi.org/10.31223/X5ZN79 · Zenodo Archive: https://doi.org/10.5281/zenodo.25718898 (v1.1.0).",
  },
  plate02: {
    id: "plate02",
    plateCode: "PLATE 02 · MEDIEVAL BOOK BINDINGS",
    projectId: "06-membra-disjecta",
    title: "Recycled 12th-Century Latin Parchment Wrappers — Stadtbibliothek Schaffhausen, Y+ 13 (1513)",
    badge: "2,448 Books Screened · 746 AI-Assisted Plates · 0 Confirmed Yet",
    mediaUrl: "./assets/plates/plate02-manuscript.webp",
    summary:
      "Real Public Domain IIIF scans from Swiss e-rara showing continuous 12th-century Latin parchment leaves (Sermo 67 into Vita S. Gregorii with a red Lombardic G initial) recycled as binding wrappers on a 1513 imprint. Across four audited tracks covering 2,448 valid 1450–1700 printed volumes from six European IIIF libraries (Vatican, Munich, Oxford, Berlin, Vienna, and Swiss e-rara), 746/746 AI-assisted forensic plates under solo oversight surfaced 38 unique fragment volumes: 23 cataloged rediscoveries, 6 open-OPAC candidate omissions, and 9 blind-spot holds (0 externally confirmed novel discoveries pending narrow curatorial inquiries).",
    provenance: "Real IIIF scan: Stadtbibliothek Schaffhausen, Y+ 13 (e-rara.ch, Public Domain Mark, doi:10.3931/e-rara-79837) · Open Archives: BSB MDZ · Vatican DigiVatLib · e-rara · Bodleian · ONB · SBB.",
  },
  plate03: {
    id: "plate03",
    plateCode: "PLATE 03 · PLANETARY GEOLOGY",
    projectId: "02-impact-core",
    title: "Wolfe Creek Crater, Western Australia — Copernicus GLO-30 DEM & Cross-Section Profiles (Benchmark v1.1)",
    badge: "Published v1.1 · Track 1 Negative · Track 2 Karst Gate Fail",
    mediaUrl: "./assets/plates/plate03-crater.webp",
    summary:
      "Real Copernicus GLO-30 digital elevation map and orthogonal W→E and N→S terrain profiles of Wolfe Creek Crater (0.88 km diameter, Western Australia), clearly showing its simple flat alluvial floor and raised rim with no central peak. Rectified v1.1 dual-track benchmark (43/43 SHA-256 verified): Track 1 deterministically falsifies 400 m national potential fields for buried complex craters (localized AUC 0.095–0.175; 0/1,011 unexplained WA drill-core clusters); Track 2 zero-training morphometry reaches 0.9677 masked Young/Preserved AUC (0.8784 raw unmasked), fails Gate 2 on karst (2.70% FPR), and found 0 novel impact craters.",
    provenance: "Open source: Copernicus GLO-30 DEM (ESA) · EarthArXiv Preprint: https://doi.org/10.31223/X5ZN79 · Zenodo Archive: https://doi.org/10.5281/zenodo.25718898 (v1.1.0, ODbL-1.0 / CC-BY-4.0 / MIT).",
  },
};

const ROUTE_ALIASES: Record<string, string> = {
  "": "overview",
  overview: "overview",
  investigations: "investigations",
  portfolio: "investigations",
  plates: "plates",
  results: "plates",
  frontiers: "frontiers",
  status: "frontiers",
  "killed-ideas": "killed-ideas",
  graveyard: "killed-ideas",
  researchers: "researchers",
  methodology: "researchers",
  briefing: "researchers",
};

const KILL_CATEGORY_META: Record<string, { label: string; cls: string }> = {
  ALREADY_DONE: { label: "Already Done", cls: "meta-tag meta-tag-oxide" },
  PHYSICS_SNR: { label: "Physics / Signal Limit", cls: "meta-tag meta-tag-oxide" },
  DATA_MIRAGE: { label: "Data / Access Limit", cls: "meta-tag" },
  DEPRIORITIZED_SCOPE: { label: "Deprioritized / Scope Cut", cls: "meta-tag" },
  CLOSED_NEGATIVE: { label: "Closed Negative", cls: "meta-tag meta-tag-cobalt" },
  MERGED_DUPLICATE: { label: "Merged Duplicate", cls: "meta-tag meta-tag-cobalt" },
  UNVERIFIED_BLIND_SPOT: { label: "Prior-Art Blind Spot", cls: "meta-tag" },
};

const PROJECT_LABELS: Record<string, string> = {
  "01-terra-incognita": "SUB-CANOPY LIDAR & SONAR",
  "02-impact-core": "PLANETARY GEOLOGY",
  "06-membra-disjecta": "MEDIEVAL BINDINGS",
  "12-hum-pitch-78rpm": "ARCHIVAL AUDIO METROLOGY",
};

function esc(s: unknown): string {
  return String(s ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function announce(msg: string): void {
  const el = document.getElementById("sr-status");
  if (el) el.textContent = msg;
}

function classifyDomainGroup(opp: Opportunity): string {
  const hay = `${opp.domain} ${opp.title}`.toLowerCase();
  if (hay.includes("ionosph") || hay.includes("astron") || hay.includes("fireball") || hay.includes("space")) {
    return "sky";
  }
  if (hay.includes("archaeo") || hay.includes("codicology") || hay.includes("manuscript") || hay.includes("archive") || hay.includes("spy") || hay.includes("aviation") || hay.includes("78")) {
    return "heritage";
  }
  if (hay.includes("geology") || hay.includes("radar") || hay.includes("volcano") || hay.includes("karst") || hay.includes("subsurface") || hay.includes("wave") || hay.includes("ocean") || hay.includes("hydrophone")) {
    return "earth";
  }
  return "bio";
}

function friendlyBadge(opp: Opportunity): { text: string; cls: string } {
  const st = opp.portfolio_status.toUpperCase();
  if (st.includes("SCIENTIFIC_HOLD") || st === "HOLD") {
    return { text: "Held · Internal Archive", cls: "meta-tag meta-tag-oxide" };
  }
  if (st.includes("VERIFIED_CLOSEOUT") || st.includes("COMPLETE") || st.includes("PILOT_1000")) {
    return { text: "Audited Benchmark", cls: "meta-tag meta-tag-cobalt" };
  }
  if (st.includes("AWAITING_CUSTODIAN")) {
    return { text: "In Custodian Review", cls: "meta-tag meta-tag-oxide" };
  }
  if (st.includes("ACTIVE")) {
    return { text: "Active Validation", cls: "meta-tag meta-tag-cobalt" };
  }
  if (st.includes("QUEUED_HIGH")) {
    return { text: "Next Frontier · High Priority", cls: "meta-tag" };
  }
  return { text: `Open Archive Track`, cls: "meta-tag" };
}

function renderOrcidBadge(): string {
  const id = (data.brand.orcid_id || "").trim();
  if (!/^\d{4}-\d{4}-\d{4}-\d{3}[\dX]$/.test(id)) return "";
  return `<a class="orcid-link" href="https://orcid.org/${esc(id)}" target="_blank" rel="noopener noreferrer"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="10.5" stroke="currentColor" stroke-width="1.6"/><circle cx="8.5" cy="7.8" r="1.15" fill="currentColor"/><path d="M8.5 10.5v6M11.8 10.5h2.4a3 3 0 0 1 0 6h-2.4v-6Z" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>ORCID ${esc(id)}</a>`;
}

function openPlateModal(title: string, badge: string, mediaUrl: string, caption: string, extraNote = ""): void {
  const dlg = document.getElementById("plate-dialog") as HTMLDialogElement | null;
  const titleEl = document.getElementById("plate-dialog-title");
  const bodyEl = document.getElementById("plate-dialog-body");
  if (!dlg || !titleEl || !bodyEl) return;

  titleEl.textContent = title;
  bodyEl.innerHTML = `
    <div class="dialog-meta-bar">
      <span class="meta-tag meta-tag-cobalt">${esc(badge)}</span>
      <span class="meta-tag">Privacy-Audited Public Exhibit</span>
    </div>
    <img class="dialog-plate-img" src="${esc(mediaUrl)}" alt="${esc(title)}" />
    <p>${esc(caption)}</p>
    ${extraNote ? `<p style="font-family:var(--font-mono);font-size:0.8rem;color:var(--ink-soft)">${esc(extraNote)}</p>` : ""}
  `;
  dlg.showModal();
}

function openOpportunityModal(opp: Opportunity): void {
  const dlg = document.getElementById("project-dialog") as HTMLDialogElement | null;
  const titleEl = document.getElementById("project-dialog-title");
  const bodyEl = document.getElementById("project-dialog-body");
  if (!dlg || !titleEl || !bodyEl) return;

  const badge = friendlyBadge(opp);
  const rd = (data.project_readiness || []).find((r) => r.project_id === opp.opportunity_id);
  titleEl.textContent = opp.title;
  bodyEl.innerHTML = `
    <div class="dialog-meta-bar">
      <span class="${badge.cls}">${esc(badge.text)}</span>
      <span class="meta-tag">${esc(opp.domain)}</span>
      <span class="meta-tag">Readiness L${opp.readiness_level}</span>
    </div>
    <h3>Scientific Thesis</h3>
    <p>${esc(opp.thesis_summary)}</p>
    <h3>Key Empirical Findings &amp; Rationale</h3>
    <p>${esc(opp.why_ranked_here)}</p>
    ${
      rd
        ? `<h3>Verified Maturity vs. Untested Boundaries</h3>
           <ul class="rule-list">
             <li><strong>Current Maturity Status</strong>${esc(rd.readiness_label)}</li>
             <li><strong>Residual Uncertainties &amp; Untested Dependencies</strong>${esc(rd.untested_dependencies)}</li>
             <li><strong>Next Discriminating Validation Step</strong>${esc(rd.next_discriminating_experiment)}</li>
           </ul>`
        : ""
    }
    ${
      opp.opportunity_id === "02-impact-core"
        ? `<div class="action-row" style="margin:0.75rem 0"><a class="btn-ink" href="https://doi.org/10.31223/X5ZN79" target="_blank" rel="noopener noreferrer">Read EarthArXiv Preprint (DOI: 10.31223/X5ZN79) ↗</a><a class="btn-outline" href="https://doi.org/10.5281/zenodo.25718898" target="_blank" rel="noopener noreferrer">Open Zenodo Archive (DOI: 10.5281/zenodo.25718898) ↗</a></div>`
        : ""
    }
    <ul class="rule-list">
      <li><strong>Open Primary Archives</strong>${esc(opp.primary_datasets)}</li>
      <li><strong>Independent Verification Path</strong>${esc(opp.verification_path)}</li>
      <li><strong>Literature &amp; Prior-Art Context</strong>${esc(opp.competing_work_note)}</li>
      <li><strong>Pre-Registered Discipline &amp; Stop Rule</strong>${esc(opp.stop_rule)}</li>
    </ul>
  `;
  dlg.showModal();
}

function renderOverviewDynamicSections(): string {
  const mediaById = new Map(data.public_media.map((m) => [m.id, m]));
  const humFirewall = mediaById.get("p12_paperA_firewall_and_groove_invariance");
  const humSpeed = mediaById.get("p12_speed_error_and_jazz_blues_restoration");
  const humExports = mediaById.get("p12_transatlantic_exports_and_misdating_forensics");
  const humBounded = mediaById.get("p12_uk_1935_1952_bounded_diagnostics");
  const mexicoLidar = mediaById.get("p01_mexico_redacted");
  const sonarPlate = mediaById.get("p01_maritime_redacted");
  const multiPhysics = mediaById.get("p02_aligned_multiphysics");

  const nextFrontiers = [
    data.opportunities.find((o) => o.opportunity_id === "11-tasman-waves"),
    data.opportunities.find((o) => o.opportunity_id === "22-opera-disp-karst-sinkholes"),
    data.opportunities.find((o) => o.opportunity_id === "04-matrix"),
  ].filter(Boolean) as Opportunity[];

  return `
    <section class="monograph-band" aria-labelledby="exhibits-heading">
      <div class="band-header">
        <div>
          <h2 id="exhibits-heading">Selected Exhibits from Open Archives</h2>
          <p class="band-lead">
            Real measurements pulled directly from public archival audio, orbital, geophysical, hydrographic, and museum
            collections—every plate privacy-audited and stripped of sensitive coordinates before release.
          </p>
        </div>
        <a class="btn-outline" href="#plates" data-route="plates">Browse All Evidence Plates →</a>
      </div>
      <div class="datum-ruler" aria-hidden="true"></div>

      <div class="exhibition-stack">
        ${
          humFirewall
            ? `<article class="exhibition-spread">
                <div class="exhibition-plate-box">
                  <button type="button" class="exhibition-plate-btn" data-open-media="${esc(humFirewall.id)}" aria-label="Expand full plate: ${esc(humFirewall.title)}">
                    <img src="${esc(humFirewall.media_url)}" alt="${esc(humFirewall.title)}" loading="lazy" />
                  </button>
                  <div class="exhibition-plate-foot">
                    <span>FIG. 01 · ARCHIVAL AUDIO METROLOGY · 6,706 VALID 78s</span>
                    <span>Click to inspect full resolution</span>
                  </div>
                </div>
                <div class="exhibition-copy">
                  <span class="plate-index-line">ARCHIVAL AUDIO METROLOGY · HELD FOR SPECIALIST REVIEW</span>
                  <h3>Recovering 1925–1955 transfer speed from wall-outlet mains hum</h3>
                  <p>
                    Across 6,706 physics-valid lossless Internet Archive 78 rpm transfers (+171 earlier cross-studio
                    pairs; 13 SHA-256 locks), our 5-guard artifact firewall yields 0.100% (1/1,000; stereo 1/736 = 0.136%)
                    pre-1920 acoustic false positives vs. 4/1,000 raw v3_3 (observed &minus;75% across 3 discordant discs;
                    exact paired McNemar p = 0.25), 45/65 non-pin pairs track f_B = r&middot;f_A under full invariance
                    (33/43 archived / 32/43 across 4 clean anti-aliased resamplers; 20,000-trial selection-aware null
                    p = 5.0e-5), and same-row hum calibration cuts domestic US 60 Hz Classical A4 IQR by &minus;57.5%
                    (&minus;31.2% pooled; non-universal: Australia +5.1%, EU50 +12.0%).
                  </p>
                  <p style="font-size:0.88rem;color:var(--ink-soft)">
                    <strong>Untested &amp; held boundaries:</strong> raw 96 kHz FLACs from Stages 2.0–2.2 were cleared
                    after retaining legacy 4 kHz snippets (residual &plusmn;0.0305 Hz bin shifts cannot be excluded without
                    re-streaming); all 730 plates are AI-assisted under solo oversight pending blinded specialist review;
                    non-IA physical-speed replication is pending; Cook Series 10B is quarantined (0/15 qualified test
                    records); and Paper B (historical pitch &amp; UK grid claims) remains strictly held.
                  </p>
                  <div class="metric-strip">
                    <div class="metric-cell"><strong>0.100% FPR &middot; McNemar p=0.25</strong><span>1/1,000 acoustic &middot; 6,706 valid 78s</span></div>
                    <div class="metric-cell"><strong>45/65 tracking (p = 5.0e-5)</strong><span>32/43 clean-SRC &middot; 24.0 s fail-closed CLI</span></div>
                  </div>
                  <div class="action-row">
                    <button type="button" class="btn-ink" data-open-media="${esc(humFirewall.id)}">Firewall &amp; Groove Proof</button>
                    ${humSpeed ? `<button type="button" class="btn-outline" data-open-media="${esc(humSpeed.id)}">Speed-Bias Collapse</button>` : ""}
                    ${humExports ? `<button type="button" class="btn-outline" data-open-media="${esc(humExports.id)}">Export Forensics</button>` : ""}
                    ${humBounded ? `<button type="button" class="btn-outline" data-open-media="${esc(humBounded.id)}">UK Bounded Hold</button>` : ""}
                    <button type="button" class="btn-outline" data-open-opp="12-hum-pitch-78rpm">Read Dossier</button>
                  </div>
                </div>
              </article>`
            : ""
        }

        ${
          mexicoLidar
            ? `<article class="exhibition-spread exhibition-spread-reverse">
                <div class="exhibition-plate-box">
                  <button type="button" class="exhibition-plate-btn" data-open-media="${esc(mexicoLidar.id)}" aria-label="Expand full plate: ${esc(mexicoLidar.title)}">
                    <img src="${esc(mexicoLidar.media_url)}" alt="${esc(mexicoLidar.title)}" loading="lazy" />
                  </button>
                  <div class="exhibition-plate-foot">
                    <span>FIG. 02 · REDACTED SCALE-ONLY LIDAR</span>
                    <span>Zero coordinates published</span>
                  </div>
                </div>
                <div class="exhibition-copy">
                  <span class="plate-index-line">SUB-CANOPY LIDAR &amp; MARITIME SONAR · CUSTODIAN REVIEW</span>
                  <h3>Uncovering buried earthworks and seafloor targets responsibly</h3>
                  <p>
                    Cross-examining open Mesoamerican bare-earth LiDAR, historical European forest surveys, and
                    Great Lakes multibeam sonar surfaced subtle architectural earthworks and hard acoustic
                    reflectors absent from standard charts. Every sensitive locality remains strictly offline
                    during confidential registry comparison with national heritage custodians.
                  </p>
                  <div class="metric-strip">
                    <div class="metric-cell"><strong>18 active leads</strong><span>In private custodian review</span></div>
                    <div class="metric-cell"><strong>+13.7 dB return</strong><span>29×11 m Great Lakes sonar target</span></div>
                  </div>
                  <div class="action-row">
                    <button type="button" class="btn-ink" data-open-media="${esc(mexicoLidar.id)}">Inspect LiDAR Plate</button>
                    ${sonarPlate ? `<button type="button" class="btn-outline" data-open-media="${esc(sonarPlate.id)}">Inspect Sonar Plate</button>` : ""}
                  </div>
                </div>
              </article>`
            : ""
        }

        ${
          multiPhysics
            ? `<article class="exhibition-spread">
                <div class="exhibition-plate-box">
                  <button type="button" class="exhibition-plate-btn" data-open-media="${esc(multiPhysics.id)}" aria-label="Expand full plate: ${esc(multiPhysics.title)}">
                    <img src="${esc(multiPhysics.media_url)}" alt="${esc(multiPhysics.title)}" loading="lazy" />
                  </button>
                  <div class="exhibition-plate-foot">
                    <span>FIG. 03 · ALIGNED EPSG:3577 MULTI-PHYSICS</span>
                    <span>4,150 WA physical drill cores audited</span>
                  </div>
                </div>
                <div class="exhibition-copy">
                  <span class="plate-index-line">PLANETARY GEOLOGY · PUBLISHED BENCHMARK v1.1</span>
                  <h3>Negative potential-field benchmark &amp; mask-dependent bare-earth LiDAR limits</h3>
                  <p>
                    Rectified v1.1 benchmark (43/43 SHA-256 verified): Track 1 deterministically falsifies this tested
                    400 m national potential-field pipeline on buried complex craters (0/1,011 unexplained WA drill-core
                    clusters; Sed-HO 5 localized AUC 0.095–0.175). Track 2 bare-earth 1 m LiDAR morphometry reaches
                    0.9677 masked Young AUC (0.000 FP/1,000 km&sup2; in forested Missouri) but drops to 0.8784 raw unmasked
                    (7.7&times; more FPs), formally fails Gate 2 on karst (2.70% FPR), and found 0 novel impact craters.
                  </p>
                  <div class="metric-strip">
                    <div class="metric-cell"><strong>Track 1 Negative</strong><span>0/1,011 unexplained WA cores</span></div>
                    <div class="metric-cell"><strong>0.968 Masked / 0.878 Raw</strong><span>Gate 2 Fail on karst · 0 novel craters</span></div>
                  </div>
                  <div class="action-row">
                    <button type="button" class="btn-ink" data-open-media="${esc(multiPhysics.id)}">Inspect Multi-Physics Plate</button>
                    <button type="button" class="btn-outline" data-open-opp="02-impact-core">Read Investigation Dossier</button>
                    <a class="btn-outline" href="https://doi.org/10.31223/X5ZN79" target="_blank" rel="noopener noreferrer">EarthArXiv Preprint (DOI) ↗</a>
                    <a class="btn-outline" href="https://doi.org/10.5281/zenodo.25718898" target="_blank" rel="noopener noreferrer">Zenodo Archive (DOI) ↗</a>
                  </div>
                </div>
              </article>`
            : ""
        }
      </div>
    </section>

    <section class="monograph-band monograph-band-tinted" aria-labelledby="approach-heading">
      <div class="band-header">
        <div>
          <h2 id="approach-heading">How Widefield Research Is Different</h2>
          <p class="band-lead">
            Most high-volume research initiatives chase crowded commercial biotech or bulk unvetted preprints. Widefield Research is
            built in the opposite direction: human-led, falsification-first, and focused on overlooked public archives
            nobody else is screening.
          </p>
        </div>
        <a class="btn-outline" href="#researchers" data-route="researchers">For Researchers &amp; Curators →</a>
      </div>

      <div class="principles-grid">
        <div class="principle-col">
          <h3>Overlooked “Bycatch” Archives</h3>
          <p>
            Instead of competing in crowded pharma or ML benchmarks, we screen 140 open public archives recorded for
            one purpose that accidentally captured another—medieval book bindings, century-old 78 rpm shellac recordings, 1960s spy
            film, museum specimens, and brand-new 2026 NASA radar.
          </p>
        </div>
        <div class="principle-col">
          <h3>Built to Kill False Alarms First</h3>
          <p>
            Before writing analysis code, every idea runs through a live data-slice probe, an 8-layer prior-art
            check, SHA-256 pre-registered criteria locks, and an isolated automated LLM review (distinct from human
            peer review) designed to catch leakage and weak proxies early.
          </p>
        </div>
        <div class="principle-col">
          <h3>Custodian-First Privacy &amp; Accountability</h3>
          <p>
            Sensitive heritage, archaeological, cave, and ecological coordinates never appear online. Candidates
            undergo AI-assisted visual forensic inspection under founder oversight, followed by independent
            specialist adjudication and private custodian verification before any discovery claim is made.
          </p>
        </div>
      </div>

      <div class="contrast-block">
        <h3>Widefield Research vs. Conventional High-Volume Screening</h3>
        <div class="table-scroll">
          <table class="atlas-table contrast-table">
            <thead>
              <tr>
                <th scope="col">Dimension</th>
                <th scope="col">High-Volume Unvetted Screening</th>
                <th scope="col">Widefield Research</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Where we look</td>
                <td>Crowded drug discovery, genomics, materials wet-labs, and prestige CS benchmarks.</td>
                <td>Under-screened physical, orbital, historical, acoustic, and museum-bycatch public archives.</td>
              </tr>
              <tr>
                <td>Verification discipline</td>
                <td>Maximizes hypothesis volume or auto-drafts manuscripts at scale.</td>
                <td>Falsification-gated screening; every run locks criteria via SHA-256 and faces an isolated adversarial review.</td>
              </tr>
              <tr>
                <td>Dead ends &amp; failures</td>
                <td>Quietly discarded in a file drawer while only flashy leads get promoted.</td>
                <td>Published openly as reproducible negative benchmarks and logged in our public Killed Ideas Graveyard.</td>
              </tr>
              <tr>
                <td>Site &amp; heritage safety</td>
                <td>Public “hotspot” crowdsourcing that risks looting or bypasses local custodians.</td>
                <td>Fail-closed build-time privacy gate; zero sensitive coordinates online; private curator &amp; registry verification first.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      ${renderGraveyardTeaser()}
    </section>

    <section class="monograph-band" aria-labelledby="frontiers-heading">
      <div class="band-header">
        <div>
          <h2 id="frontiers-heading">Next Open-Archive Frontiers</h2>
          <p class="band-lead">
            First-mover scientific windows where brand-new 2026 sensors or untouched historical collections
            offer clean physical signal before academic saturation.
          </p>
        </div>
        <a class="btn-ink" href="#frontiers" data-route="frontiers">Explore All Frontiers →</a>
      </div>

      <div class="frontiers-list">
        ${nextFrontiers
          .map(
            (opp, idx) => `
          <article class="frontier-item">
            <span class="plate-index-line">FRONTIER 0${idx + 1} · ${esc(opp.domain.toUpperCase())}</span>
            <h3>${esc(opp.title)}</h3>
            <p>${esc(opp.thesis_summary)}</p>
            <div class="action-row">
              <button type="button" class="text-action" data-open-opp="${esc(opp.opportunity_id)}">Inspect Dossier →</button>
            </div>
          </article>`
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderGraveyardTeaser(): string {
  const gy = data.killed_ideas_graveyard;
  if (!gy || gy.total_killed_public === 0) return "";
  const cats = gy.category_counts || {};
  return `
    <div class="graveyard-teaser" aria-labelledby="killed-teaser-heading">
      <div>
        <h3 id="killed-teaser-heading">What Our Screening Killed Before Showing Anyone</h3>
        <p>
          Automated screening pipelines can surface exciting false leads faster than scientists can check them. To keep Widefield
          Research immune to low-rigor hype, we reject <strong>${gy.factory_rejection_rate_pct.toFixed(1)}%</strong>
          of newly proposed ideas before writing a single line of pipeline code—and publish every killed idea and
          falsified research track openly.
        </p>
        <div class="action-row">
          <a class="btn-ink" href="#killed-ideas" data-route="killed-ideas">Explore All ${gy.total_killed_public} Killed Ideas →</a>
        </div>
      </div>
      <ul class="graveyard-ledger" aria-label="Killed ideas breakdown">
        <li><span>Ideas screened before writing pipeline code</span><strong>${gy.total_screened_factory}</strong></li>
        <li><span>Rejected or deprioritized early</span><strong>${gy.factory_killed} (${gy.factory_rejection_rate_pct.toFixed(1)}%)</strong></li>
        <li><span>Already done or academically crowded</span><strong>${cats.ALREADY_DONE || 0}</strong></li>
        <li><span>Physics, resolution, or signal limit</span><strong>${cats.PHYSICS_SNR || 0}</strong></li>
        <li><span>Data, access, or closed-negative limits</span><strong>${(cats.DATA_MIRAGE || 0) + (cats.CLOSED_NEGATIVE || 0)}</strong></li>
        <li><span>Deprioritized scope or merged duplicates</span><strong>${(cats.DEPRIORITIZED_SCOPE || 0) + (cats.MERGED_DUPLICATE || 0)}</strong></li>
        <li><span>Pre-lock candidates still queued</span><strong>${gy.factory_survived}</strong></li>
      </ul>
    </div>
  `;
}

function renderKilledIdeasPage(): string {
  const gy = data.killed_ideas_graveyard;
  const survivors = data.discovery_catalog_survivors || [];
  if (!gy) {
    return `<div class="page-hero"><h1>What Our Screening Killed</h1><p>Graveyard telemetry is currently rebuilding.</p></div>`;
  }
  const cats = gy.category_counts || {};
  return `
    <div class="page-hero">
      <h1>What Our Screening Killed — The Public Graveyard</h1>
      <p>
        Most research groups only show you their highlight reel. Widefield Research publishes every idea our automated
        data probes, 8-layer prior-art crowding radar, and isolated red-team skeptics rejected—alongside full
        research tracks empirically closed as negative results. Out of <strong>${gy.total_screened_factory}</strong>
        fresh ideas screened, <strong>${gy.factory_killed} (${gy.factory_rejection_rate_pct.toFixed(1)}%)</strong>
        were killed before a single pipeline ran, plus <strong>${gy.historical_tracks_killed}</strong> historical
        tracks falsified under locked controls.
      </p>
    </div>

    <ol class="funnel-strip" aria-label="Four-gate pre-registration screening funnel">
      <li>
        <span class="funnel-step-tag">GATE 01 · LIVE DATA PROBE</span>
        <strong>n &ge; 20 Payload &amp; License Check</strong>
        <p>Streams real files and headers first. Kills empty catalogs, broken anatomy, opaque containers, and restricted licenses immediately.</p>
      </li>
      <li>
        <span class="funnel-step-tag">GATE 02 · PRIOR-ART RADAR</span>
        <strong>8-Layer Academic Crowding Sweep</strong>
        <p>Checks Europe PMC full-text, OpenAlex multidisciplinary works, dataset DOI citations, Zenodo, OpenAIRE, arXiv, and NSF grants.</p>
      </li>
      <li>
        <span class="funnel-step-tag">GATE 03 · AUTOMATED SKEPTIC</span>
        <strong>Zero-Context LLM Audit (Pre-Peer Review)</strong>
        <p>Sees only raw probe JSON and literature hits—zero sales pitch. Flags impossible resolution, confounders, and weak proxies early.</p>
      </li>
      <li>
        <span class="funnel-step-tag">GATE 04 · PERMANENT MEMORY</span>
        <strong>Public Graveyard &amp; Negative DOIs</strong>
        <p>Logs every kill permanently so effort is not wasted re-pitching dead ends, and publishes closed negative benchmarks openly.</p>
      </li>
    </ol>

    <div class="filter-bar" role="group" aria-label="Filter killed ideas by rejection reason">
      <button type="button" class="filter-btn" data-gy-filter="all" aria-pressed="true">All Killed (${gy.total_killed_public})</button>
      <button type="button" class="filter-btn" data-gy-filter="ALREADY_DONE" aria-pressed="false">Already Done (${cats.ALREADY_DONE || 0})</button>
      <button type="button" class="filter-btn" data-gy-filter="PHYSICS_SNR" aria-pressed="false">Physics / Signal Limit (${cats.PHYSICS_SNR || 0})</button>
      <button type="button" class="filter-btn" data-gy-filter="DATA_MIRAGE" aria-pressed="false">Data / Access Limit (${cats.DATA_MIRAGE || 0})</button>
      ${
        (cats.DEPRIORITIZED_SCOPE || 0) > 0
          ? `<button type="button" class="filter-btn" data-gy-filter="DEPRIORITIZED_SCOPE" aria-pressed="false">Deprioritized (${cats.DEPRIORITIZED_SCOPE})</button>`
          : ""
      }
      <button type="button" class="filter-btn" data-gy-filter="CLOSED_NEGATIVE" aria-pressed="false">Closed Negative (${cats.CLOSED_NEGATIVE || 0})</button>
      ${
        (cats.MERGED_DUPLICATE || 0) > 0
          ? `<button type="button" class="filter-btn" data-gy-filter="MERGED_DUPLICATE" aria-pressed="false">Merged Duplicate (${cats.MERGED_DUPLICATE})</button>`
          : ""
      }
      ${
        (cats.UNVERIFIED_BLIND_SPOT || 0) > 0
          ? `<button type="button" class="filter-btn" data-gy-filter="UNVERIFIED_BLIND_SPOT" aria-pressed="false">Blind Spot (${cats.UNVERIFIED_BLIND_SPOT})</button>`
          : ""
      }
      <input type="search" id="gy-search" class="search-input" placeholder="Search killed ideas, sensors, or failure reasons…" aria-label="Search killed ideas" />
    </div>

    <div class="graveyard-table-wrap">
      <div class="table-scroll">
        <table class="atlas-table" id="graveyard-table">
          <thead>
            <tr>
              <th scope="col">Idea or Research Track</th>
              <th scope="col">Why Killed</th>
              <th scope="col">Stage</th>
              <th scope="col">Audit Finding</th>
            </tr>
          </thead>
          <tbody>
            ${gy.items
              .map((it) => {
                const meta = KILL_CATEGORY_META[it.category] || { label: it.category, cls: "meta-tag" };
                const hay = `${it.title} ${it.domain} ${it.stage} ${it.reason} ${meta.label}`.toLowerCase();
                return `
                <tr data-gy-cat="${esc(it.category)}" data-haystack="${esc(hay)}">
                  <td class="graveyard-title-cell">
                    <strong>${esc(it.title)}</strong>
                    <span class="graveyard-domain-sub">${esc(it.domain)}</span>
                  </td>
                  <td><span class="${meta.cls}">${esc(meta.label)}</span></td>
                  <td style="font-family:var(--font-mono);font-size:11.5px;color:var(--ink-soft);white-space:nowrap">${esc(it.stage)}</td>
                  <td class="graveyard-reason-cell">${esc(it.reason)}</td>
                </tr>`;
              })
              .join("")}
          </tbody>
        </table>
      </div>
      <p id="gy-empty" class="graveyard-empty" hidden>No killed entries match your current filter.</p>
    </div>

    ${
      survivors.length > 0
        ? `
      <h2 class="graveyard-section-heading">The ${survivors.length} Pre-Lock Candidates That Cleared Our Filter</h2>
      <p class="band-lead" style="margin-bottom:18px">
        For full contrast, these are the only <strong>${survivors.length} of ${gy.total_screened_factory}</strong>
        newly screened open-archive concepts that survived live data probes, multi-layer prior-art checks, and
        zero-context red-teaming. None are discoveries yet—each still requires locked physical calibration before any sweep.
      </p>
      <div class="graveyard-table-wrap">
        <div class="table-scroll">
          <table class="atlas-table">
            <thead>
              <tr>
                <th scope="col">Surviving Pre-Lock Concept</th>
                <th scope="col">Plain-English Hook</th>
                <th scope="col">Prior-Art Status</th>
                <th scope="col">Audit Score</th>
              </tr>
            </thead>
            <tbody>
              ${survivors
                .map(
                  (s) => `
                <tr>
                  <td class="graveyard-title-cell">
                    <strong>${esc(s.title)}</strong>
                    <span class="graveyard-domain-sub">${esc(s.domain)}</span>
                  </td>
                  <td class="graveyard-reason-cell">${esc(s.hook_1_liner)}</td>
                  <td><span class="meta-tag meta-tag-cobalt">Archive Unmined</span></td>
                  <td style="font-family:var(--font-mono);font-variant-numeric:tabular-nums;white-space:nowrap"><strong>${s.scientific_score.toFixed(1)}</strong> / 100</td>
                </tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </div>`
        : ""
    }
  `;
}

function renderInvestigationsPage(): string {
  const publicOpps = data.opportunities.filter((o) => !o.portfolio_status.startsWith("DEFERRED"));
  const groups = {
    all: publicOpps.length,
    sky: publicOpps.filter((o) => classifyDomainGroup(o) === "sky").length,
    heritage: publicOpps.filter((o) => classifyDomainGroup(o) === "heritage").length,
    earth: publicOpps.filter((o) => classifyDomainGroup(o) === "earth").length,
    bio: publicOpps.filter((o) => classifyDomainGroup(o) === "bio").length,
  };

  return `
    <div class="page-hero">
      <h1>Active &amp; Completed Investigations</h1>
      <p>
        Widefield Research screens overlooked scientific niches across open archives—from century-old
        78 rpm studio mains hum and recycled medieval book bindings to bare-earth impact craters and subsurface
        radar. Select any dossier to inspect its physical thesis, open datasets, and verification path.
      </p>
    </div>

    <div class="filter-bar" role="group" aria-label="Filter investigations by domain">
      <button type="button" class="filter-btn" data-inv-filter="all" aria-pressed="true">All Domains (${groups.all})</button>
      <button type="button" class="filter-btn" data-inv-filter="heritage" aria-pressed="false">Heritage, Archives &amp; Books (${groups.heritage})</button>
      <button type="button" class="filter-btn" data-inv-filter="earth" aria-pressed="false">Earth, Radar &amp; Ocean (${groups.earth})</button>
      <button type="button" class="filter-btn" data-inv-filter="sky" aria-pressed="false">Atmosphere &amp; Sky (${groups.sky})</button>
      <button type="button" class="filter-btn" data-inv-filter="bio" aria-pressed="false">Biology, Fossils &amp; Safety (${groups.bio})</button>
      <input type="search" id="inv-search" class="search-input" placeholder="Search by domain, sensor, or archive…" aria-label="Search investigations" />
    </div>

    <h2 class="visually-hidden">Investigation Dossiers</h2>
    <div class="dossier-grid" id="inv-grid">
      ${publicOpps
        .map((opp) => {
          const grp = classifyDomainGroup(opp);
          const badge = friendlyBadge(opp);
          const haystack = `${opp.title} ${opp.domain} ${opp.thesis_summary} ${opp.primary_datasets}`.toLowerCase();
          return `
          <article class="dossier-card" data-group="${grp}" data-haystack="${esc(haystack)}">
            <div class="dossier-top">
              <span class="${badge.cls}">${esc(badge.text)}</span>
              <span>${esc(opp.domain)}</span>
            </div>
            <h3>${esc(opp.title)}</h3>
            <p>${esc(opp.thesis_summary)}</p>
            <div class="dossier-datasets">${esc(opp.primary_datasets)}</div>
            <div class="action-row">
              <button type="button" class="text-action" data-open-opp="${esc(opp.opportunity_id)}">Inspect Full Dossier →</button>
            </div>
          </article>`;
        })
        .join("")}
    </div>
  `;
}

function renderPlatesPage(): string {
  const plates: Array<{ id: string; code: string; title: string; badge: string; mediaUrl: string; caption: string }> = [
    {
      id: "featured-p01",
      code: "PLATE 01 · BARE-EARTH LIDAR",
      title: FEATURED_PLATES.plate01.title,
      badge: FEATURED_PLATES.plate01.badge,
      mediaUrl: "./assets/plates/foldout-map-plate.webp",
      caption: FEATURED_PLATES.plate01.summary,
    },
    {
      id: "featured-p02",
      code: "PLATE 02 · MEDIEVAL BINDINGS",
      title: FEATURED_PLATES.plate02.title,
      badge: FEATURED_PLATES.plate02.badge,
      mediaUrl: "./assets/plates/plate02-manuscript.webp",
      caption: FEATURED_PLATES.plate02.summary,
    },
    {
      id: "featured-p03",
      code: "PLATE 03 · PLANETARY GEOLOGY",
      title: FEATURED_PLATES.plate03.title,
      badge: FEATURED_PLATES.plate03.badge,
      mediaUrl: "./assets/plates/plate03-crater.webp",
      caption: FEATURED_PLATES.plate03.summary,
    },
    ...data.public_media
      .map((m, idx) => ({
        id: m.id,
        code: `PLATE ${String(idx + 4).padStart(2, "0")} · ${PROJECT_LABELS[m.project_id] || m.project_id.toUpperCase()}`,
        title: m.title,
        badge: m.epistemic_badge,
        mediaUrl: m.media_url,
        caption: m.caption,
      })),
  ];

  return `
    <div class="page-hero">
      <h1>Privacy-Audited Evidence Plates</h1>
      <p>
        Every figure below comes directly from open public scientific archives and passes our automated
        Build-Time Privacy &amp; Epistemic Gate (zero exact heritage coordinates, zero private tile codes).
        Click any plate to inspect it at full resolution.
      </p>
    </div>

    <div class="datum-ruler" aria-hidden="true"></div>

    <h2 class="visually-hidden">Privacy-Audited Plate Gallery</h2>
    <div class="plates-gallery">
      ${plates
        .map(
          (p) => `
        <figure class="gallery-plate">
          <p class="specimen-caption">${esc(p.code)}</p>
          <button
            type="button"
            class="gallery-plate-btn"
            data-gallery-title="${esc(p.title)}"
            data-gallery-badge="${esc(p.badge)}"
            data-gallery-src="${esc(p.mediaUrl)}"
            data-gallery-caption="${esc(p.caption)}"
            aria-label="Inspect full-resolution plate: ${esc(p.title)}"
          >
            <img src="${esc(p.mediaUrl)}" alt="${esc(p.title)}" loading="lazy" />
          </button>
          <figcaption>
            <span class="meta-tag meta-tag-cobalt" style="align-self:flex-start">${esc(p.badge)}</span>
            <h3>${esc(p.title)}</h3>
            <p>${esc(p.caption)}</p>
          </figcaption>
        </figure>`
        )
        .join("")}
    </div>
  `;
}

function renderFrontiersPage(): string {
  const EXCLUDED_FRONTIERS = new Set(["19-geonet-volcano-multimodal"]);
  const frontierOpps = data.opportunities.filter((o) => {
    const verdict = (o.compute_verdict || "").toUpperCase();
    if (verdict.includes("KILL") || verdict.includes("DOWNGRADE") || EXCLUDED_FRONTIERS.has(o.opportunity_id)) {
      return false;
    }
    return (
      verdict === "TIER_1_DEPLOY_NOW" ||
      verdict === "TIER_2_STRONG_QUEUE" ||
      o.opportunity_id === "11-tasman-waves" ||
      o.opportunity_id === "22-opera-disp-karst-sinkholes"
    );
  });

  return `
    <div class="page-hero">
      <h1>Open-Archive Scientific Frontiers</h1>
      <p>
        New compute is paused under an active 30-day shipping and external-validation moratorium while our
        finished Level-4 benchmarks enter public archiving and independent specialist review. Once shipping
        milestones clear, only vetted high-utility and uncontested Tier-1/Tier-2 fronts advance (all saturated
        or downgraded tracks are excluded below).
        ${
          data.killed_ideas_graveyard
            ? ` Only <strong>${data.killed_ideas_graveyard.factory_survived} of ${data.killed_ideas_graveyard.total_screened_factory}</strong> newly screened concepts survive our prior-art and physics gates — <a href="#killed-ideas" data-route="killed-ideas">inspect the ${data.killed_ideas_graveyard.total_killed_public} killed ideas &amp; tracks →</a>.`
            : ""
        }
      </p>
    </div>

    <div class="datum-ruler" aria-hidden="true"></div>

    <h2 class="visually-hidden">Queued Open-Archive Frontiers</h2>
    <div class="dossier-grid">
      ${frontierOpps
        .map((opp, i) => {
          const badge = friendlyBadge(opp);
          return `
          <article class="dossier-card">
            <div class="dossier-top">
              <span class="${badge.cls}">FRONTIER ${String(i + 1).padStart(2, "0")}</span>
              <span>${esc(opp.domain)}</span>
            </div>
            <h3>${esc(opp.title)}</h3>
            <p>${esc(opp.thesis_summary)}</p>
            <div class="dossier-datasets">${esc(opp.primary_datasets)}</div>
            <div class="action-row">
              <button type="button" class="text-action" data-open-opp="${esc(opp.opportunity_id)}">Inspect Frontier Specification →</button>
            </div>
          </article>`;
        })
        .join("")}
    </div>
  `;
}

function renderResearchersPage(): string {
  const sc = data.scorecard;
  return `
    <article class="briefing-sheet">
      <div class="briefing-top">
        <div>
          <h1>For Researchers, Curators &amp; Institutional Partners</h1>
          <p style="margin:8px 0 0;color:var(--ink-soft)">
            Methodology, custodian privacy standards, ORCID provenance, and print-ready Partner Briefing.
          </p>
        </div>
        <div class="no-print">
          <button type="button" id="print-briefing-btn" class="btn-outline">Print / Save PDF</button>
        </div>
      </div>

      <p>
        <strong>${esc(data.brand.name)}</strong> is an independent open-archive research project by
        <strong>${esc(data.brand.founder)}</strong> in <strong>${esc(data.brand.location)}</strong>
        (${renderOrcidBadge()}). It combines reproducible multi-physics signal processing with
        pre-registered controls and automated sanity checks to test overlooked public archives — producing
        concise verification dossiers, open benchmarks, and negative results for museum curators,
        geological surveys, heritage agencies, and university laboratories.
      </p>

      <h2>Scientific Integrity &amp; Epistemic Discipline</h2>
      <div class="prose-split">
        <ul class="rule-list">
          <li><strong>Pre-Registered Criteria &amp; Holdout Controls</strong>Every study locks its evaluation thresholds via SHA-256 prior to running blind sweeps. Detectors must recover known physical controls against realistic confounders before advancing.</li>
          <li><strong>Automated Red-Team Audits vs. Human Peer Review</strong>Before any benchmark or candidate dossier closes, an isolated automated LLM review checks raw data tables, prior literature, and visual plates specifically to hunt leakage or confounders. Automated LLM inspection and solo oversight are explicitly distinguished from independent human specialist adjudication, formal peer review, and external physical replication — all of which remain required before operational claims.</li>
        </ul>
        <ul class="rule-list">
          <li><strong>Honest Candidate Boundaries</strong>An anomaly in public data is never labelled a confirmed discovery until an independent physical measurement, catalog check, or holding custodian adjudicates it. Today we transparently track <strong>${sc.externally_confirmed_discoveries} externally confirmed findings</strong> while confidential custodian checks and specialist reviews progress.</li>
          <li><strong>Open Negative Results &amp; Benchmarks</strong>When a method hits a real physical limit — as in our Australian continental potential-field crater study or quarantined 78 rpm test-disc audit — we freeze and publish the open benchmark rather than tuning away inconvenient failures.</li>
        </ul>
      </div>

      <h2>Pre-Registration &amp; Prior-Art Crowding Radar</h2>
      <p>
        Widefield Research is a solo, falsification-gated screening project — never a high-volume paper mill.
        Every candidate niche must clear a live <code>n &ge; 20</code> file-header and license probe, an
        8-layer prior-art check (Europe PMC full-text, OpenAlex multidisciplinary works, dataset-DOI citation
        graphs, Zenodo, OpenAIRE, arXiv, NSF awards, and GitHub), and an isolated automated skeptic check
        before a single pipeline runs.
        ${
          data.killed_ideas_graveyard
            ? ` Every rejected concept and closed negative track is logged openly in our <a href="#killed-ideas" data-route="killed-ideas">public Killed Ideas Graveyard (${data.killed_ideas_graveyard.total_killed_public} entries)</a>.`
            : ""
        }
      </p>

      <h2>Custodian-First Privacy &amp; Heritage Protection</h2>
      <p>
        Sensitive archaeological, shipwreck, cave, endangered-species, and missing-aircraft coordinates are
        strictly quarantined offline and never published on this website or passed to external search engines.
        Every public build passes an automated fail-closed Privacy &amp; Epistemic Gate prior to release.
        Where Widefield Research surfaces a candidate in protected terrain or holding-library collections, we
        contact the responsible custodian privately with redacted, scale-only morphology or persistent IIIF
        shelfmark links first.
      </p>

      <h2>Content-Verified Readiness Scale (Levels 0–5)</h2>
      <div class="table-scroll">
        <table class="atlas-table">
          <thead>
            <tr>
              <th scope="col">Level</th>
              <th scope="col">Classification</th>
              <th scope="col">Required Empirical Evidence</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><code>L0</code></td><td>Blocked / Deceptive</td><td>Unreachable endpoint, bot challenge, or HTTP 200 error payload.</td></tr>
            <tr><td><code>L1</code></td><td>Accessible</td><td>Responds via auth-gated endpoint, catalog XML, or HTML landing page.</td></tr>
            <tr><td><code>L2</code></td><td>Usable</td><td>Real structured scientific sample, raster, waveform, or IIIF image decoded.</td></tr>
            <tr><td><code>L3</code></td><td>Validated</td><td>Units, CRS, resolution, rights/license, and coverage blind spots audited.</td></tr>
            <tr><td><code>L4</code></td><td>Demonstrated</td><td>Recovers known positive controls against realistic non-target confounders.</td></tr>
            <tr><td><code>L5</code></td><td>Operational</td><td>Clears an untouched independent spatial/temporal holdout and clean replay.</td></tr>
          </tbody>
        </table>
      </div>

      <h2>Collaboration, Authorship &amp; Contact</h2>
      <p>
        We welcome collaboration with university labs, geological surveys, museums, libraries, and heritage
        authorities. Where Widefield Research contributes calibrated triage, open code, or initial detection
        toward a verified contribution, we follow standard academic authorship, official registry reporter
        attribution, and permanent CERN/Zenodo DOI archiving once cleared for public release.
      </p>
      <p style="font-size:0.92rem;color:var(--ink)">
        <strong>Direct Contact:</strong>
        <a href="mailto:research@widefieldresearch.org">research@widefieldresearch.org</a>
        <span style="color:var(--ink-soft)"> — Jack Taylor (Sydney, Australia)</span>
      </p>
      <p style="font-size:0.88rem;color:var(--ink-soft)">${esc(data.brand.public_contact_note)}</p>
      <p style="font-size:0.88rem;color:var(--ink-soft)">
        <strong>Verified Public Anchors:</strong>
        <a href="https://github.com/widefield-research" target="_blank" rel="noopener noreferrer">GitHub (widefield-research)</a> ·
        <a href="https://zenodo.org/communities/widefield-research/" target="_blank" rel="noopener noreferrer">Zenodo Community</a> ·
        <a href="https://doi.org/10.31223/X5ZN79" target="_blank" rel="noopener noreferrer">EarthArXiv Preprint (10.31223/X5ZN79)</a> ·
        <a href="https://doi.org/10.5281/zenodo.25718898" target="_blank" rel="noopener noreferrer">Zenodo Benchmark (10.5281/zenodo.25718898)</a> ·
        ${renderOrcidBadge()}
      </p>
    </article>
  `;
}

function installDialogLightDismissFallback(): void {
  if ("closedBy" in HTMLDialogElement.prototype) return;
  const outside = (e: PointerEvent, dialog: HTMLDialogElement) => {
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  document.querySelectorAll<HTMLDialogElement>('dialog[closedby="any"]').forEach((dialog) => {
    let downOutside = false;
    dialog.addEventListener("pointerdown", (e) => {
      downOutside = outside(e, dialog);
    });
    dialog.addEventListener("pointerup", (e) => {
      if (downOutside && outside(e, dialog)) dialog.close();
    });
  });
}

function getRoute(): string {
  const raw = window.location.hash.replace(/^#\/?/, "").trim().toLowerCase();
  return ROUTE_ALIASES[raw] ?? "overview";
}

function wireDynamicActions(scope: ParentNode): void {
  scope.querySelectorAll<HTMLElement>("[data-open-featured]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const f = FEATURED_PLATES[btn.dataset.openFeatured || ""];
      if (f) openPlateModal(f.title, `${f.plateCode} · ${f.badge}`, f.mediaUrl, f.summary, f.provenance);
    });
  });

  scope.querySelectorAll<HTMLElement>("[data-open-media]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const m = data.public_media.find((x) => x.id === btn.dataset.openMedia);
      if (m) openPlateModal(m.title, `${m.project_id} · ${m.epistemic_badge}`, m.media_url, m.caption);
    });
  });

  scope.querySelectorAll<HTMLElement>("[data-gallery-src]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openPlateModal(
        btn.dataset.galleryTitle || "Evidence Plate",
        btn.dataset.galleryBadge || "Public Exhibit",
        btn.dataset.gallerySrc || "",
        btn.dataset.galleryCaption || ""
      );
    });
  });

  scope.querySelectorAll<HTMLElement>("[data-open-opp]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const opp = data.opportunities.find((o) => o.opportunity_id === btn.dataset.openOpp);
      if (opp) openOpportunityModal(opp);
    });
  });
}

function renderRoute(): void {
  const route = getRoute();
  const overviewShell = document.getElementById("overview-shell");
  const overviewDynamic = document.getElementById("overview-dynamic-sections");
  const subrouteRoot = document.getElementById("subroute-root");
  if (!overviewShell || !overviewDynamic || !subrouteRoot) return;

  document.querySelectorAll<HTMLAnchorElement>(".atlas-nav a[data-route]").forEach((a) => {
    if (a.dataset.route === route) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });

  if (route === "overview") {
    overviewShell.hidden = false;
    subrouteRoot.hidden = true;
    if (!overviewDynamic.dataset.rendered) {
      overviewDynamic.innerHTML = renderOverviewDynamicSections();
      overviewDynamic.dataset.rendered = "1";
      wireDynamicActions(overviewDynamic);
    }
  } else {
    overviewShell.hidden = true;
    subrouteRoot.hidden = false;
    if (route === "investigations") subrouteRoot.innerHTML = renderInvestigationsPage();
    else if (route === "plates") subrouteRoot.innerHTML = renderPlatesPage();
    else if (route === "frontiers") subrouteRoot.innerHTML = renderFrontiersPage();
    else if (route === "killed-ideas") subrouteRoot.innerHTML = renderKilledIdeasPage();
    else subrouteRoot.innerHTML = renderResearchersPage();

    wireDynamicActions(subrouteRoot);

    if (route === "investigations") {
      let activeGroup = "all";
      const searchInput = document.getElementById("inv-search") as HTMLInputElement | null;
      const applyFilter = () => {
        const q = (searchInput?.value || "").trim().toLowerCase();
        let visible = 0;
        subrouteRoot.querySelectorAll<HTMLElement>("#inv-grid .dossier-card").forEach((card) => {
          const okGroup = activeGroup === "all" || card.dataset.group === activeGroup;
          const okSearch = !q || (card.dataset.haystack || "").includes(q);
          const show = okGroup && okSearch;
          card.hidden = !show;
          if (show) visible++;
        });
        announce(`Showing ${visible} investigations`);
      };
      subrouteRoot.querySelectorAll<HTMLButtonElement>("[data-inv-filter]").forEach((b) => {
        b.addEventListener("click", () => {
          activeGroup = b.dataset.invFilter || "all";
          subrouteRoot.querySelectorAll<HTMLButtonElement>("[data-inv-filter]").forEach((x) =>
            x.setAttribute("aria-pressed", x === b ? "true" : "false")
          );
          applyFilter();
        });
      });
      searchInput?.addEventListener("input", applyFilter);
    }

    if (route === "killed-ideas") {
      let activeCat = "all";
      const searchInput = document.getElementById("gy-search") as HTMLInputElement | null;
      const emptyEl = document.getElementById("gy-empty");
      const applyGyFilter = () => {
        const q = (searchInput?.value || "").trim().toLowerCase();
        let visible = 0;
        subrouteRoot.querySelectorAll<HTMLTableRowElement>("#graveyard-table tbody tr").forEach((tr) => {
          const okCat = activeCat === "all" || tr.dataset.gyCat === activeCat;
          const okQ = !q || (tr.dataset.haystack || "").includes(q);
          const show = okCat && okQ;
          tr.hidden = !show;
          if (show) visible++;
        });
        if (emptyEl) emptyEl.hidden = visible > 0;
        announce(`Showing ${visible} killed ideas`);
      };
      subrouteRoot.querySelectorAll<HTMLButtonElement>("[data-gy-filter]").forEach((b) => {
        b.addEventListener("click", () => {
          activeCat = b.dataset.gyFilter || "all";
          subrouteRoot.querySelectorAll<HTMLButtonElement>("[data-gy-filter]").forEach((x) =>
            x.setAttribute("aria-pressed", x === b ? "true" : "false")
          );
          applyGyFilter();
        });
      });
      searchInput?.addEventListener("input", applyGyFilter);
    }

    if (route === "researchers") {
      document.getElementById("print-briefing-btn")?.addEventListener("click", () => window.print());
    }
  }

  window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
}

function bootstrap(): void {
  const footerOrcid = document.getElementById("footer-orcid-slot");
  if (footerOrcid) footerOrcid.innerHTML = renderOrcidBadge();

  const overviewShell = document.getElementById("overview-shell");
  if (overviewShell) wireDynamicActions(overviewShell);

  installDialogLightDismissFallback();
  window.addEventListener("hashchange", renderRoute);
  renderRoute();
}

bootstrap();
