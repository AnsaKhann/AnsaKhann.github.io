import type { ImageMetadata } from 'astro';
import boschWasher from '../assets/blog/bosch-washing-machine-check-inlet/faulty-inlet-valve-bosch-washing-machine.jpg';
import aegDishwasher from '../assets/blog/aeg-dishwasher-overflowing/aeg-dishwasher-overflowing.jpg';
import delonghiCooker from '../assets/blog/delonghi-cooker-tripping-electrics/delonghi-range-cooker.webp';
import kenwoodCooker from '../assets/blog/kenwood-oven-taking-too-long-to-cook/kenwood-special-edition-cooker.jpg';
import siemensDryer from '../assets/blog/siemens-tumble-dryer-drive-belt/siemens-tumble-dryer-opened-for-repair.jpg';
import { businessInfo } from './site';
import { coverageSummary } from './service-areas';
import { maxSearchTitleLength } from '../lib/blog-posts';

/** The pricing plans (and their repair pages) a brand page can point to. */
type PlanId = 'pricing-cooker' | 'pricing-washing-machine' | 'pricing-dryer' | 'pricing-dishwasher';

interface Faq {
  question: string;
  answer: string;
}

interface BrandEntry {
  /** URL slug: the page lives at /{slug}-appliance-repair/. */
  slug: string;
  name: string;
  /** Extra spellings that identify this brand in blog titles and tags. */
  aliases?: readonly string[];
  description: string;
  intro: string;
  about: readonly string[];
  /** Appliance types we repair for this brand, with brand-specific detail where we have it. */
  appliances: readonly { planId: PlanId; text?: string }[];
  faqs: readonly Faq[];
  photo?: { src: ImageMetadata; alt: string; caption: string };
}

export interface BrandPage extends BrandEntry {
  pageHref: string;
  seoTitle: string;
  appliances: readonly { planId: PlanId; text: string }[];
  faqs: readonly Faq[];
  whatsappUrl: string;
}

const price = businessInfo.startingPriceFormatted;
export const brandHeroBullets = [
  `From ${price}, including diagnosis and labour for the repair you approve`,
  'Parts quoted before work begins',
  businessInfo.openingHoursShort
];
export const brandPricingDetails =
  'The starting price covers on-site diagnosis and labour for the repair you approve. If you need a part, we quote it separately. The return visit to fit an ordered part is included.';

const genericApplianceText: Record<PlanId, (name: string) => string> = {
  'pricing-cooker': (name) =>
    `${name} ovens and cookers that won’t heat, have a fan or grill that has stopped, or trip the electrics.`,
  'pricing-washing-machine': (name) =>
    `${name} washing machines that won’t drain, spin or fill, leak, or stop with an error code.`,
  'pricing-dryer': (name) =>
    `${name} tumble dryers that won’t heat or turn, take too long to dry, or keep stopping mid-cycle.`,
  'pricing-dishwasher': (name) =>
    `${name} dishwashers that leak, won’t drain, don’t clean or dry properly, or show an error code.`
};

const sharedFaqs = (name: string): Faq[] => [
  {
    question: `How much does a ${name} repair cost?`,
    answer: `${name} repairs start from ${price}. ${brandPricingDetails}`
  },
  {
    question: `Are you an official ${name} repair service?`,
    answer: `No. Ask Appliance Repairs Ltd is an independent repair company, and we are not affiliated with or authorised by ${name}. We repair ${name} appliances in customers’ homes and explain the fault and the price before any work goes ahead.`
  },
  {
    question: `Will an independent repair affect my ${name} warranty?`,
    answer: `If your appliance is still under the manufacturer’s warranty, contact ${name} first, as a repair by anyone else may affect your cover. Once the warranty has ended, we can diagnose and repair the fault for you.`
  },
  {
    question: `Do you repair ${name} appliances in my area?`,
    answer: `Call or message us on WhatsApp with your postcode to book. ${coverageSummary}`
  }
];

