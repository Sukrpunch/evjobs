export interface MarketPage {
  type: 'market';
  slug: string;
  title: string;
  metaDescription: string;
  heroTitle: string;
  heroSubtitle: string;
  isoName: string;
  region: string;
  about: string[];
  whyItMatters: string[];
  keyStats: { label: string; value: string }[];
  majorPlayers: string[];
  hotRoles: { label: string; slug: string }[];
  relatedMarkets: { label: string; slug: string }[];
}

const ALL_MARKETS: MarketPage[] = [
  // ── ERCOT ─────────────────────────────────────────────────────
  {
    type: 'market',
    slug: 'ercot-bess-jobs',
    title: 'ERCOT BESS Jobs — Battery Energy Storage Jobs in Texas',
    metaDescription:
      'Browse battery energy storage jobs in the ERCOT market. Find BESS engineering, development, commissioning, and O&M roles in Texas.',
    heroTitle: 'BESS Jobs in ERCOT — Texas',
    heroSubtitle:
      "The world's most dynamic energy storage market. Find your next role in ERCOT.",
    isoName: 'ERCOT',
    region: 'Texas',
    about: [
      "The Electric Reliability Council of Texas (ERCOT) is the most active battery energy storage market in North America. Texas has deployed more utility-scale BESS capacity than any other state, driven by a deregulated market structure that rewards fast-responding resources, a robust ancillary services market, and some of the most attractive interconnection economics in the country.",
      "ERCOT's energy-only market design — where prices can spike to $5,000/MWh during scarcity events — makes battery storage uniquely valuable. The 2021 Winter Storm Uri demonstrated both the grid's vulnerability and the critical role storage can play in resilience. Since then, ERCOT has deployed gigawatts of new battery capacity, with tens of gigawatts more in the interconnection queue.",
      "For BESS professionals, ERCOT represents the epicenter of the US storage buildout. Texas-based roles span the full project lifecycle — from development and interconnection through EPC, commissioning, and long-term O&M — and are concentrated around Austin, Houston, and the West Texas transmission corridor.",
    ],
    whyItMatters: [
      'Largest utility-scale BESS market in the US by installed capacity',
      'Energy-only market creates strong price signals for storage revenue',
      'Active ancillary services market — regulation up/down, responsive reserve, ECRS',
      'Fast interconnection process relative to other ISOs — lower queue backlog per MW',
      'Pro-development regulatory environment with minimal state-level barriers',
      'Strong growth trajectory — tens of GW in active development',
      'Home to major BESS developers, IPPs, and OEM offices',
    ],
    keyStats: [
      { label: 'Installed BESS Capacity', value: '10+ GW (2024)' },
      { label: 'Storage in Queue', value: '100+ GW' },
      { label: 'Market Type', value: 'Energy-only, deregulated' },
      { label: 'Peak Price Cap', value: '$5,000/MWh' },
      { label: 'Key Ancillary Products', value: 'Reg Up/Down, RRS, ECRS, NSRS' },
    ],
    majorPlayers: [
      'Broad Reach Power', 'Plus Power', 'Luminant / Vistra Energy',
      'NRG Energy', 'Enel Green Power', 'Ørsted', 'NextEra Energy',
      'Qcells', 'Strata Clean Energy', 'National Grid Renewables',
    ],
    hotRoles: [
      { label: 'BESS Project Developer', slug: 'bess-project-developer-jobs' },
      { label: 'BESS Project Manager', slug: 'bess-project-manager-jobs' },
      { label: 'BESS Commissioning Engineer', slug: 'bess-commissioning-engineer-jobs' },
      { label: 'BESS Controls Engineer', slug: 'bess-controls-engineer-jobs' },
      { label: 'BESS Field Technician', slug: 'bess-field-technician-jobs' },
    ],
    relatedMarkets: [
      { label: 'CAISO (California)', slug: 'caiso-bess-jobs' },
      { label: 'PJM (Mid-Atlantic)', slug: 'pjm-bess-jobs' },
      { label: 'MISO (Midwest)', slug: 'miso-bess-jobs' },
    ],
  },

  // ── CAISO ─────────────────────────────────────────────────────
  {
    type: 'market',
    slug: 'caiso-bess-jobs',
    title: 'CAISO BESS Jobs — Battery Energy Storage Jobs in California',
    metaDescription:
      'Browse battery energy storage jobs in the CAISO market. Find BESS engineering, development, commissioning, and O&M roles in California.',
    heroTitle: 'BESS Jobs in CAISO — California',
    heroSubtitle:
      "California leads the nation in BESS policy and deployment. Build your career here.",
    isoName: 'CAISO',
    region: 'California',
    about: [
      "The California Independent System Operator (CAISO) oversees one of the world's most ambitious clean energy grids. California has deployed more battery storage capacity than any other state in absolute terms, driven by state mandates, CPUC procurement requirements, declining solar costs, and an aggressive 100% clean electricity goal by 2045. The state has been a global proving ground for utility-scale storage — many of the industry's most influential projects have been developed here.",
      "California's storage market is shaped by a combination of state policy tools — Resource Adequacy requirements, the Integrated Resource Plan, SGIP incentives for behind-the-meter storage — and the unique operational challenges of a grid with extremely high solar penetration. The 'duck curve' makes battery storage essential for absorbing midday solar generation and delivering it into the evening peak demand period.",
      "BESS professionals in California work across the full spectrum of project types — from massive 4-hour utility-scale systems providing Resource Adequacy to commercial and industrial projects at hospitals, campuses, and data centers. The Bay Area, Los Angeles, and the Central Valley are the primary hubs of activity.",
    ],
    whyItMatters: [
      '100% clean electricity mandate by 2045 drives relentless storage procurement',
      'CPUC Resource Adequacy requirements create bankable long-term storage contracts',
      'High solar penetration creates massive need for 4–8 hour storage systems',
      'SGIP and other incentives support C&I and residential storage markets',
      'Leading edge of technology — longer duration, virtual power plants, VPP pilots',
      'Strong labor market for BESS professionals, particularly in tech-adjacent roles',
      'Home to major storage technology companies, OEMs, and software platforms',
    ],
    keyStats: [
      { label: 'Installed BESS Capacity', value: '13+ GW (2024)' },
      { label: 'State Storage Target', value: '52+ GW by 2045' },
      { label: 'Market Type', value: 'Centrally dispatched, restructured' },
      { label: 'Key Revenue Products', value: 'Resource Adequacy, spinning reserve, energy' },
      { label: 'Notable Policy', value: 'SB 100, CPUC IRP, SGIP' },
    ],
    majorPlayers: [
      'PG&E / Pacific Gas & Electric', 'Southern California Edison', 'SDG&E',
      'AES Corporation', 'Vistra Energy', 'LS Power', 'EDF Renewables',
      'Recurrent Energy', 'Arevon Energy', 'Terra-Gen',
    ],
    hotRoles: [
      { label: 'BESS Project Developer', slug: 'bess-project-developer-jobs' },
      { label: 'BESS Systems Engineer', slug: 'bess-systems-engineer-jobs' },
      { label: 'BESS Project Manager', slug: 'bess-project-manager-jobs' },
      { label: 'BESS Policy & Regulatory', slug: 'bess-policy-jobs' },
      { label: 'BESS Finance & Investment', slug: 'bess-finance-jobs' },
    ],
    relatedMarkets: [
      { label: 'ERCOT (Texas)', slug: 'ercot-bess-jobs' },
      { label: 'PJM (Mid-Atlantic)', slug: 'pjm-bess-jobs' },
      { label: 'ISO-NE (New England)', slug: 'iso-ne-bess-jobs' },
    ],
  },

  // ── PJM ───────────────────────────────────────────────────────
  {
    type: 'market',
    slug: 'pjm-bess-jobs',
    title: 'PJM BESS Jobs — Battery Energy Storage Jobs in the Mid-Atlantic & Midwest',
    metaDescription:
      'Browse battery energy storage jobs in the PJM market. Find BESS engineering, development, commissioning, and O&M roles across Pennsylvania, New Jersey, Maryland, Virginia, Ohio, and beyond.',
    heroTitle: 'BESS Jobs in PJM — Mid-Atlantic & Midwest',
    heroSubtitle:
      "The largest competitive electricity market in the world is rapidly deploying battery storage.",
    isoName: 'PJM',
    region: 'Mid-Atlantic & Midwest',
    about: [
      "PJM Interconnection is the largest competitive wholesale electricity market in the world, serving 13 states from New Jersey to Illinois and a population of 65 million. As PJM retires aging coal and natural gas capacity, battery energy storage has become a critical resource for maintaining grid reliability — both for frequency regulation and for meeting capacity obligations in PJM's capacity market (RPM).",
      "PJM's market structure offers BESS multiple revenue streams: the regulation market (which PJM pioneered for storage with Performance Score regulation), the capacity market, the energy market, and synchronous reserves. The introduction of the FERC Order 841 compliance reforms has continued to improve storage market access, though PJM's interconnection queue — the largest and most backlogged in the country — remains a significant development challenge.",
      "BESS development in PJM is concentrated along transmission corridors in the Mid-Atlantic states, with growing activity in Ohio, Indiana, and Illinois. The combination of strong capacity market revenues, large load pockets, and substantial federal and state policy support makes PJM one of the most attractive markets for storage investment over the next decade.",
    ],
    whyItMatters: [
      "World's largest competitive wholesale electricity market by load served",
      'Capacity market (RPM) provides bankable long-term revenue for storage',
      'PJM regulation market was the first to optimize for storage performance (Reg D signal)',
      'Large thermal retirement pipeline creates capacity shortfalls storage can fill',
      'Multiple state policies supporting storage — NJ, MD, VA, IL mandates and incentives',
      'Strong transmission infrastructure supports large-scale storage deployment',
      'Active behind-the-meter market in high-cost Mid-Atlantic load zones',
    ],
    keyStats: [
      { label: 'Installed BESS Capacity', value: '5+ GW (2024)' },
      { label: 'Market Footprint', value: '13 states + DC' },
      { label: 'Market Type', value: 'Energy + capacity, competitive' },
      { label: 'Key Revenue Products', value: 'Capacity (RPM), Regulation, Energy' },
      { label: 'Queue Backlog', value: 'Largest in US — 300+ GW pending' },
    ],
    majorPlayers: [
      'Dominion Energy', 'Exelon / ComEd / PECO', 'AES Corporation',
      'LS Power', 'Enel Green Power', 'Invenergy', 'Clearway Energy',
      'Pattern Energy', 'EDF Renewables', 'Orion Energy',
    ],
    hotRoles: [
      { label: 'BESS Project Developer', slug: 'bess-project-developer-jobs' },
      { label: 'BESS Project Manager', slug: 'bess-project-manager-jobs' },
      { label: 'BESS Commissioning Engineer', slug: 'bess-commissioning-engineer-jobs' },
      { label: 'BESS Finance & Investment', slug: 'bess-finance-jobs' },
      { label: 'BESS Policy & Regulatory', slug: 'bess-policy-jobs' },
    ],
    relatedMarkets: [
      { label: 'ERCOT (Texas)', slug: 'ercot-bess-jobs' },
      { label: 'MISO (Midwest)', slug: 'miso-bess-jobs' },
      { label: 'NYISO (New York)', slug: 'nyiso-bess-jobs' },
    ],
  },

  // ── MISO ──────────────────────────────────────────────────────
  {
    type: 'market',
    slug: 'miso-bess-jobs',
    title: 'MISO BESS Jobs — Battery Energy Storage Jobs in the Midwest & South',
    metaDescription:
      'Browse battery energy storage jobs in the MISO market. Find BESS development, engineering, and O&M roles across the Midwest and South.',
    heroTitle: 'BESS Jobs in MISO — Midwest & South',
    heroSubtitle:
      "An emerging powerhouse for utility-scale storage as the Midwest accelerates its energy transition.",
    isoName: 'MISO',
    region: 'Midwest & South',
    about: [
      "The Midcontinent Independent System Operator (MISO) covers a vast 15-state footprint from Manitoba, Canada to Louisiana, serving over 45 million people across the Midwest, Mid-South, and parts of the Southeast. MISO is undergoing one of the most significant grid transformation programs in its history — retiring coal capacity at scale while integrating massive wind resources and an accelerating pipeline of solar and battery storage.",
      "MISO's Long Range Transmission Planning (LRTP) program has identified hundreds of billions of dollars in needed transmission upgrades, and battery storage is increasingly being deployed to maximize the utilization of new and existing transmission infrastructure. The footprint's combination of low land costs, favorable interconnection economics in some zones, and growing state-level storage policies makes it an attractive development market.",
      "BESS activity in MISO is concentrated in the Midwest — Illinois, Indiana, Ohio, Michigan, and Minnesota — as well as in the South, where Louisiana and Mississippi have seen growing activity. The Illinois Climate and Equitable Jobs Act (CEJA) has been a particularly significant driver of storage procurement.",
    ],
    whyItMatters: [
      '15-state footprint — one of the largest ISOs in North America',
      'Massive coal retirement pipeline driving need for replacement storage capacity',
      'Strong wind + storage co-development opportunities in the Great Plains',
      'Illinois CEJA driving significant state-level storage procurement',
      'Lower land and development costs relative to coastal markets',
      'MISO South expansion creating new storage opportunities',
      'LRTP transmission buildout creating transmission-constrained storage development sites',
    ],
    keyStats: [
      { label: 'Market Footprint', value: '15 states + Manitoba' },
      { label: 'Market Type', value: 'Energy + ancillary, centrally dispatched' },
      { label: 'Coal Retirement Pipeline', value: '40+ GW by 2030' },
      { label: 'Key Revenue Products', value: 'Reg A/D, Energy, Capacity' },
      { label: 'Storage Pipeline', value: 'Rapidly growing — 50+ GW in queue' },
    ],
    majorPlayers: [
      'Invenergy', 'Alliant Energy', 'Xcel Energy', 'Ameren',
      'Consumers Energy', 'WEC Energy', 'Ørsted', 'EDP Renewables',
      'Apex Clean Energy', 'Calpine',
    ],
    hotRoles: [
      { label: 'BESS Project Developer', slug: 'bess-project-developer-jobs' },
      { label: 'BESS Project Manager', slug: 'bess-project-manager-jobs' },
      { label: 'BESS Systems Engineer', slug: 'bess-systems-engineer-jobs' },
      { label: 'BESS Field Technician', slug: 'bess-field-technician-jobs' },
    ],
    relatedMarkets: [
      { label: 'ERCOT (Texas)', slug: 'ercot-bess-jobs' },
      { label: 'PJM (Mid-Atlantic)', slug: 'pjm-bess-jobs' },
      { label: 'SPP (Great Plains)', slug: 'spp-bess-jobs' },
    ],
  },

  // ── ISO-NE ────────────────────────────────────────────────────
  {
    type: 'market',
    slug: 'iso-ne-bess-jobs',
    title: 'ISO-NE BESS Jobs — Battery Energy Storage Jobs in New England',
    metaDescription:
      'Browse battery energy storage jobs in the ISO-NE market. Find BESS development, engineering, and O&M roles across New England.',
    heroTitle: 'BESS Jobs in ISO-NE — New England',
    heroSubtitle:
      "New England is betting big on storage to replace retiring gas capacity and integrate offshore wind.",
    isoName: 'ISO-NE',
    region: 'New England',
    about: [
      "ISO New England manages the bulk electric power system for the six New England states — Connecticut, Maine, Massachusetts, New Hampshire, Rhode Island, and Vermont. The region faces a unique grid challenge: retiring aging natural gas and nuclear generation while integrating massive offshore wind resources, making battery storage a critical component of New England's clean energy future.",
      "Massachusetts has been one of the most aggressive states in the country on storage policy, with binding procurement targets and SMART program incentives that have driven C&I and community storage deployment. Connecticut, Rhode Island, and Maine have followed with their own storage programs. The combination of state policy support and ISO-NE's Forward Capacity Market provides strong revenue visibility for storage developers.",
      "ISO-NE's grid is characterized by winter peak demand and significant fuel security challenges — the famous 'ISO-NE fuel security' problem makes the case for battery storage particularly compelling. Long-duration storage assets capable of providing multi-day energy security are a growing area of focus.",
    ],
    whyItMatters: [
      'Massachusetts storage mandate — 1,000+ MWh of storage procured and growing',
      'Offshore wind integration (10+ GW planned) requires co-located storage',
      'Forward Capacity Market provides bankable revenue for storage assets',
      'Fuel security concerns create unique value proposition for longer-duration storage',
      'Strong state-level incentives across MA, CT, RI, and ME',
      'High electricity prices make demand charge reduction valuable for C&I storage',
      'Active community solar + storage market',
    ],
    keyStats: [
      { label: 'Market Footprint', value: '6 New England states' },
      { label: 'Market Type', value: 'Energy + capacity, competitive' },
      { label: 'Key Revenue Products', value: 'Capacity (FCA), Regulation, Energy' },
      { label: 'MA Storage Target', value: '1,000 MWh + ongoing procurement' },
      { label: 'Offshore Wind Pipeline', value: '10+ GW planned through 2035' },
    ],
    majorPlayers: [
      'Avangrid Renewables', 'Eversource Energy', 'National Grid',
      'Vineyard Wind', 'Mayflower Wind', 'SunPower', 'Ameresco',
      'New Leaf Energy', 'Longroad Energy', 'Ørsted',
    ],
    hotRoles: [
      { label: 'BESS Project Developer', slug: 'bess-project-developer-jobs' },
      { label: 'BESS Policy & Regulatory', slug: 'bess-policy-jobs' },
      { label: 'BESS Systems Engineer', slug: 'bess-systems-engineer-jobs' },
      { label: 'BESS Finance & Investment', slug: 'bess-finance-jobs' },
    ],
    relatedMarkets: [
      { label: 'NYISO (New York)', slug: 'nyiso-bess-jobs' },
      { label: 'PJM (Mid-Atlantic)', slug: 'pjm-bess-jobs' },
      { label: 'CAISO (California)', slug: 'caiso-bess-jobs' },
    ],
  },

  // ── NYISO ─────────────────────────────────────────────────────
  {
    type: 'market',
    slug: 'nyiso-bess-jobs',
    title: 'NYISO BESS Jobs — Battery Energy Storage Jobs in New York',
    metaDescription:
      'Browse battery energy storage jobs in the NYISO market. Find BESS development, engineering, commissioning, and O&M roles in New York.',
    heroTitle: 'BESS Jobs in NYISO — New York',
    heroSubtitle:
      "New York's Climate Leadership Act is driving one of the most ambitious storage buildouts in the world.",
    isoName: 'NYISO',
    region: 'New York',
    about: [
      "The New York Independent System Operator (NYISO) manages the bulk power system for New York State, one of the most complex and congested grids in North America. New York has set among the most aggressive clean energy targets in the country — the Climate Leadership and Community Protection Act (CLCPA) mandates 70% renewable electricity by 2030 and 100% zero-emission electricity by 2040, with a 6,000 MW storage target by 2030.",
      "New York's grid challenges are unique: a massive load center in New York City served by congested transmission corridors, significant behind-the-meter demand response resources, and a growing offshore wind pipeline in the Atlantic. Battery storage is central to New York's strategy — both for bulk transmission support upstate and for distribution-level relief in the five boroughs.",
      "NYISO's Consolidated Edison territory in New York City is one of the most active C&I and utility-scale storage markets in the country, driven by Con Edison's storage programs and the high cost of peak demand in the city. The NY-Sun and VDER programs also support solar-plus-storage at scale.",
    ],
    whyItMatters: [
      '6,000 MW state storage target by 2030 — one of the largest in the US',
      'CLCPA drives relentless storage procurement across utility and state programs',
      'Con Edison BQDM and storage programs in NYC provide bankable utility offtake',
      'High electricity prices and demand charges create strong C&I storage economics',
      'Offshore wind pipeline (9+ GW) requires grid-scale storage for integration',
      'NYSERDA and NY-Green Bank provide financing support for storage projects',
      'Transmission constraints create high-value siting opportunities for storage',
    ],
    keyStats: [
      { label: 'State Storage Target', value: '6,000 MW by 2030' },
      { label: 'Market Type', value: 'Energy + capacity, competitive' },
      { label: 'Key Revenue Products', value: 'Capacity (ICAP), Regulation, Energy' },
      { label: 'Offshore Wind Pipeline', value: '9+ GW under development' },
      { label: 'Key Policy', value: 'CLCPA, Con Ed BQDM, NY-Sun VDER' },
    ],
    majorPlayers: [
      'Consolidated Edison', 'National Grid NY', 'PSEG Long Island',
      'Avangrid / Central Hudson', 'Key Capture Energy', 'Convergent Energy + Power',
      'Ørsted', 'Equinor', 'BP / Lightsource bp', 'SunPower',
    ],
    hotRoles: [
      { label: 'BESS Project Developer', slug: 'bess-project-developer-jobs' },
      { label: 'BESS Policy & Regulatory', slug: 'bess-policy-jobs' },
      { label: 'BESS Project Manager', slug: 'bess-project-manager-jobs' },
      { label: 'BESS Finance & Investment', slug: 'bess-finance-jobs' },
      { label: 'BESS Commissioning Engineer', slug: 'bess-commissioning-engineer-jobs' },
    ],
    relatedMarkets: [
      { label: 'ISO-NE (New England)', slug: 'iso-ne-bess-jobs' },
      { label: 'PJM (Mid-Atlantic)', slug: 'pjm-bess-jobs' },
      { label: 'CAISO (California)', slug: 'caiso-bess-jobs' },
    ],
  },

  // ── SPP ───────────────────────────────────────────────────────
  {
    type: 'market',
    slug: 'spp-bess-jobs',
    title: 'SPP BESS Jobs — Battery Energy Storage Jobs in the Great Plains',
    metaDescription:
      'Browse battery energy storage jobs in the SPP market. Find BESS development, engineering, and O&M roles across Kansas, Oklahoma, Nebraska, and the Great Plains.',
    heroTitle: 'BESS Jobs in SPP — Great Plains',
    heroSubtitle:
      "Wind-rich and rapidly evolving, SPP is an emerging frontier for utility-scale battery storage.",
    isoName: 'SPP',
    region: 'Great Plains',
    about: [
      "Southwest Power Pool (SPP) covers 14 states across the Great Plains and parts of the South, managing one of the windiest grids in North America. Kansas, Oklahoma, Nebraska, and the Dakotas are among the top wind-producing states in the US, and SPP's grid increasingly needs battery storage to absorb surplus wind generation and deliver it when it's needed.",
      "Historically, SPP has lagged other ISOs in storage deployment due to lower electricity prices and less state policy support. But that is changing rapidly. Oklahoma and Kansas have growing renewable energy industries, transmission constraints are creating value for co-located storage, and the broader economics of LFP batteries have made SPP viable for merchant storage developers.",
      "For BESS professionals, SPP represents a frontier market with lower competition and significant long-term growth potential. Wind-plus-storage hybrid projects are particularly active in the corridor from Kansas through Oklahoma and into the Texas panhandle, where ERCOT and SPP interconnect.",
    ],
    whyItMatters: [
      'Highest wind penetration of any US ISO — creates strong need for storage balancing',
      'Large transmission constraints create value for strategically sited storage',
      'Wind + storage hybrid development growing rapidly',
      'Lower land and development costs than coastal markets',
      'SPP market reforms improving storage market access',
      'Growing corporate renewable procurement driving storage co-development',
      'Kansas, Oklahoma, and Nebraska have favorable development climates',
    ],
    keyStats: [
      { label: 'Market Footprint', value: '14 states' },
      { label: 'Wind Capacity', value: '60+ GW installed' },
      { label: 'Market Type', value: 'Energy + ancillary, centrally dispatched' },
      { label: 'Key Opportunity', value: 'Wind curtailment reduction, hybrid projects' },
      { label: 'Storage Stage', value: 'Emerging — fast-growing pipeline' },
    ],
    majorPlayers: [
      'Evergy', 'Oklahoma Gas & Electric (OGE)', 'Western Farmers Electric',
      'Xcel Energy', 'Lincoln Electric System', 'NextEra Energy',
      'Apex Clean Energy', 'EDP Renewables', 'Ranger Power', 'TradeWind Energy',
    ],
    hotRoles: [
      { label: 'BESS Project Developer', slug: 'bess-project-developer-jobs' },
      { label: 'BESS Project Manager', slug: 'bess-project-manager-jobs' },
      { label: 'BESS Systems Engineer', slug: 'bess-systems-engineer-jobs' },
      { label: 'BESS Field Technician', slug: 'bess-field-technician-jobs' },
    ],
    relatedMarkets: [
      { label: 'ERCOT (Texas)', slug: 'ercot-bess-jobs' },
      { label: 'MISO (Midwest)', slug: 'miso-bess-jobs' },
      { label: 'PJM (Mid-Atlantic)', slug: 'pjm-bess-jobs' },
    ],
  },
];

export const MARKET_PAGES: Record<string, MarketPage> = Object.fromEntries(
  ALL_MARKETS.map((m) => [m.slug, m])
);

export const ALL_MARKET_SLUGS = ALL_MARKETS.map((m) => m.slug);
