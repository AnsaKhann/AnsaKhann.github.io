import type { ImageMetadata } from 'astro';
import siemensDryer from '../assets/blog/siemens-tumble-dryer-drive-belt/siemens-tumble-dryer-opened-for-repair.jpg';
import boschWasher from '../assets/blog/bosch-washing-machine-check-inlet/faulty-inlet-valve-bosch-washing-machine.jpg';
import aegDishwasher from '../assets/blog/aeg-dishwasher-overflowing/aeg-dishwasher-overflowing.jpg';
import { businessInfo } from './site';
import { coverageSummary } from './service-areas';

export interface RepairPageContent {
  seo: { title: string; description: string };
  hero: {
    badge?: string;
    headline: string;
    highlight: string;
    subheadline: string;
    bullets: readonly string[];
    bookCta: string;
    imageCaption: string;
  };
  faultsSection: {
    badge?: string;
    title: string;
    subtitle: string;
    faults: readonly { title: string; text: string }[];
  };
  typesSection: { title: string; types: readonly string[] };
  pricingSection: { badge?: string; title: string; subtitle: string };
  jobsSection: { badge?: string; title: string; subtitle: string };
  faqs: readonly { question: string; answer: string }[];
  ctaBanner: { hoursNotice: string; title: string; subtitle: string };
}

interface RepairPageEntry {
  planId: string;
  photo: ImageMetadata;
  photoAlt: string;
  content: RepairPageContent;
}

const price = businessInfo.startingPriceFormatted;
const heroBullets = [
  `From ${price}, including diagnosis and labour for the repair you approve`,
  'Parts quoted before work begins',
  businessInfo.openingHoursShort
];
const pricingDetails =
  'The starting price covers on-site diagnosis and labour for the repair you approve. If you need a part, we quote it separately. The return visit to fit an ordered part is included.';
const costAnswer = `Repairs start from ${price}. ${pricingDetails}`;
const coverageAnswer =
  `Call or message us on WhatsApp to book. ${coverageSummary} The full list of districts is on this page, and the postcode checker confirms coverage for your address.`;
const ctaSubtitle =
  'Call or WhatsApp with your postcode, appliance model and what happens when you run it. We’ll confirm coverage and check available visits.';

