import type { JobCategory } from '@/types';

export interface RolePage {
  type: 'role';
  slug: string;
  title: string;               // <title> tag
  metaDescription: string;
  heroTitle: string;
  heroSubtitle: string;
  category: JobCategory;
  about: string[];             // paragraphs
  responsibilities: string[];
  skills: string[];
  qualifications: string[];
  salaryRange: string;
  salaryNote: string;
  careerPath: { level: string; title: string }[];
  relatedRoles: { label: string; slug: string }[];
}

const ALL_ROLES: RolePage[] = [
  // ── BESS Project Manager ──────────────────────────────────────
  {
    type: 'role',
    slug: 'bess-project-manager-jobs',
    title: 'BESS Project Manager Jobs — Battery Energy Storage PM Careers',
    metaDescription:
      'Browse BESS Project Manager jobs. Find battery energy storage project management roles across the US — utility-scale, C&I, and behind-the-meter projects.',
    heroTitle: 'BESS Project Manager Jobs',
    heroSubtitle:
      'Lead utility-scale and commercial battery energy storage projects from development through COD.',
    category: 'project-development',
    about: [
      'A BESS Project Manager oversees the full lifecycle of battery energy storage projects — from site acquisition and permitting through EPC contracting, construction, commissioning, and commercial operation. They serve as the primary interface between developers, utilities, contractors, equipment vendors, and offtakers, keeping complex, multi-stakeholder projects on schedule and within budget.',
      'As the BESS market matures across ERCOT, CAISO, PJM, and other ISO markets, experienced project managers are among the most sought-after professionals in the industry. A skilled BESS PM understands not just construction management, but the nuances of interconnection processes, BESS-specific commissioning requirements, NFPA 855 compliance, and the operational characteristics of lithium-ion battery systems.',
      'BESS Project Managers typically work for independent power producers, utilities, developers, EPC contractors, or O&M service providers. The role demands technical literacy combined with strong commercial acumen and the ability to manage competing priorities across long project timelines.',
    ],
    responsibilities: [
      'Manage project schedules, budgets, risk registers, and change orders from NTP through COD',
      'Coordinate interconnection studies, utility agreements, and grid code compliance',
      'Lead EPC contractor selection, negotiation, and performance management',
      'Oversee BESS system procurement — battery packs, PCS, BMS, EMS/SCADA',
      'Drive commissioning, performance testing, and PTO milestone tracking',
      'Interface with AHJs, fire marshals, and building departments on NFPA 855 compliance',
      'Manage landowner relationships, easements, and site access agreements',
      'Report project status, financials, and risk to senior leadership and investors',
      'Coordinate with O&M teams for operational handover and warranty management',
      'Support project finance, lender diligence, and independent engineer reviews',
    ],
    skills: [
      'Utility-scale BESS or solar+storage project management',
      'ISO interconnection processes (ERCOT, CAISO, PJM, MISO)',
      'EPC contract management and claims avoidance',
      'NFPA 855, IFC, and local fire code requirements',
      'LFP and NMC battery chemistry fundamentals',
      'Proficiency in Procore, Primavera P6, MS Project, or equivalent',
      'Financial modeling and budget tracking',
      'Commissioning and acceptance test protocols',
    ],
    qualifications: [
      "Bachelor's degree in Engineering, Construction Management, or related field",
      '5+ years of project management experience in utility-scale energy storage or renewable energy',
      'PMP certification preferred; PE license a plus',
      'Experience managing projects of 20 MW / 80 MWh or larger',
      'Strong understanding of interconnection agreements and utility tariffs',
      'Willingness to travel to project sites as needed',
    ],
    salaryRange: '$110,000 – $185,000',
    salaryNote:
      'BESS Project Managers typically earn $110,000–$185,000 annually depending on project scale, experience, and geography. Senior PMs at major developers or contractors can exceed $200,000 with bonuses and equity.',
    careerPath: [
      { level: '1', title: 'Project Coordinator / Associate PM' },
      { level: '2', title: 'Project Manager' },
      { level: '3', title: 'Senior Project Manager' },
      { level: '4', title: 'Director of Project Management' },
      { level: '5', title: 'VP of Development / Operations' },
    ],
    relatedRoles: [
      { label: 'BESS Project Developer', slug: 'bess-project-developer-jobs' },
      { label: 'BESS Commissioning Manager', slug: 'bess-commissioning-manager-jobs' },
      { label: 'BESS Systems Engineer', slug: 'bess-systems-engineer-jobs' },
      { label: 'BESS O&M Manager', slug: 'bess-operations-maintenance-jobs' },
    ],
  },

  // ── BESS Systems Engineer ─────────────────────────────────────
  {
    type: 'role',
    slug: 'bess-systems-engineer-jobs',
    title: 'BESS Systems Engineer Jobs — Battery Energy Storage Engineering Careers',
    metaDescription:
      'Browse BESS Systems Engineer jobs. Find battery energy storage systems engineering roles — integration, design, BMS, PCS, and grid-scale storage projects across the US.',
    heroTitle: 'BESS Systems Engineer Jobs',
    heroSubtitle:
      'Design, integrate, and optimize battery energy storage systems at grid scale.',
    category: 'engineering',
    about: [
      'A BESS Systems Engineer is responsible for the technical design, integration, and optimization of battery energy storage systems — from component selection and system architecture through factory acceptance testing, site commissioning, and performance validation. They sit at the intersection of electrical engineering, battery technology, power electronics, and grid operations.',
      'BESS Systems Engineers work closely with OEMs, EPC contractors, utilities, and project developers to ensure that battery, PCS, BMS, EMS, and balance-of-plant components are specified correctly and integrated seamlessly. They develop system design packages, interface control documents, and commissioning test procedures that define how the system will perform across its entire operational life.',
      'As battery technology evolves rapidly — with LFP increasingly dominant at utility scale and new chemistries emerging — BESS Systems Engineers must maintain deep technical knowledge while also understanding the commercial and regulatory context in which these systems operate. This is one of the most technically demanding and well-compensated roles in the energy storage industry.',
    ],
    responsibilities: [
      'Develop BESS system architecture, single-line diagrams, and design basis documents',
      'Specify battery packs, PCS (inverters), BMS, EMS/SCADA, and BOP equipment',
      'Prepare interface control documents (ICDs) between system components',
      'Lead factory acceptance testing (FAT) at battery and PCS vendor facilities',
      'Develop site acceptance test (SAT) and commissioning test procedures',
      'Perform system performance modeling and energy throughput analysis',
      'Evaluate thermal management, safety systems, and fire suppression requirements per NFPA 855',
      'Support interconnection studies — provide technical data to transmission engineers',
      'Troubleshoot system integration issues during commissioning and operations',
      'Review vendor submittals, shop drawings, and O&M documentation',
      'Provide technical support during warranty claims and performance guarantee disputes',
    ],
    skills: [
      'Battery energy storage system architecture and design',
      'LFP, NMC, and NaS battery chemistry fundamentals',
      'Power conversion systems (PCS) — grid-forming and grid-following inverters',
      'Battery Management Systems (BMS) and Energy Management Systems (EMS)',
      'SCADA/HMI design and configuration',
      'AC and DC electrical design — protection, grounding, arc flash',
      'NFPA 855, UL 9540A, IEC 62619 standards',
      'System performance modeling (Homer, PSCAD, PSSE, or similar)',
      'Technical writing — design basis, FAT/SAT procedures, O&M manuals',
    ],
    qualifications: [
      "Bachelor's degree in Electrical Engineering, Power Systems, or related field; Master's preferred",
      '4+ years of experience in BESS, renewable energy, or power systems engineering',
      'Hands-on experience with utility-scale battery storage systems (20 MW+ preferred)',
      'Familiarity with IEEE 1547, IEEE 2030.2, and IEC 62933 standards',
      'PE license preferred',
      'Experience with major BESS OEMs (CATL, BYD, Fluence, Tesla, Wärtsilä, etc.)',
    ],
    salaryRange: '$115,000 – $190,000',
    salaryNote:
      'BESS Systems Engineers command premium compensation given the specialized skillset required. Expect $115,000–$190,000 base salary with bonuses, particularly at OEMs, IPPs, and engineering consultancies. Senior and principal-level engineers regularly exceed $200,000 total compensation.',
    careerPath: [
      { level: '1', title: 'Associate / Junior Systems Engineer' },
      { level: '2', title: 'Systems Engineer' },
      { level: '3', title: 'Senior Systems Engineer' },
      { level: '4', title: 'Principal / Staff Engineer' },
      { level: '5', title: 'Director of Engineering / CTO' },
    ],
    relatedRoles: [
      { label: 'BESS Controls Engineer', slug: 'bess-controls-engineer-jobs' },
      { label: 'BESS Commissioning Engineer', slug: 'bess-commissioning-engineer-jobs' },
      { label: 'BESS Project Manager', slug: 'bess-project-manager-jobs' },
      { label: 'BESS Project Developer', slug: 'bess-project-developer-jobs' },
    ],
  },

  // ── BESS Commissioning Engineer ───────────────────────────────
  {
    type: 'role',
    slug: 'bess-commissioning-engineer-jobs',
    title: 'BESS Commissioning Engineer Jobs — Battery Storage Commissioning Careers',
    metaDescription:
      'Browse BESS Commissioning Engineer jobs. Find battery energy storage commissioning roles — FAT, SAT, startup, and grid integration across the US.',
    heroTitle: 'BESS Commissioning Engineer Jobs',
    heroSubtitle:
      'Bring utility-scale battery energy storage systems online — from FAT to PTO.',
    category: 'commissioning',
    about: [
      'A BESS Commissioning Engineer is responsible for verifying that battery energy storage systems are installed, integrated, and operating in full compliance with design specifications, manufacturer requirements, and applicable standards before they are handed over for commercial operation. The role spans factory acceptance testing (FAT) at vendor facilities through site acceptance testing (SAT) and grid integration testing at the project site.',
      'Commissioning Engineers work at the critical intersection of design intent and physical reality — they are the last line of defense before a project goes live. In the BESS space, this means testing battery strings, verifying BMS/PCS/EMS integration, confirming fire suppression and safety system operation, and demonstrating performance guarantees to the offtaker or utility.',
      'The BESS commissioning market has grown dramatically as gigawatts of storage come online across the US. Experienced commissioning engineers are in extremely high demand, with many working across multiple simultaneous projects and traveling frequently.',
    ],
    responsibilities: [
      'Develop and execute FAT procedures at battery pack and PCS manufacturer facilities',
      'Develop and execute site acceptance test (SAT) and commissioning test procedures',
      'Verify BMS, PCS, EMS/SCADA, and protection relay settings against design specifications',
      'Conduct insulation resistance, continuity, and hi-pot testing on DC systems',
      'Test fire suppression, smoke detection, and thermal runaway mitigation systems',
      'Coordinate with utility engineers for grid interconnection and protection testing',
      'Document all test results, deviations, and corrective actions in commissioning reports',
      'Support punch list development and resolution during construction turnover',
      'Train O&M personnel on system operation and emergency procedures',
      'Provide technical support during initial operational period and warranty',
    ],
    skills: [
      'BESS commissioning — FAT, SAT, and integrated system testing',
      'BMS and PCS configuration, parameterization, and testing',
      'DC electrical systems — battery string testing, insulation resistance, arc flash',
      'Protection relay testing (SEL, ABB, GE) and coordination studies',
      'SCADA/HMI integration and alarm configuration testing',
      'NFPA 855 and OSHA safety requirements for battery storage',
      'Technical documentation — commissioning plans, test reports, punchlist management',
      'Proficiency with Megger, Fluke, power quality analyzers, and commissioning software',
    ],
    qualifications: [
      "Bachelor's degree in Electrical Engineering or related technical field",
      '3+ years of commissioning experience in BESS, solar, or substation environments',
      'OSHA 30 certification required; NFPA 70E preferred',
      'Experience with major BESS OEMs and PCS vendors',
      'Ability to read and interpret single-line diagrams, protection coordination studies, and technical manuals',
      'Willingness to travel up to 75%',
    ],
    salaryRange: '$95,000 – $165,000',
    salaryNote:
      'BESS Commissioning Engineers typically earn $95,000–$165,000 annually. Per diem, travel allowances, and project bonuses often add significant compensation above base salary. Contract/1099 rates range from $75–$150/hour.',
    careerPath: [
      { level: '1', title: 'Commissioning Technician' },
      { level: '2', title: 'Commissioning Engineer' },
      { level: '3', title: 'Senior Commissioning Engineer' },
      { level: '4', title: 'Commissioning Manager' },
      { level: '5', title: 'Director of Commissioning / Technical Services' },
    ],
    relatedRoles: [
      { label: 'BESS Commissioning Manager', slug: 'bess-commissioning-manager-jobs' },
      { label: 'BESS Systems Engineer', slug: 'bess-systems-engineer-jobs' },
      { label: 'BESS Field Technician', slug: 'bess-field-technician-jobs' },
      { label: 'BESS Controls Engineer', slug: 'bess-controls-engineer-jobs' },
    ],
  },

  // ── BESS Commissioning Manager ────────────────────────────────
  {
    type: 'role',
    slug: 'bess-commissioning-manager-jobs',
    title: 'BESS Commissioning Manager Jobs — Battery Storage Commissioning Leadership',
    metaDescription:
      'Browse BESS Commissioning Manager jobs. Lead commissioning teams on utility-scale battery energy storage projects across the US.',
    heroTitle: 'BESS Commissioning Manager Jobs',
    heroSubtitle:
      'Lead commissioning operations across a portfolio of utility-scale BESS projects.',
    category: 'commissioning',
    about: [
      'A BESS Commissioning Manager leads the end-to-end commissioning function for battery energy storage projects — managing teams of commissioning engineers and technicians, coordinating with EPC contractors and OEMs, and ensuring that projects achieve commercial operation on schedule and in compliance with all technical, regulatory, and contractual requirements.',
      'Unlike a Commissioning Engineer who is hands-on with individual systems, the Commissioning Manager operates at a program level — developing commissioning standards, managing multiple simultaneous project commissioning efforts, interfacing with project management and development teams, and serving as the primary technical authority during grid integration and performance testing.',
      'As BESS project pipelines have expanded dramatically, experienced Commissioning Managers capable of scaling commissioning operations across dozens of projects per year are among the most valuable professionals in the industry.',
    ],
    responsibilities: [
      'Lead and manage a team of commissioning engineers and technicians across multiple projects',
      'Develop and maintain standardized commissioning plans, procedures, and documentation',
      'Coordinate with EPC contractors on construction turnover and commissioning readiness',
      'Interface with OEMs, utilities, and ISOs on grid integration testing and protection settings',
      'Review and approve FAT, SAT, and integrated commissioning test results',
      'Manage commissioning schedules, resource allocation, and subcontractor coordination',
      'Ensure compliance with NFPA 855, OSHA, and project-specific safety requirements',
      'Report commissioning status and risks to project management and executive leadership',
      'Drive continuous improvement of commissioning processes and lessons learned',
      'Support contract negotiations with commissioning subcontractors',
    ],
    skills: [
      'BESS commissioning program management — multiple simultaneous projects',
      'Team leadership and commissioning subcontractor management',
      'Deep technical knowledge of battery, PCS, BMS, and EMS systems',
      'Grid integration and protection testing coordination with utilities',
      'NFPA 855, UL 9540, and relevant safety standards',
      'Contract management and quality assurance',
      'Risk management and schedule recovery',
    ],
    qualifications: [
      "Bachelor's degree in Electrical Engineering or related field",
      '7+ years of experience in BESS or energy commissioning, including 2+ years in a leadership role',
      'Demonstrated experience managing commissioning across multiple simultaneous large-scale projects',
      'Strong knowledge of utility interconnection and protection requirements',
      'OSHA 30 required; PMP preferred',
    ],
    salaryRange: '$130,000 – $210,000',
    salaryNote:
      'BESS Commissioning Managers typically earn $130,000–$210,000+ with bonuses. Those managing large national portfolios or employed by top-tier developers often see total compensation well above this range.',
    careerPath: [
      { level: '1', title: 'Commissioning Engineer' },
      { level: '2', title: 'Senior Commissioning Engineer' },
      { level: '3', title: 'Commissioning Manager' },
      { level: '4', title: 'Director of Commissioning' },
      { level: '5', title: 'VP of Technical Services / Operations' },
    ],
    relatedRoles: [
      { label: 'BESS Commissioning Engineer', slug: 'bess-commissioning-engineer-jobs' },
      { label: 'BESS Project Manager', slug: 'bess-project-manager-jobs' },
      { label: 'BESS Systems Engineer', slug: 'bess-systems-engineer-jobs' },
      { label: 'BESS O&M Manager', slug: 'bess-operations-maintenance-jobs' },
    ],
  },

  // ── BESS Field Technician ─────────────────────────────────────
  {
    type: 'role',
    slug: 'bess-field-technician-jobs',
    title: 'BESS Field Technician Jobs — Battery Storage Service Technician Careers',
    metaDescription:
      'Browse BESS Field Technician and Service Technician jobs. Find battery energy storage O&M technician roles across the US — preventive maintenance, troubleshooting, and corrective work.',
    heroTitle: 'BESS Field Technician Jobs',
    heroSubtitle:
      'Keep utility-scale and C&I battery energy storage systems running at peak performance.',
    category: 'operations-maintenance',
    about: [
      'BESS Field Technicians are the skilled tradespeople who keep battery energy storage systems operating safely and reliably in the field. They perform preventive maintenance, respond to alarms and faults, execute corrective maintenance, and conduct performance inspections on utility-scale and commercial battery storage systems.',
      'The role requires a combination of electrical knowledge, comfort working with high-voltage DC systems, familiarity with BMS and SCADA interfaces, and strong safety discipline. BESS Field Technicians often work alone or in small crews at remote sites, requiring self-sufficiency and excellent troubleshooting skills.',
      'As the installed base of BESS systems across the US grows rapidly, the demand for qualified field technicians has far outpaced supply. Technicians with BESS-specific experience — particularly those familiar with LFP systems and major OEM platforms — command strong wages and have exceptional job security.',
    ],
    responsibilities: [
      'Perform scheduled preventive maintenance per OEM maintenance plans and O&M agreements',
      'Respond to system alarms, faults, and emergency callouts in a timely manner',
      'Diagnose and repair electrical, mechanical, and thermal management issues',
      'Replace battery modules, racks, and BMS components as needed',
      'Perform DC string testing, capacity testing, and performance verification',
      'Operate and monitor SCADA/HMI interfaces for system status and alarm management',
      'Maintain accurate maintenance logs, service records, and work orders in CMMS',
      'Coordinate with OEM technical support on warranty repairs and firmware updates',
      'Ensure all work is performed in compliance with NFPA 855, OSHA, and NFPA 70E lockout/tagout requirements',
      'Report site conditions, safety concerns, and performance anomalies to O&M management',
    ],
    skills: [
      'High-voltage DC electrical systems — safety, testing, and troubleshooting',
      'NFPA 70E — arc flash and electrical safety in the workplace',
      'Battery module replacement and string balancing',
      'BMS fault diagnosis and data logging',
      'SCADA/HMI operation and alarm response',
      'Thermal management system maintenance — HVAC, liquid cooling',
      'CMMS software (Maximo, SAP PM, UpKeep, or similar)',
      'Forklift certification and comfort working at heights',
    ],
    qualifications: [
      'High school diploma or GED required; Associate degree in Electrical Technology or related field preferred',
      '2+ years of experience in electrical maintenance, solar O&M, substation work, or BESS',
      'OSHA 10 required; OSHA 30 preferred',
      'NFPA 70E training and arc flash PPE experience',
      'Valid driver\'s license; ability to travel up to 50% (site-dependent)',
      'Ability to lift 50 lbs and work in outdoor environments in various weather conditions',
    ],
    salaryRange: '$55,000 – $95,000',
    salaryNote:
      'BESS Field Technicians typically earn $55,000–$95,000 annually depending on experience and location. Lead technicians and those with specialized OEM certifications often earn at the top of this range. Many positions include vehicle allowance, per diem, and overtime.',
    careerPath: [
      { level: '1', title: 'Junior / Entry-Level Field Technician' },
      { level: '2', title: 'Field Technician' },
      { level: '3', title: 'Senior / Lead Field Technician' },
      { level: '4', title: 'Site Manager / Field Supervisor' },
      { level: '5', title: 'O&M Manager / Regional Manager' },
    ],
    relatedRoles: [
      { label: 'BESS O&M Manager', slug: 'bess-operations-maintenance-jobs' },
      { label: 'BESS Commissioning Engineer', slug: 'bess-commissioning-engineer-jobs' },
      { label: 'BESS Controls Engineer', slug: 'bess-controls-engineer-jobs' },
    ],
  },

  // ── BESS Project Developer ────────────────────────────────────
  {
    type: 'role',
    slug: 'bess-project-developer-jobs',
    title: 'BESS Project Developer Jobs — Battery Energy Storage Development Careers',
    metaDescription:
      'Browse BESS Project Developer jobs. Find battery energy storage development roles — site control, interconnection, permitting, and offtake across the US.',
    heroTitle: 'BESS Project Developer Jobs',
    heroSubtitle:
      'Originate and advance battery energy storage projects from greenfield through NTP.',
    category: 'project-development',
    about: [
      'A BESS Project Developer identifies, originates, and advances battery energy storage projects from initial opportunity through notice to proceed (NTP) — securing site control, navigating the interconnection queue, obtaining permits, and structuring offtake agreements or merchant revenue strategies. They are the entrepreneurs of the BESS industry, turning grid needs and market signals into investable projects.',
      'Development requires a unique combination of skills: market intelligence to identify where storage is needed, real estate acumen to secure sites, regulatory expertise to navigate permitting and interconnection, and financial fluency to structure deals that attract capital. The best developers understand the technical requirements of BESS systems deeply enough to site projects correctly and avoid costly late-stage redesigns.',
      'As the US storage market has accelerated — driven by IRA incentives, state mandates, and the retirement of thermal generation — BESS developers with proven track records and active project pipelines are extraordinarily valuable. Experienced developers often receive equity participation in the projects they originate.',
    ],
    responsibilities: [
      'Identify and screen sites for BESS development based on grid constraints, land availability, and market economics',
      'Negotiate site control agreements — leases, purchase options, and easements',
      'Submit and manage interconnection applications across ERCOT, CAISO, PJM, MISO, and other ISOs',
      'Lead environmental studies, permitting, and AHJ approvals at local, state, and federal levels',
      'Structure and negotiate offtake agreements, tolling agreements, and capacity contracts',
      'Develop project pro formas, financial models, and investment memos',
      'Support project financing — debt, tax equity, and equity raises',
      'Manage stakeholder engagement — landowners, local governments, utilities, and communities',
      'Track regulatory changes, incentive programs (IRA, state programs), and market rule changes',
      'Support M&A activity — project acquisitions, portfolio sales, and JV structuring',
    ],
    skills: [
      'ISO interconnection processes — queue management, SIR/FIR, and GIA negotiation',
      'Real estate — site control, lease negotiation, and title review',
      'Permitting — NEPA, local zoning, conditional use permits, and environmental compliance',
      'Financial modeling — project IRR, LCOE, and return on equity analysis',
      'Offtake and revenue structures — PPA, capacity contract, merchant, and tolling agreements',
      'Market intelligence — ERCOT, CAISO, PJM energy storage economics',
      'GIS and site screening tools',
      'IRA investment tax credit (ITC) and production tax credit (PTC) structuring',
    ],
    qualifications: [
      "Bachelor's degree in Engineering, Finance, Environmental Science, or related field",
      '3+ years of utility-scale energy storage or renewable energy development experience',
      'Demonstrated track record of advancing projects through interconnection and permitting',
      'Strong financial modeling skills (Excel, Argus, or similar)',
      'Existing relationships with landowners, utilities, or offtakers a strong plus',
    ],
    salaryRange: '$100,000 – $180,000',
    salaryNote:
      'BESS Project Developers typically earn $100,000–$180,000 in base salary with significant upside through project bonuses, carried interest, and equity participation. Senior developers at top-tier IPPs can see total compensation well above $250,000.',
    careerPath: [
      { level: '1', title: 'Development Analyst / Associate' },
      { level: '2', title: 'Project Developer' },
      { level: '3', title: 'Senior Developer' },
      { level: '4', title: 'Director of Development' },
      { level: '5', title: 'VP of Development / Chief Development Officer' },
    ],
    relatedRoles: [
      { label: 'BESS Project Manager', slug: 'bess-project-manager-jobs' },
      { label: 'BESS Finance & Investment', slug: 'bess-finance-jobs' },
      { label: 'BESS Policy & Regulatory', slug: 'bess-policy-jobs' },
      { label: 'BESS Systems Engineer', slug: 'bess-systems-engineer-jobs' },
    ],
  },

  // ── BESS Controls Engineer ────────────────────────────────────
  {
    type: 'role',
    slug: 'bess-controls-engineer-jobs',
    title: 'BESS Controls Engineer Jobs — Battery Storage SCADA & Controls Careers',
    metaDescription:
      'Browse BESS Controls Engineer jobs. Find battery energy storage controls, SCADA, EMS, and software engineering roles across the US.',
    heroTitle: 'BESS Controls Engineer Jobs',
    heroSubtitle:
      'Design and deploy the control systems that optimize and protect battery energy storage assets.',
    category: 'software-controls',
    about: [
      'A BESS Controls Engineer designs, programs, and deploys the control systems — including SCADA, EMS, PLC, and protection relays — that manage how battery energy storage systems charge, discharge, respond to grid signals, and protect themselves and the grid from faults. They are the software and automation backbone of the modern BESS project.',
      'Controls Engineers work closely with systems engineers, commissioning teams, and operations staff to ensure that automated dispatch strategies, frequency response algorithms, and protection schemes are correctly implemented and validated. They often develop custom HMI interfaces, historian configurations, and remote monitoring dashboards that allow operators to manage assets across a portfolio.',
      'As BESS systems become increasingly sophisticated — participating in ancillary services markets, providing grid-forming inertia, and integrating with co-located renewables — the role of the Controls Engineer has become central to maximizing the value and reliability of storage assets.',
    ],
    responsibilities: [
      'Design and program EMS/SCADA systems for BESS dispatch and optimization',
      'Configure BMS communications interfaces (CANbus, Modbus, DNP3, IEC 61850)',
      'Develop and test PLC programs for BOP equipment control and sequencing',
      'Configure protection relay settings in coordination with systems and commissioning engineers',
      'Design HMI screens and operator interfaces for local and remote monitoring',
      'Implement grid services algorithms — frequency regulation, voltage support, peak shaving',
      'Integrate BESS systems with utility SCADA and ISO/RTO market systems',
      'Develop cybersecurity controls per NERC CIP or equivalent requirements',
      'Support factory and site acceptance testing of control systems',
      'Provide controls support during commissioning and operational troubleshooting',
    ],
    skills: [
      'SCADA platforms — OSIsoft PI, Ignition, GE iFIX, Wonderware, or similar',
      'EMS design and dispatch algorithm implementation',
      'PLC programming — Rockwell, Siemens, Schneider',
      'Communication protocols — Modbus TCP/RTU, DNP3, IEC 61850, CANbus, MQTT',
      'Protection relay configuration — SEL, ABB, GE Multilin',
      'Grid services — AGC, frequency regulation, volt/VAR, synthetic inertia',
      'Cybersecurity fundamentals — NERC CIP, network segmentation, firewalls',
      'Python, SQL, or other scripting for data analysis and automation',
    ],
    qualifications: [
      "Bachelor's degree in Electrical Engineering, Computer Engineering, or Controls Engineering",
      '3+ years of experience in BESS, power systems, or industrial controls',
      'Experience with utility-scale BESS or renewable energy control systems preferred',
      'Understanding of ISO/RTO market participation and telemetry requirements',
      'Ability to read electrical schematics and protection relay diagrams',
    ],
    salaryRange: '$100,000 – $175,000',
    salaryNote:
      'BESS Controls Engineers earn $100,000–$175,000 depending on experience and platform expertise. Those with deep ISO/RTO integration or grid-forming inverter experience command the highest compensation.',
    careerPath: [
      { level: '1', title: 'Controls / SCADA Technician' },
      { level: '2', title: 'Controls Engineer' },
      { level: '3', title: 'Senior Controls Engineer' },
      { level: '4', title: 'Lead / Principal Controls Engineer' },
      { level: '5', title: 'Director of Controls & Digital' },
    ],
    relatedRoles: [
      { label: 'BESS Systems Engineer', slug: 'bess-systems-engineer-jobs' },
      { label: 'BESS Commissioning Engineer', slug: 'bess-commissioning-engineer-jobs' },
      { label: 'BESS O&M Manager', slug: 'bess-operations-maintenance-jobs' },
    ],
  },

  // ── BESS O&M Manager ──────────────────────────────────────────
  {
    type: 'role',
    slug: 'bess-operations-maintenance-jobs',
    title: 'BESS O&M Manager Jobs — Battery Storage Operations & Maintenance Careers',
    metaDescription:
      'Browse BESS O&M Manager jobs. Find battery energy storage operations and maintenance leadership roles across the US.',
    heroTitle: 'BESS O&M Manager Jobs',
    heroSubtitle:
      'Maximize availability, safety, and performance of operational battery energy storage assets.',
    category: 'operations-maintenance',
    about: [
      'A BESS Operations & Maintenance (O&M) Manager oversees the safe, reliable, and efficient operation of battery energy storage systems after they reach commercial operation. They manage O&M teams, service contracts, corrective and preventive maintenance programs, and performance optimization — ensuring that assets meet their availability and performance guarantees.',
      'BESS O&M is a rapidly professionalizing field. As early-generation systems age and newer projects come online at scale, operators are developing sophisticated asset management practices informed by real operational data. O&M Managers must balance cost management with performance optimization, leveraging remote monitoring, predictive analytics, and OEM service relationships.',
      'O&M Managers may work for asset owners, independent power producers, third-party O&M service providers, or utilities. Those managing large portfolios — hundreds of megawatts across multiple sites — play a central role in the financial performance of the assets.',
    ],
    responsibilities: [
      'Manage day-to-day operations of a BESS portfolio — dispatch oversight, alarm response, and performance tracking',
      'Develop and implement preventive maintenance programs per OEM requirements and best practices',
      'Manage O&M service contracts and vendor performance',
      'Coordinate corrective maintenance, including battery module replacements and BMS/PCS repairs',
      'Monitor system performance metrics — availability, round-trip efficiency, state of health',
      'Manage site safety programs — NFPA 855, OSHA, lockout/tagout, and emergency response plans',
      'Coordinate with ISO/RTO for market participation, dispatch scheduling, and compliance reporting',
      'Manage warranties, OEM technical support, and equipment service agreements',
      'Develop and manage O&M budgets and capital expenditure plans',
      'Lead incident investigations, root cause analysis, and corrective action programs',
    ],
    skills: [
      'BESS system operations — dispatch, performance monitoring, and alarm management',
      'Preventive and corrective maintenance program development',
      'OEM contract management and warranty administration',
      'CMMS platforms — Maximo, SAP PM, UpKeep',
      'ISO/RTO market participation and compliance',
      'Budget management and financial reporting',
      'NFPA 855, OSHA, and battery storage safety requirements',
      'Team leadership and field technician management',
    ],
    qualifications: [
      "Bachelor's degree in Engineering, Operations Management, or related field; equivalent experience considered",
      '5+ years of experience in energy storage, renewable energy, or power plant O&M',
      '2+ years in an O&M leadership or supervisory role',
      'Experience managing multi-site portfolios preferred',
      'Strong understanding of battery degradation, state of health, and performance guarantees',
    ],
    salaryRange: '$100,000 – $165,000',
    salaryNote:
      'BESS O&M Managers typically earn $100,000–$165,000 depending on portfolio size and organizational complexity. Directors of O&M managing large national portfolios often exceed $180,000 total compensation.',
    careerPath: [
      { level: '1', title: 'Field Technician / Site Technician' },
      { level: '2', title: 'Site Manager / Lead Technician' },
      { level: '3', title: 'O&M Manager' },
      { level: '4', title: 'Director of O&M' },
      { level: '5', title: 'VP of Operations' },
    ],
    relatedRoles: [
      { label: 'BESS Field Technician', slug: 'bess-field-technician-jobs' },
      { label: 'BESS Controls Engineer', slug: 'bess-controls-engineer-jobs' },
      { label: 'BESS Project Manager', slug: 'bess-project-manager-jobs' },
    ],
  },

  // ── BESS Sales & Business Development ────────────────────────
  {
    type: 'role',
    slug: 'bess-sales-jobs',
    title: 'BESS Sales Jobs — Battery Energy Storage Sales & Business Development Careers',
    metaDescription:
      'Browse BESS Sales and Business Development jobs. Find battery energy storage sales, origination, and BD roles at OEMs, developers, EPCs, and service providers.',
    heroTitle: 'BESS Sales & Business Development Jobs',
    heroSubtitle:
      'Drive growth in one of the fastest-expanding markets in the global energy industry.',
    category: 'sales-business-development',
    about: [
      'BESS Sales and Business Development professionals drive revenue growth for battery energy storage manufacturers, EPCs, developers, O&M service providers, and technology companies. They identify customer needs, structure commercial proposals, manage complex multi-stakeholder sales cycles, and close deals that range from C&I behind-the-meter systems to utility-scale grid storage projects worth hundreds of millions of dollars.',
      'The BESS sales landscape is technically sophisticated — buyers are engineers, project developers, and utilities with deep knowledge of what they need. Successful BESS sales professionals combine commercial acumen with genuine technical fluency: they understand battery chemistry, grid services, interconnection economics, and the regulatory environment well enough to have credible conversations with any stakeholder.',
      'Business development roles focus on partnerships, channel relationships, market expansion, and strategic origination. These professionals identify new market opportunities, structure JVs and teaming agreements, and develop the relationships that drive a pipeline of future projects.',
    ],
    responsibilities: [
      'Develop and manage a pipeline of BESS opportunities across target customer segments',
      'Lead customer discovery, needs assessment, and technical solution design',
      'Prepare and present commercial proposals, pricing models, and technical packages',
      'Negotiate term sheets, offtake agreements, supply contracts, and service agreements',
      'Coordinate with engineering, legal, and finance teams through the deal cycle',
      'Develop and maintain relationships with utilities, developers, EPCs, and C&I customers',
      'Track market developments, competitive landscape, and regulatory changes affecting BESS economics',
      'Attend industry conferences and events to build pipeline and brand awareness',
      'Achieve quarterly and annual revenue targets',
      'Support marketing with thought leadership content, case studies, and customer references',
    ],
    skills: [
      'BESS market knowledge — utility-scale, front-of-the-meter, and C&I applications',
      'Complex B2B sales — long cycle, multi-stakeholder, technical product sales',
      'Contract negotiation — supply agreements, O&M contracts, and offtake structures',
      'Financial modeling — customer ROI, project economics, and LCOE analysis',
      'CRM proficiency — Salesforce or HubSpot',
      'Presentation and executive communication skills',
      'Understanding of ERCOT, CAISO, PJM energy storage markets and grid services revenue',
    ],
    qualifications: [
      "Bachelor's degree in Engineering, Business, or related field",
      '4+ years of sales or business development experience in energy storage, renewable energy, or power',
      'Demonstrated track record of meeting or exceeding sales targets',
      'Existing relationships with utilities, developers, or C&I customers a strong plus',
      'Ability to travel up to 40%',
    ],
    salaryRange: '$100,000 – $180,000 base + commission',
    salaryNote:
      'BESS Sales professionals earn $100,000–$180,000 in base salary with uncapped commission or bonus structures. Total compensation for high performers regularly exceeds $300,000. Business Development Directors and VPs of Sales typically see base salaries of $160,000–$220,000+.',
    careerPath: [
      { level: '1', title: 'Sales Associate / Account Manager' },
      { level: '2', title: 'Account Executive / Business Development Manager' },
      { level: '3', title: 'Senior Account Executive / Regional Sales Manager' },
      { level: '4', title: 'Director of Sales / Director of Business Development' },
      { level: '5', title: 'VP of Sales / Chief Revenue Officer' },
    ],
    relatedRoles: [
      { label: 'BESS Project Developer', slug: 'bess-project-developer-jobs' },
      { label: 'BESS Finance & Investment', slug: 'bess-finance-jobs' },
      { label: 'BESS Project Manager', slug: 'bess-project-manager-jobs' },
    ],
  },

  // ── BESS Finance & Investment ─────────────────────────────────
  {
    type: 'role',
    slug: 'bess-finance-jobs',
    title: 'BESS Finance & Investment Jobs — Battery Energy Storage Finance Careers',
    metaDescription:
      'Browse BESS Finance and Investment jobs. Find battery energy storage project finance, tax equity, M&A, and investment analysis roles.',
    heroTitle: 'BESS Finance & Investment Jobs',
    heroSubtitle:
      'Structure the deals that finance the next generation of grid-scale battery storage.',
    category: 'finance-investment',
    about: [
      'Finance and investment professionals in the BESS industry structure, underwrite, and execute the transactions that bring battery storage projects to life. From project finance and tax equity to M&A and infrastructure fund management, these roles sit at the nexus of clean energy policy, financial engineering, and operational due diligence.',
      'The IRA has dramatically expanded the investable BESS universe — standalone storage is now ITC-eligible, and the resulting wave of development has created strong demand for professionals who understand both the financial and technical dimensions of these assets. BESS finance requires understanding how batteries degrade, how they generate revenue across multiple market products, and how risk is allocated between developers, lenders, tax equity investors, and offtakers.',
      'Roles range from analyst-level project finance at developers or banks to senior investment roles at infrastructure funds, asset managers, and private equity firms with energy storage mandates.',
    ],
    responsibilities: [
      'Develop and maintain project financial models — IRR, NPV, debt sizing, and returns analysis',
      'Structure and negotiate project finance transactions — debt, tax equity, and equity',
      'Support M&A diligence — commercial, technical, financial, and legal review of BESS assets',
      'Prepare investment committee memos and presentations',
      'Manage relationships with lenders, tax equity investors, and independent engineers',
      'Track IRA, ITC, and state incentive developments affecting BESS economics',
      'Evaluate offtake and revenue structures — PPA, capacity contracts, merchant, and ancillary services',
      'Monitor portfolio asset performance and covenant compliance',
      'Support fundraising and LP reporting for energy storage fund strategies',
    ],
    skills: [
      'Project finance modeling — debt sizing, sculpting, tax equity (flip, partnership flip)',
      'IRA investment tax credit (ITC) and transferability structuring',
      'BESS revenue modeling — energy arbitrage, capacity, ancillary services, demand charge reduction',
      'M&A — buy-side and sell-side diligence for energy storage assets',
      'Lender and investor relations',
      'Excel / financial modeling proficiency',
      'Understanding of BESS technology, degradation, and performance guarantees',
    ],
    qualifications: [
      "Bachelor's degree in Finance, Economics, Engineering, or related field; MBA or CFA preferred",
      '3+ years of experience in project finance, investment banking, or private equity — renewable energy preferred',
      'Strong financial modeling skills',
      'Understanding of US renewable energy tax incentives and energy markets',
    ],
    salaryRange: '$95,000 – $200,000',
    salaryNote:
      'Compensation varies significantly by role type and firm. Project finance analysts at developers earn $95,000–$130,000; VPs at infrastructure funds and investment banks earn $175,000–$300,000+ including carry and bonus.',
    careerPath: [
      { level: '1', title: 'Financial Analyst' },
      { level: '2', title: 'Associate / Senior Analyst' },
      { level: '3', title: 'Manager / Vice President' },
      { level: '4', title: 'Director / Principal' },
      { level: '5', title: 'Managing Director / Partner' },
    ],
    relatedRoles: [
      { label: 'BESS Project Developer', slug: 'bess-project-developer-jobs' },
      { label: 'BESS Sales & Business Development', slug: 'bess-sales-jobs' },
      { label: 'BESS Policy & Regulatory', slug: 'bess-policy-jobs' },
    ],
  },

  // ── BESS Policy & Regulatory ──────────────────────────────────
  {
    type: 'role',
    slug: 'bess-policy-jobs',
    title: 'BESS Policy & Regulatory Jobs — Battery Energy Storage Policy Careers',
    metaDescription:
      'Browse BESS Policy and Regulatory Affairs jobs. Find battery energy storage policy, government affairs, and regulatory strategy roles.',
    heroTitle: 'BESS Policy & Regulatory Jobs',
    heroSubtitle:
      'Shape the regulatory landscape that enables the US battery storage market to scale.',
    category: 'policy-regulatory',
    about: [
      'Policy and regulatory affairs professionals in the BESS industry engage with FERC, NERC, state PUCs, ISOs/RTOs, and legislatures to shape the rules that govern how battery storage systems are permitted, interconnected, dispatched, and compensated. They sit at the frontier of energy transition policy, where technical realities meet political and legal constraints.',
      'The US storage market has been profoundly shaped by regulatory decisions — FERC Order 841, the IRA, state storage mandates, and ISO market rule changes have collectively unlocked hundreds of billions of dollars in investment. Policy professionals who understand both the technical and regulatory dimensions of BESS are essential to companies navigating this landscape.',
      'These roles exist at developers, trade associations (ESA, ACORE, SEIA), law firms, consultancies, utilities, and government agencies. The ability to communicate complex technical concepts to non-technical policymakers — and to translate regulatory changes into business implications — is the core competency.',
    ],
    responsibilities: [
      'Monitor and analyze FERC, NERC, state PUC, and ISO/RTO rulemaking affecting BESS',
      'Develop regulatory strategy and comment letters on behalf of the company or association',
      'Engage with legislators, regulators, and agency staff on energy storage policy priorities',
      'Track state energy storage mandates, incentive programs, and procurement requirements',
      'Analyze IRA, ITC, and federal energy policy developments affecting BESS economics',
      'Coordinate interconnection policy advocacy — queue reform, studyprocess, and cost allocation',
      'Represent the company at industry working groups, trade associations, and regulatory proceedings',
      'Prepare policy briefs, white papers, and regulatory filings',
      'Brief executive leadership and boards on policy risks and opportunities',
    ],
    skills: [
      'FERC, NERC, and ISO/RTO regulatory processes',
      'State energy policy — PUC proceedings, legislative advocacy',
      'Energy storage market design — capacity markets, ancillary services, interconnection',
      'IRA, ITC, and federal energy incentive policy',
      'Regulatory writing — comment letters, white papers, and policy briefs',
      'Stakeholder engagement and coalition building',
      'Technical fluency in BESS systems and grid operations',
    ],
    qualifications: [
      "JD, Master's in Public Policy, Energy Policy, or Engineering; or equivalent experience",
      '4+ years of experience in energy regulatory affairs, government, or policy',
      'Direct experience engaging with FERC, state PUCs, or ISO/RTOs preferred',
      'Strong written communication and public speaking skills',
      'Understanding of energy storage technology and market economics',
    ],
    salaryRange: '$95,000 – $175,000',
    salaryNote:
      'BESS Policy and Regulatory professionals earn $95,000–$175,000 depending on experience and organization type. Law firm partners and senior government affairs executives at major companies can earn significantly more.',
    careerPath: [
      { level: '1', title: 'Policy Analyst / Regulatory Analyst' },
      { level: '2', title: 'Manager of Regulatory Affairs' },
      { level: '3', title: 'Senior Manager / Director of Policy' },
      { level: '4', title: 'Director of Government Affairs' },
      { level: '5', title: 'VP of Policy / Chief Policy Officer' },
    ],
    relatedRoles: [
      { label: 'BESS Project Developer', slug: 'bess-project-developer-jobs' },
      { label: 'BESS Finance & Investment', slug: 'bess-finance-jobs' },
      { label: 'BESS Sales & Business Development', slug: 'bess-sales-jobs' },
    ],
  },
];

// Export as a keyed map for fast lookup
export const ROLE_PAGES: Record<string, RolePage> = Object.fromEntries(
  ALL_ROLES.map((r) => [r.slug, r])
);

export const ALL_ROLE_SLUGS = ALL_ROLES.map((r) => r.slug);
