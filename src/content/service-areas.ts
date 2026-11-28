import { coveredPostcodes } from './site';

// Postcode areas we cover, with the main towns in each, for the "Areas we cover" sections,
// structured data and llms.txt. The district lists come from `coveredPostcodes` in site.ts,
// so the postcode checker and these pages always agree.

export interface ServiceAreaGroup {
  /** Postcode area prefix(es), e.g. 'TW' or 'WC & EC'. */
  code: string;
  /** Short heading, e.g. 'Twickenham, Richmond & Hounslow'. */
  name: string;
  region: string;
  towns: readonly string[];
  districts: readonly string[];
}

const districtsFor = (...prefixes: string[]) =>
  coveredPostcodes.filter((district) => prefixes.some((prefix) => new RegExp(`^${prefix}\\d`).test(district)));

const groups: Omit<ServiceAreaGroup, 'districts'>[] = [
  {
    code: 'TW',
    name: 'Twickenham, Richmond & Hounslow',
    region: 'West London',
    towns: ['Twickenham', 'Richmond', 'Hounslow', 'Isleworth', 'Brentford', 'Feltham', 'Hampton', 'Teddington', 'Ashford', 'Staines', 'Sunbury', 'Egham']
  },
  {
    code: 'UB',
    name: 'Southall, Hayes & Uxbridge',
    region: 'West London',
    towns: ['Southall', 'Hayes', 'Northolt', 'Greenford', 'Uxbridge', 'West Drayton', 'Yiewsley']
  },
  {
    code: 'W',
    name: 'West London',
    region: 'West London',
    towns: ['Ealing', 'Acton', 'Chiswick', 'Hammersmith', 'Hanwell', 'Kensington', 'Notting Hill', "Shepherd's Bush", 'Paddington', 'Maida Vale', 'Marylebone']
  },
  {
    code: 'HA',
    name: 'Harrow & Wembley',
    region: 'North West London',
    towns: ['Harrow', 'Wembley', 'Pinner', 'Ruislip', 'Northwood', 'Stanmore', 'Edgware']
  },
  {
    code: 'NW',
    name: 'North West London',
    region: 'North West London',
    towns: ['Camden', 'Hampstead', 'Kilburn', 'Kentish Town', "St John's Wood", 'Hendon', 'Golders Green', 'Willesden', 'Cricklewood', 'Mill Hill', 'Colindale']
  },
  {
    code: 'KT',
    name: 'Kingston, Epsom & Weybridge',
    region: 'Surrey',
    towns: ['Kingston upon Thames', 'Surbiton', 'New Malden', 'Worcester Park', 'Chessington', 'Esher', 'East Molesey', 'Walton-on-Thames', 'Weybridge', 'Addlestone', 'Chertsey', 'Cobham', 'Epsom', 'Leatherhead', 'Tadworth']
  },
  {
    code: 'GU',
    name: 'Guildford, Woking & Camberley',
    region: 'Surrey & Hampshire borders',
    towns: ['Guildford', 'Woking', 'Camberley', 'Farnham', 'Godalming', 'Farnborough', 'Aldershot', 'Bagshot', 'Haslemere', 'Cranleigh']
  },
  {
    code: 'SM',
    name: 'Sutton & Morden',
    region: 'Surrey',
    towns: ['Sutton', 'Cheam', 'Carshalton', 'Wallington', 'Morden', 'Banstead']
  },
  {
    code: 'CR',
    name: 'Croydon & Purley',
    region: 'Surrey',
    towns: ['Croydon', 'South Croydon', 'Purley', 'Coulsdon', 'Mitcham', 'Thornton Heath', 'Caterham', 'Warlingham']
  },
  {
    code: 'SL',
    name: 'Slough, Windsor & Maidenhead',
    region: 'Berkshire & Buckinghamshire',
    towns: ['Slough', 'Windsor', 'Maidenhead', 'Ascot', 'Marlow', 'Burnham', 'Iver', 'Gerrards Cross']
  },
  {
    code: 'SW',
    name: 'South West London',
    region: 'South West London',
    towns: ['Westminster', 'Chelsea', 'Fulham', 'Battersea', 'Clapham', 'Brixton', 'Putney', 'Wandsworth', 'Wimbledon', 'Streatham', 'Tooting', 'Balham', 'Barnes', 'Mortlake', 'Raynes Park']
  },
  {
    code: 'WC & EC',
    name: 'Central London & the City',
    region: 'Central London',
    towns: ['Holborn', 'Bloomsbury', 'Covent Garden', 'Clerkenwell', 'Farringdon', 'the City of London']
  },
  {
    code: 'N',
    name: 'North London',
    region: 'North London',
    towns: ['Islington', 'Highgate', 'Holloway', 'Finsbury Park', 'Muswell Hill', 'Finchley', 'Hornsey', 'Stoke Newington', 'Tottenham', 'Wood Green', 'Palmers Green', 'Southgate', 'Edmonton', 'Whetstone']
  },
  {
    code: 'EN',
    name: 'Enfield & Barnet',
    region: 'North London & Hertfordshire',
    towns: ['Enfield', 'Barnet', 'Potters Bar', 'Cheshunt', 'Waltham Cross', 'Waltham Abbey', 'Hoddesdon']
  },
  {
    code: 'E',
    name: 'East London',
    region: 'East London',
    towns: ['Whitechapel', 'Bethnal Green', 'Bow', 'Hackney', 'Stratford', 'Canary Wharf', 'Poplar', 'Walthamstow', 'Leyton', 'Leytonstone', 'Forest Gate', 'East Ham', 'Chingford', 'South Woodford']
  },
  {
    code: 'IG',
    name: 'Ilford & Barking',
    region: 'East London & Essex',
    towns: ['Ilford', 'Barking', 'Redbridge', 'Woodford Green', 'Chigwell', 'Buckhurst Hill', 'Loughton']
  },
  {
    code: 'RM',
    name: 'Romford & Dagenham',
    region: 'East London & Essex',
    towns: ['Romford', 'Dagenham', 'Hornchurch', 'Upminster', 'Rainham', 'South Ockendon', 'Grays', 'Purfleet']
  },
  {
    code: 'SE',
    name: 'South East London',
    region: 'South East London',
    towns: ['Southwark', 'Bermondsey', 'Peckham', 'Dulwich', 'Greenwich', 'Blackheath', 'Lewisham', 'Catford', 'Forest Hill', 'Sydenham', 'Crystal Palace', 'Norwood', 'Eltham', 'Woolwich', 'Thamesmead']
  },
  {
    code: 'BR',
    name: 'Bromley & Orpington',
    region: 'South East London & Kent',
    towns: ['Bromley', 'Beckenham', 'West Wickham', 'Hayes', 'Chislehurst', 'Orpington', 'Swanley']
  }
];