export const repairPages: RepairPageEntry[] = [
  {
    planId: 'pricing-dryer',
    photo: siemensDryer,
    photoAlt: 'White Siemens iQ700 tumble dryer with its top removed during a drive belt repair',
    content: {
      seo: {
        title: `Tumble Dryer Repair in West London & Surrey | From ${price}`,
        description: `Dryer not heating or turning? Ask Appliance Repairs fixes vented, condenser and heat pump tumble dryers in West London and Surrey from ${price}.`
      },
      hero: {
        headline: 'Tumble Dryer Repair in',
        highlight: 'West London & Surrey',
        subheadline: 'Ask Appliance Repairs fixes tumble dryers that won’t turn, heat or dry clothes properly. We visit homes across West London and Surrey and explain the fault before you approve the repair.',
        bullets: heroBullets,
        bookCta: 'Book a Tumble Dryer Repair',
        imageCaption: 'This Siemens iQ700 was running again after our engineer replaced its broken drive belt.'
      },
      faultsSection: {
        title: 'Tumble dryer faults we fix',
        subtitle: 'Tell us if the drum turns, whether the dryer warms up, and when in the cycle the fault appears.',
        faults: [
          { title: 'Drum won’t turn', text: 'If the dryer starts and the drum stays still, the drive belt or motor may have failed. We check the drive system before ordering a part.' },
          { title: 'Dryer runs cold', text: 'Heating faults depend on the dryer type. We check the heater and thermostat on suitable models, or diagnose the heating system on heat pump dryers.' },
          { title: 'Clothes stay damp', text: 'Restricted airflow or a moisture sensor fault can extend drying times or end a cycle early. Tell us whether the cycle finishes normally.' },
          { title: 'Tank warning stays on', text: 'If an empty tank still shows as full, a blocked water path, pump or sensor may be stopping collected water from reaching the tank.' },
          { title: 'Dryer squeaks or rumbles', text: 'A worn roller, bearing or belt tensioner can make the noise change as the drum turns. Tell us if it starts as soon as the drum moves.' },
          { title: 'Cycle stops unexpectedly', text: 'A door latch, overheating or a sensor fault can interrupt a cycle. Note any warning lights or error codes before you contact us.' }
        ]
      },
      typesSection: {
        title: 'Tumble dryers we repair',
        types: ['Vented dryers', 'Condenser dryers', 'Heat pump dryers']
      },
      pricingSection: { title: `Tumble dryer repairs from ${price}`, subtitle: pricingDetails },
      jobsSection: {
        title: 'From a tumble dryer repair visit',
        subtitle: 'See how we diagnosed a stationary drum on a Siemens iQ700 and got it turning again.'
      },
      faqs: [
        { question: 'How much does a tumble dryer repair cost?', answer: costAnswer },
        { question: 'Why does my tumble dryer run but the drum won’t turn?', answer: 'A broken drive belt is a common cause. The motor or a jam in the drum can cause similar symptoms. If the door closes correctly and the drum still won’t turn, stop the cycle and arrange a diagnosis.' },
        { question: 'Why is my tumble dryer taking longer than usual?', answer: 'An overloaded drum or a clogged lint filter can extend drying times. Check the load and clean the accessible filter as the manual directs. If the problem persists, tell us whether clothes come out cold or warm and damp.' },
        { question: 'Do you repair heat pump tumble dryers?', answer: 'Yes. We work on heat pump, condenser and vented tumble dryers. Share the make and model when you enquire so we can check the fault and parts availability.' },
        { question: 'Where can I book a tumble dryer repair?', answer: coverageAnswer }
      ],
      ctaBanner: { hoursNotice: businessInfo.openingHoursShort, title: 'Book a tumble dryer repair', subtitle: ctaSubtitle }
    }
  },
  {
    planId: 'pricing-washing-machine',
    photo: boschWasher,
    photoAlt: 'Engineer holding the faulty water inlet valve removed from a white Bosch washing machine',
    content: {
      seo: {
        title: `Washing Machine Repair in West London & Surrey | From ${price}`,
        description: `Washer won’t drain, spin or fill? Ask Appliance Repairs fixes washing machines and washer-dryers in West London and Surrey from ${price}.`
      },
      hero: {
        headline: 'Washing Machine Repair in',
        highlight: 'West London & Surrey',
        subheadline: 'Ask Appliance Repairs fixes washing machines that won’t drain, spin or fill. We come to your home in West London or Surrey, find the fault and explain your repair options.',
        bullets: heroBullets,
        bookCta: 'Book a Washing Machine Repair',
        imageCaption: 'Replacing this Bosch inlet valve cleared the machine’s “Check inlet” warning.'
      },
      faultsSection: {
        title: 'Washing machine faults we fix',
        subtitle: 'If your machine stops mid-cycle, tell us whether it stopped while filling, draining or spinning.',
        faults: [
          { title: 'Water left in the drum', text: 'A blocked filter, restricted drain hose or faulty pump can leave water behind. The machine may also keep the door locked until it drains.' },
          { title: 'Machine won’t spin', text: 'An uneven load can stop the final spin. If it happens with different loads, we check drainage and the drum drive for a fault.' },
          { title: 'Machine won’t fill', text: 'A supply issue, restricted inlet hose or faulty inlet valve can slow or stop filling. Note whether the display shows an inlet warning.' },
          { title: 'Water leaking', text: 'A damaged door seal, hose or detergent drawer can leak at different stages of the wash. Tell us where you first saw water without running the machine again.' },
          { title: 'Loud rumble or banging', text: 'Noise during a spin can come from an imbalanced load, worn bearings or suspension. A scraping sound can point to something caught near the drum.' },
          { title: 'Door stuck or won’t latch', text: 'Water left in the drum can keep the lock engaged. If the drum is empty and the door still won’t open, the latch or interlock may need attention.' }
        ]
      },
      typesSection: {
        title: 'Washing machines we repair',
        types: ['Freestanding washing machines', 'Integrated washing machines', 'Combined washer-dryers']
      },
      pricingSection: { title: `Washing machine repairs from ${price}`, subtitle: pricingDetails },
      jobsSection: {
        title: 'Washing machine repairs and advice',
        subtitle: 'See how we fixed a Bosch inlet warning and what to look for when a washer leaves water in the drum.'
      },
      faqs: [
        { question: 'How much does a washing machine repair cost?', answer: costAnswer },
        { question: 'Why is my washing machine full of water and refusing to spin?', answer: 'Most machines skip the spin if they cannot drain. A blocked filter, restricted drain hose or faulty pump are possible causes. Keep the door closed while water is visible and follow your model’s manual for safe draining.' },
        { question: 'What does “Check inlet” mean on a Bosch washing machine?', answer: 'It means the washer is not taking in water fast enough. If the supply tap is open and the inlet hose is visibly clear of kinks, an engineer can check the inlet valve and the rest of the fill system.' },
        { question: 'Do you repair integrated washing machines and washer-dryers?', answer: 'Yes. We work on freestanding and integrated washing machines and combined washer-dryers. Let us know if the machine is built into a unit so we can discuss access before the visit.' },
        { question: 'Where can I book a washing machine repair?', answer: coverageAnswer }
      ],
      ctaBanner: { hoursNotice: businessInfo.openingHoursShort, title: 'Book a washing machine repair', subtitle: ctaSubtitle }
    }
  },
  {
    planId: 'pricing-dishwasher',
    photo: aegDishwasher,
    photoAlt: 'Integrated AEG dishwasher with its door open, showing the racks and tub in a customer’s kitchen',
    content: {
      seo: {
        title: `Dishwasher Repair in West London & Surrey | From ${price}`,
        description: `Dishwasher leaking or not draining? Ask Appliance Repairs fixes freestanding and integrated dishwashers in West London and Surrey from ${price}.`
      },
      hero: {
        headline: 'Dishwasher Repair in',
        highlight: 'West London & Surrey',
        subheadline: 'Ask Appliance Repairs fixes dishwashers that leak, leave standing water or stop cleaning properly. We diagnose the fault at your home in West London or Surrey and quote before you approve the repair.',
        bullets: heroBullets,
        bookCta: 'Book a Dishwasher Repair',
        imageCaption: 'We cleared a blocked pressure hose on this AEG dishwasher so it could detect the correct water level.'
      },
      faultsSection: {
        title: 'Dishwasher faults we fix',
        subtitle: 'Tell us whether water stays in the tub, appears on the floor or keeps the drain pump running.',
        faults: [
          { title: 'Water left above the filter', text: 'A clogged filter, restricted drain hose or faulty drain pump can leave standing water across the bottom of the tub.' },
          { title: 'Dishwasher leaks or overfills', text: 'Leaks can come from a seal or hose. Overfilling can point to a water-level sensor or inlet fault. Where the water appears helps narrow it down.' },
          { title: 'Dishes still dirty', text: 'Blocked spray arms or poor water circulation can leave food on dishes. Tell us if it affects both racks or mainly one.' },
          { title: 'Dishes come out cold and wet', text: 'Some programmes dry less than others. If your usual cycle changes suddenly, we can check whether the machine is heating the wash water correctly.' },
          { title: 'Detergent tablet stays in the drawer', text: 'A blocked dispenser, a jammed lid or poor spray coverage can leave an undissolved tablet. Note whether the lid opened at all.' },
          { title: 'Pump runs continuously', text: 'If the pump keeps running and the machine won’t start a wash, flood protection may have detected water in the base.' }
        ]
      },
      typesSection: {
        title: 'Dishwashers we repair',
        types: ['Freestanding dishwashers', 'Integrated dishwashers']
      },
      pricingSection: { title: `Dishwasher repairs from ${price}`, subtitle: pricingDetails },
      jobsSection: {
        title: 'From a dishwasher repair visit',
        subtitle: 'See what triggered flood protection on an AEG dishwasher and how clearing a blocked pressure hose fixed it.'
      },
      faqs: [
        { question: 'How much does a dishwasher repair cost?', answer: costAnswer },
        { question: 'Why is there standing water in my dishwasher?', answer: 'Water covering the tub floor after a completed cycle can mean the dishwasher is not draining. The filter, waste hose and drain pump are common places to check. A small amount below the filter may be normal for your model.' },
        { question: 'What should I do if my dishwasher is leaking or overflowing?', answer: 'Stop using it. If you can safely reach a dry power switch and the water supply valve, switch both off. Keep clear of wet sockets and tell us where you saw the leak and whether the machine showed a code.' },
        { question: 'Do you repair integrated dishwashers?', answer: 'Yes. We work on integrated and freestanding dishwashers. Send us the make and model and tell us how it is fitted so we can discuss access before the visit.' },
        { question: 'Where can I book a dishwasher repair?', answer: coverageAnswer }
      ],
      ctaBanner: { hoursNotice: businessInfo.openingHoursShort, title: 'Book a dishwasher repair', subtitle: ctaSubtitle }
    }
  }
];