const entries: BrandEntry[] = [
  {
    slug: 'aeg',
    name: 'AEG',
    description: `AEG oven, washing machine, dryer or dishwasher playing up? Independent AEG repairs in West London & Surrey from ${price}, quoted before work starts.`,
    intro:
      'We repair AEG ovens, washing machines, tumble dryers and dishwashers in homes across West London and Surrey. Our engineer finds the fault, explains it and quotes before any work goes ahead.',
    about: [
      'AEG appliances are well built, and many faults come down to a single part, such as a pump, a sensor, a heating element or a blocked hose. That usually makes a repair worth doing.',
      'AEG and Zanussi belong to the same group, Electrolux, so the two brands often share parts. On a recent AEG dishwasher that kept overflowing, the cause was a blocked pressure hose, and clearing it fixed the fault.'
    ],
    appliances: [
      { planId: 'pricing-cooker', text: 'AEG built-in ovens and cookers that won’t heat, have a fan that won’t turn, or a grill or selector switch that has failed.' },
      { planId: 'pricing-washing-machine' },
      { planId: 'pricing-dryer', text: 'AEG condenser and heat pump dryers that won’t heat or turn, or keep showing the water tank warning.' },
      { planId: 'pricing-dishwasher', text: 'AEG dishwashers that overflow, leak, show i30 or won’t drain.' }
    ],
    faqs: [
      {
        question: 'What does i30 mean on an AEG dishwasher?',
        answer: 'AEG says i30 means the anti-flood protection has detected water in the base of the dishwasher. Turn off the water supply and switch the dishwasher off. If the code comes back after a restart, there is a leak or an overfilling fault that needs an engineer.'
      }
    ],
    photo: {
      src: aegDishwasher,
      alt: 'An AEG integrated dishwasher with its door open in a customer’s kitchen, showing the racks and the tub base',
      caption: 'This AEG dishwasher kept overflowing until our engineer cleared its blocked pressure hose.'
    }
  },
  {
    slug: 'beko',
    name: 'Beko',
    description: `Beko washing machine, dryer, dishwasher or cooker not working? Independent Beko repairs across West London & Surrey from ${price}, with the price agreed first.`,
    intro:
      'We repair Beko washing machines, tumble dryers, dishwashers and cookers across West London and Surrey. You get a clear diagnosis and a quote before we start.',
    about: [
      'Beko is one of the most common appliance brands in UK homes, and plenty of Beko machines are still in daily use well after their warranty ends. Faults like a worn drive belt, a blocked pump or a failed heating element are usually straightforward to put right.',
      'Before we order a part, we check the model number and tell you whether the repair makes sense for the age of the appliance.'
    ],
    appliances: [
      { planId: 'pricing-washing-machine' },
      { planId: 'pricing-dryer' },
      { planId: 'pricing-dishwasher' },
      { planId: 'pricing-cooker' }
    ],
    faqs: [
      {
        question: 'Is it worth repairing an older Beko appliance?',
        answer: 'Often, yes. Many faults on Beko machines come down to one part, such as a pump, belt or element, and replacing it costs far less than a new appliance. We tell you what we find and what the repair will cost, so you can decide before any work goes ahead.'
      }
    ]
  },
  {
    slug: 'bosch',
    name: 'Bosch',
    description: `Bosch washing machine, dishwasher, dryer or oven not working? Independent Bosch repairs across West London & Surrey from ${price}. We quote before work starts.`,
    intro:
      'We repair Bosch washing machines, dishwashers, tumble dryers and ovens in homes across West London and Surrey, from error codes to leaks, drainage and heating faults.',
    about: [
      'Bosch is the brand we see most often. Bosch, Siemens and Neff are all made by the same company, BSH, so many of their machines share parts and work in similar ways.',
      'Recent Bosch jobs include a washing machine showing “Check inlet”, fixed with a new water inlet valve, and a dishwasher flashing E31-00, where a leaking sump seal had set off the flood protection.'
    ],
    appliances: [
      { planId: 'pricing-washing-machine', text: 'Bosch washing machines showing “Check inlet” or E17, or that won’t drain, spin or fill.' },
      { planId: 'pricing-dishwasher', text: 'Bosch dishwashers showing E15 or E31-00, leaking, not draining or not drying.' },
      { planId: 'pricing-dryer', text: 'Bosch condenser and heat pump dryers that won’t heat or turn, or keep asking you to empty the tank.' },
      { planId: 'pricing-cooker', text: 'Bosch built-in ovens and cookers that won’t heat, trip the electrics or have a fan that won’t turn.' }
    ],
    faqs: [
      {
        question: 'What does “Check inlet” mean on a Bosch washing machine?',
        answer: 'It means the machine isn’t taking in water fast enough. Check that the tap is fully open, the inlet hose isn’t kinked and the hose filter is clear. If the warning comes back, the usual cause is a faulty water inlet valve, which we can test and replace.'
      },
      {
        question: 'What should I do if my Bosch dishwasher shows E31-00?',
        answer: 'E31-00 means the flood protection has detected a leak inside the dishwasher. Turn off the water tap, switch the dishwasher off and unplug it, and don’t keep resetting it. The leak needs to be found and fixed before the dishwasher is used again.'
      }
    ],
    photo: {
      src: boschWasher,
      alt: 'Our engineer holding the faulty water inlet valve removed from a white Bosch washing machine, in front of the machine',
      caption: 'The faulty inlet valve our engineer removed from a Bosch washing machine that was showing “Check inlet”.'
    }
  },
  {
    slug: 'delonghi',
    name: 'De’Longhi',
    aliases: ["De'Longhi", 'DeLonghi', 'Delonghi'],
    description: `De’Longhi range cooker or oven not heating or tripping the electrics? Independent De’Longhi cooker repairs in West London & Surrey from ${price}.`,
    intro:
      'We repair De’Longhi range cookers, freestanding cookers and built-in ovens across West London and Surrey, including ovens that won’t heat and cookers that trip the electrics.',
    about: [
      'A De’Longhi range cooker is a big investment, and most faults don’t mean replacing the whole cooker. Elements, thermostats, selector switches and fan motors can all be tested and replaced on their own.',
      'On a recent De’Longhi range cooker that kept tripping the electrics, testing showed the dual grill element had failed. Replacing it stopped the tripping.'
    ],
    appliances: [
      { planId: 'pricing-cooker', text: 'De’Longhi range cookers and ovens that won’t heat, trip the electrics, or have a grill or fan that has stopped working.' }
    ],
    faqs: [
      {
        question: 'My De’Longhi cooker keeps tripping the electrics. Is it safe to use?',
        answer: 'No. Switch the cooker off at its wall isolator and don’t keep resetting the power. Tripping usually means current is leaking to earth, most often through a heating element whose insulation has broken down. Our engineer can test each part to find the one at fault.'
      }
    ],
    photo: {
      src: delonghiCooker,
      alt: 'A De’Longhi stainless steel range cooker with a gas hob and two electric ovens in a customer’s kitchen',
      caption: 'This De’Longhi range cooker stopped tripping the electrics once our engineer replaced its failed grill element.'
    }
  },
  {
    slug: 'hotpoint',
    name: 'Hotpoint',
    description: `Hotpoint washing machine, dryer, dishwasher or oven broken? Independent Hotpoint repairs across West London & Surrey from ${price}, quoted before work begins.`,
    intro:
      'We repair Hotpoint washing machines, tumble dryers, dishwashers, ovens and cookers in homes across West London and Surrey.',
    about: [
      'Hotpoint appliances are in a huge number of UK kitchens. Hotpoint and Indesit machines are closely related and often use the same parts, which helps us find the right part quickly.',
      'Common jobs include washing machines that won’t drain or spin, dryers that run cold and ovens that have stopped heating.'
    ],
    appliances: [
      { planId: 'pricing-washing-machine' },
      { planId: 'pricing-dryer' },
      { planId: 'pricing-dishwasher' },
      { planId: 'pricing-cooker' }
    ],
    faqs: [
      {
        question: 'What if my Hotpoint appliance is part of a safety recall?',
        answer: 'Contact Hotpoint first. Recall work is carried out by the manufacturer free of charge, and you can check your model number on the manufacturer’s website. If your appliance isn’t affected, or the fault is unrelated, we can repair it.'
      }
    ]
  },
  {
    slug: 'indesit',
    name: 'Indesit',
    description: `Indesit washing machine, dryer, dishwasher or cooker not working? Independent Indesit repairs in West London & Surrey from ${price}. Price agreed before we start.`,
    intro:
      'We repair Indesit washing machines, tumble dryers, dishwashers and cookers across West London and Surrey, in family homes and rented properties.',
    about: [
      'Indesit makes affordable appliances that are found in many homes and rental properties. Because they share many parts with Hotpoint, spares are usually easy to get, which keeps repairs quick.',
      'We see a lot of Indesit washing machines that won’t drain or spin, and ovens with a failed element or fan motor.'
    ],
    appliances: [
      { planId: 'pricing-washing-machine' },
      { planId: 'pricing-dryer' },
      { planId: 'pricing-dishwasher' },
      { planId: 'pricing-cooker' }
    ],
    faqs: [
      {
        question: 'Do you repair Indesit appliances in rented homes?',
        answer: 'Yes. Tenants and landlords can both book. If you’re a tenant, check with your landlord or letting agent first, as they may want to arrange or approve the repair.'
      }
    ]
  },
  {
    slug: 'kenwood',
    name: 'Kenwood',
    description: `Kenwood cooker or oven not heating or taking too long to cook? Independent Kenwood repairs across West London & Surrey from ${price}, quoted up front.`,
    intro:
      'We repair Kenwood cookers and ovens, as well as washing machines and dishwashers, in homes across West London and Surrey.',
    about: [
      'Most of our Kenwood jobs are freestanding and range cookers. A main oven that stops working, or one that takes far too long to cook, usually comes down to one failed part rather than a worn-out cooker.',
      'On a 10-year-old Kenwood range cooker, our engineer replaced a faulty oven selector switch and the main oven worked again. On a Kenwood Special Edition cooker, a failed bottom oven element was the cause, and a replacement had it cooking properly again.'
    ],
    appliances: [
      { planId: 'pricing-cooker', text: 'Kenwood cookers and ovens that won’t heat, take too long to cook, or have a selector switch, element or fan that has failed.' },
      { planId: 'pricing-washing-machine' },
      { planId: 'pricing-dishwasher' }
    ],
    faqs: [
      {
        question: 'Why is my Kenwood oven taking so long to cook?',
        answer: 'Check the temperature and function settings first. If they’re right, one common cause is a failed heating element, such as the bottom element under the oven floor. An engineer can confirm it with electrical tests and replace the element.'
      }
    ],
    photo: {
      src: kenwoodCooker,
      alt: 'A black Kenwood Special Edition range cooker in a customer’s kitchen, showing its control panel and main oven door',
      caption: 'This Kenwood Special Edition cooker was cooking properly again after our engineer replaced its bottom oven element.'
    }
  },
  {
    slug: 'lg',
    name: 'LG',
    description: `LG washing machine showing OE, IE or UE? Independent LG washing machine, dryer and dishwasher repairs across West London & Surrey from ${price}.`,
    intro:
      'We repair LG washing machines, tumble dryers and dishwashers in homes across West London and Surrey, from error codes to noisy spins and drainage faults.',
    about: [
      'Many LG washing machines use a direct drive motor, with no belt between the motor and the drum. That removes one common wear part, but faults with the motor, the drain pump or the door lock still happen.',
      'LG machines show error codes on the display. Note the code before you call, as it helps us bring the parts most likely to be needed.'
    ],
    appliances: [
      { planId: 'pricing-washing-machine', text: 'LG washing machines showing OE (not draining), IE (not filling) or UE (unbalanced load), or noisy on spin.' },
      { planId: 'pricing-dryer' },
      { planId: 'pricing-dishwasher' }
    ],
    faqs: [
      {
        question: 'What does OE mean on an LG washing machine?',
        answer: 'OE means the machine can’t drain. Check the drain hose isn’t kinked and clean the drain pump filter, which is usually behind a small flap at the bottom front. If the code comes back, the drain pump may need replacing.'
      }
    ]
  },
  {
    slug: 'miele',
    name: 'Miele',
    description: `Miele washing machine, dishwasher, dryer or oven not working? Independent Miele repairs in West London & Surrey from ${price}, with a quote before work starts.`,
    intro:
      'We repair Miele washing machines, dishwashers, tumble dryers and ovens across West London and Surrey.',
    about: [
      'Miele designs its appliances for a long working life, so a fault on a Miele is usually well worth repairing rather than replacing.',
      'Miele machines show fault codes and messages on the display. Tell us the exact message and the model number when you book, so we can check parts before the visit.'
    ],
    appliances: [
      { planId: 'pricing-washing-machine' },
      { planId: 'pricing-dishwasher' },
      { planId: 'pricing-dryer' },
      { planId: 'pricing-cooker' }
    ],
    faqs: [
      {
        question: 'Is it worth repairing a Miele appliance?',
        answer: 'Usually, yes. Miele appliances are built to last and cost a lot to replace, so fixing a single failed part normally makes sense. We tell you what we find and the repair price before any work goes ahead.'
      }
    ]
  },
  {
    slug: 'neff',
    name: 'Neff',
    description: `Neff oven, dishwasher or washing machine not working? Independent Neff repairs, including Slide&Hide ovens, in West London & Surrey from ${price}.`,
    intro:
      'We repair Neff built-in ovens, dishwashers and integrated washing machines in homes across West London and Surrey.',
    about: [
      'Neff is best known for its built-in ovens, including models with the Slide&Hide door that slides away under the oven. We also repair Neff dishwashers and integrated washing machines.',
      'Neff is made by BSH, the same company as Bosch and Siemens, so many parts and fault codes are shared across the three brands.'
    ],
    appliances: [
      { planId: 'pricing-cooker', text: 'Neff built-in ovens that won’t heat, have a fan that won’t turn, or a Slide&Hide door that sticks.' },
      { planId: 'pricing-dishwasher', text: 'Neff integrated dishwashers that leak, won’t drain or show E15 or E24.' },
      { planId: 'pricing-washing-machine', text: 'Neff integrated washing machines that won’t drain, spin or fill.' }
    ],
    faqs: [
      {
        question: 'Do Bosch and Neff dishwashers use the same parts?',
        answer: 'Many do. Both brands are made by BSH, and their dishwashers often share pumps, seals and control parts. That makes parts easier to find, though we always match the part to your exact model number.'
      }
    ]
  },
  {
    slug: 'samsung',
    name: 'Samsung',
    description: `Samsung washing machine showing 4C, 5E or 5C? Independent Samsung washer, dryer, dishwasher and oven repairs in West London & Surrey from ${price}.`,
    intro:
      'We repair Samsung washing machines, tumble dryers, dishwashers and ovens in homes across West London and Surrey.',
    about: [
      'We repair Samsung washing machines, including EcoBubble and AddWash models, as well as Samsung tumble dryers, dishwashers and ovens.',
      'Samsung machines show error codes when something goes wrong. Note the code, and whether it appears at the start, middle or end of a cycle, before you contact us.'
    ],
    appliances: [
      { planId: 'pricing-washing-machine', text: 'Samsung washing machines showing 4C (water supply) or 5E and 5C (drainage), or with a door that won’t open.' },
      { planId: 'pricing-dryer' },
      { planId: 'pricing-dishwasher' },
      { planId: 'pricing-cooker' }
    ],
    faqs: [
      {
        question: 'What do 5E and 5C mean on a Samsung washing machine?',
        answer: 'Both point to a drainage problem: the machine can’t pump the water out. Check the drain hose isn’t kinked and clean the debris filter behind the small panel at the bottom front. If the code comes back, the drain pump or its wiring needs checking.'
      }
    ]
  },
  {
    slug: 'siemens',
    name: 'Siemens',
    description: `Siemens iQ washing machine, dryer, dishwasher or oven faulty? Independent Siemens repairs in West London & Surrey from ${price}, with a clear quote first.`,
    intro:
      'We repair Siemens washing machines, tumble dryers, dishwashers and ovens in homes across West London and Surrey.',
    about: [
      'Siemens appliances are made by BSH, the same company as Bosch and Neff. The Siemens iQ range of washing machines, dryers, dishwashers and ovens shares many parts and designs with Bosch models.',
      'On a recent Siemens iQ700 tumble dryer, the drum had stopped turning. Our engineer found a broken drive belt, fitted a genuine Siemens belt and the dryer was working again.'
    ],
    appliances: [
      { planId: 'pricing-dryer', text: 'Siemens iQ tumble dryers with a drum that won’t turn, no heat, or a water tank warning that won’t clear.' },
      { planId: 'pricing-washing-machine' },
      { planId: 'pricing-dishwasher' },
      { planId: 'pricing-cooker' }
    ],
    faqs: [
      {
        question: 'My Siemens tumble dryer runs but the drum won’t turn. What’s wrong?',
        answer: 'One of the most common causes is a broken drive belt, which connects the motor to the drum. With the dryer unplugged, a drum that spins very freely by hand points to the belt. First check the door is fully shut and the load isn’t too heavy.'
      }
    ],
    photo: {
      src: siemensDryer,
      alt: 'A white Siemens iQ700 tumble dryer with its top removed during a drive belt repair',
      caption: 'This Siemens iQ700 was running again after our engineer replaced its broken drive belt.'
    }
  },
  {
    slug: 'smeg',
    name: 'Smeg',
    description: `Smeg range cooker, oven, dishwasher or washing machine not working? Independent Smeg repairs across West London & Surrey from ${price}, quoted up front.`,
    intro:
      'We repair Smeg range cookers, ovens, dishwashers and washing machines in homes across West London and Surrey.',
    about: [
      'Smeg is an Italian brand known for its range cookers and distinctive styling. A Smeg cooker is usually worth repairing, and most faults come down to one part, such as an element, thermostat or fan motor.',
      'We also repair Smeg dishwashers and washing machines. Have the model number ready when you book, so we can check parts before the visit.'
    ],
    appliances: [
      { planId: 'pricing-cooker', text: 'Smeg range cookers and ovens that won’t heat, have a fan or grill that has stopped, or trip the electrics.' },
      { planId: 'pricing-dishwasher' },
      { planId: 'pricing-washing-machine' }
    ],
    faqs: [
      {
        question: 'Where do I find the model number on my Smeg appliance?',
        answer: 'On ovens and cookers it’s usually on a label on the frame you see when the oven door is open. On dishwashers it’s on the edge of the door, and on washing machines it’s around the door opening. A photo of the label is all we need.'
      }
    ]
  },
  {
    slug: 'whirlpool',
    name: 'Whirlpool',
    description: `Whirlpool washing machine, dryer, dishwasher or oven faulty? Independent Whirlpool repairs across West London & Surrey from ${price}, quoted before we start.`,
    intro:
      'We repair Whirlpool washing machines, tumble dryers, dishwashers and built-in ovens across West London and Surrey, freestanding and integrated.',
    about: [
      'Whirlpool washing machines, dryers, dishwashers and built-in ovens are common in UK kitchens, including many integrated models fitted by kitchen companies.',
      'Some Whirlpool, Hotpoint and Indesit appliances share parts, so we can usually find what’s needed quickly.'
    ],
    appliances: [
      { planId: 'pricing-washing-machine' },
      { planId: 'pricing-dryer' },
      { planId: 'pricing-dishwasher' },
      { planId: 'pricing-cooker' }
    ],
    faqs: [
      {
        question: 'Can you repair an integrated Whirlpool appliance?',
        answer: 'Yes. We repair integrated washing machines and dishwashers as well as freestanding ones. Some jobs need the appliance slid out of its housing, so let us know if it’s built in when you book.'
      }
    ]
  },
  {
    slug: 'zanussi',
    name: 'Zanussi',
    description: `Zanussi washing machine, dryer, dishwasher or oven not working? Independent Zanussi repairs in West London & Surrey from ${price}, with a quote first.`,
    intro:
      'We repair Zanussi washing machines, tumble dryers, dishwashers and ovens in homes across West London and Surrey.',
    about: [
      'Zanussi makes good-value appliances and is part of the Electrolux group, the same company as AEG. Many Zanussi and AEG models share parts.',
      'Common Zanussi repairs include washing machines that won’t drain, dishwashers that won’t heat or drain, and ovens that have stopped heating.'
    ],
    appliances: [
      { planId: 'pricing-washing-machine' },
      { planId: 'pricing-dryer' },
      { planId: 'pricing-dishwasher' },
      { planId: 'pricing-cooker' }
    ],
    faqs: [
      {
        question: 'Do Zanussi and AEG appliances share parts?',
        answer: 'Many do. Both brands belong to Electrolux, so some pumps, elements and control parts are the same. We always check your exact model number before ordering a part.'
      }
    ]
  }
];

