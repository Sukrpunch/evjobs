// ============================================================
// BESSjobs.com — Company Contact Emails
// Used for: candidate follow alerts + monthly digest emails
// For unclaimed companies only — update as we research contacts
// ============================================================

export interface CompanyContact {
  slug: string;
  name: string;
  alertEmail: string;       // Where to send follow alerts + digest
  contactName?: string;     // Named contact if known (e.g. "Sarah Jones, Head of Talent")
  unsubscribed?: boolean;   // Honor unsubscribe requests
}

const companyContacts: CompanyContact[] = [
  { slug: 'fluence-energy',        name: 'Fluence Energy',        alertEmail: 'careers@fluenceenergy.com' },
  { slug: 'powin-energy',          name: 'Powin Energy',          alertEmail: 'careers@powin.com' },
  { slug: 'flexgen-power-systems', name: 'FlexGen Power Systems', alertEmail: 'careers@flexgen.com' },
  { slug: 'stem-inc',              name: 'Stem Inc',              alertEmail: 'careers@stem.com' },
  { slug: 'form-energy',           name: 'Form Energy',           alertEmail: 'jobs@formenergy.com' },
  { slug: 'eos-energy-enterprises',name: 'Eos Energy',            alertEmail: 'careers@eosenergystorage.com' },
  { slug: 'arevon-energy',         name: 'Arevon Energy',         alertEmail: 'careers@arevon.com' },
  { slug: 'aypa-power',            name: 'Aypa Power',            alertEmail: 'careers@aypa.com' },
  { slug: 'jupiter-power',         name: 'Jupiter Power',         alertEmail: 'hello@jupiterpower.io' },
  { slug: 'plus-power',            name: 'Plus Power',            alertEmail: 'careers@pluspower.com' },
  { slug: 'primergy-solar',        name: 'Primergy Solar',        alertEmail: 'careers@primergysolar.com' },
  { slug: 'hecate-energy',         name: 'Hecate Energy',         alertEmail: 'info@hecateenergy.com' },
  { slug: 'broad-reach-power',     name: 'Broad Reach Power',     alertEmail: 'careers@broadreachpower.com' },
  { slug: 'eolian',                name: 'Eolian',                alertEmail: 'careers@eolian.com' },
  { slug: 'key-capture-energy',    name: 'Key Capture Energy',    alertEmail: 'info@keycaptureenergy.com' },
  { slug: 'nine-dot-energy',       name: 'NineDot Energy',        alertEmail: 'careers@ninedotenergy.com' },
  { slug: 'convergent-energy',     name: 'Convergent Energy',     alertEmail: 'careers@convergent.energy' },
  { slug: 'esvolta',               name: 'esVolta',               alertEmail: 'info@esvolta.com' },
  { slug: 'ambri',                 name: 'Ambri',                 alertEmail: 'careers@ambri.com' },
  { slug: 'energy-vault',          name: 'Energy Vault',          alertEmail: 'careers@energyvault.com' },
  // Add more as we research contacts — target HR / Talent Acquisition leads
];

export default companyContacts;