export const serviceAreaGroups: ServiceAreaGroup[] = groups.map((group) => ({
  ...group,
  districts: districtsFor(...group.code.split(' & '))
}));

const listedDistricts = serviceAreaGroups.flatMap((group) => group.districts);
const missing = coveredPostcodes.filter((district) => !listedDistricts.includes(district));
if (missing.length > 0 || listedDistricts.length !== coveredPostcodes.length) {
  throw new Error(`Service area groups do not match coveredPostcodes. Missing: ${missing.join(', ')}`);
}

/** 'TW, UB, W, HA, …' in the order above. */
export const postcodeAreaList = serviceAreaGroups.flatMap((group) => group.code.split(' & ')).join(', ');

/** 'TW1–TW20' (or 'WC1–WC2, EC1–EC4') summary of one group's districts. */
export const districtRange = (group: ServiceAreaGroup) =>
  group.code
    .split(' & ')
    .map((prefix) => {
      const districts = districtsFor(prefix);
      return districts.length > 1 ? `${districts[0]}–${districts.at(-1)}` : districts[0];
    })
    .join(', ');

/** Plain-English coverage answer used in FAQs, so AI answer engines get one consistent statement. */
export const coverageSummary =
  'We mainly serve West London and Surrey. We also cover most of Greater London and nearby parts of Berkshire, Buckinghamshire, Hertfordshire, Essex, Kent and Hampshire. ' +
  `That covers ${coveredPostcodes.length} postcode districts in the ${postcodeAreaList} postcode areas, ` +
  'including Twickenham, Richmond, Hounslow, Ealing, Kingston, Guildford, Woking, Slough, Harrow, Croydon, Bromley, Romford and Enfield.';

/** schema.org areaServed: the main regions plus every town listed above. */
export const areaServedSchema = [
  { '@type': 'Place', name: 'West London' },
  { '@type': 'AdministrativeArea', name: 'Surrey' },
  { '@type': 'AdministrativeArea', name: 'Greater London' },
  ...serviceAreaGroups.flatMap((group) =>
    group.towns.map((town) => ({
      '@type': 'Place',
      name: town.replace(/^the /, ''),
      address: { '@type': 'PostalAddress', addressRegion: group.region, addressCountry: 'GB' }
    }))
  )
];