const titleWithPrice = (name: string) => `${name} Appliance Repair in West London & Surrey | From ${price}`;
const titleWithoutPrice = (name: string) => `${name} Appliance Repair in West London & Surrey`;

export const brandPages: BrandPage[] = entries.map((entry) => ({
  ...entry,
  pageHref: `/${entry.slug}-appliance-repair/`,
  seoTitle:
    titleWithPrice(entry.name).length <= maxSearchTitleLength ? titleWithPrice(entry.name) : titleWithoutPrice(entry.name),
  appliances: entry.appliances.map(({ planId, text }) => ({
    planId,
    text: text ?? genericApplianceText[planId](entry.name)
  })),
  faqs: [...entry.faqs, ...sharedFaqs(entry.name)],
  whatsappUrl: `https://wa.me/${businessInfo.whatsappNumber}?text=${encodeURIComponent(
    `Hello, I need a ${entry.name} appliance repaired. My postcode is: `
  )}`
}));

const normalise = (text: string) => text.toLowerCase().replace(/[’']/g, '');

/** True when a blog post's title or tags mention this brand. */
export function postMentionsBrand(brand: BrandPage, post: { title: string; tags?: readonly string[] }): boolean {
  const names = [brand.name, ...(brand.aliases ?? [])].map(normalise);
  const haystack = normalise([post.title, ...(post.tags ?? [])].join(' '));
  return names.some((name) => new RegExp(`\\b${name}\\b`).test(haystack));
}

/** The brand page for a brand name as written elsewhere on the site, e.g. "SMEG" or "De'Longhi". */
export function brandPageFor(name: string): BrandPage | undefined {
  const wanted = normalise(name);
  return brandPages.find((brand) => [brand.name, ...(brand.aliases ?? [])].some((alias) => normalise(alias) === wanted));
}
