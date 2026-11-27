import { businessInfo } from './site';
import { servicesList } from './services';

// Copy for /oven-repair/, the landing page for Google Ads oven and cooker repair campaigns.
// Keep claims to facts the business has confirmed (see brief.md): price, hours, area, experience.

const cookerService = servicesList.find((service) => service.id === 'service-cooker');

export const ovenRepairPath = '/oven-repair/';

export const ovenRepairWhatsAppUrl = `https://wa.me/${businessInfo.whatsappNumber}?text=${encodeURIComponent(
  'Hello, I need an oven repair. My oven is: '
)}`;

export const ovenRepairContent = {
  seo: {
    title: 'Oven & Cooker Repair in London & Surrey | From £75',
    description:
      'Oven not heating, tripping the power or cooking unevenly? Local engineers repair ovens and cookers across London & Surrey from £75. Open 8am–8pm every day.'
  },
  hero: {
    badge: 'Oven & cooker repairs · London & Surrey',
    headline: 'Oven & Cooker Repair in',
    highlight: 'London & Surrey',
    subheadline:
      'Oven not heating, tripping the power or cooking unevenly? An engineer comes to your home, finds the fault and gives you a clear quote before any work starts.',
    bullets: [
      `From ${businessInfo.startingPriceFormatted}, including diagnosis and labour`,
      'Open 8am – 8pm, 7 days a week',
      `${businessInfo.experienceYears} years repairing domestic appliances`,
      'Price agreed before any work goes ahead'
    ],
    callCta: `Call ${businessInfo.phoneFormatted}`,
    whatsappCta: 'WhatsApp an Engineer',
    bookCta: 'Book an Oven Repair',
    imageCaption: 'A Kenwood range cooker we repaired by replacing the oven selector switch.'
  },
  faultsSection: {
    badge: 'What we fix',
    title: 'Common Oven & Cooker Faults We Repair',
    subtitle:
      'Most oven faults come down to one failed part. Our engineer tests the oven to find it, then quotes for the repair.',
    faults: [
      {
        title: 'Oven not heating up',
        text: 'Usually a failed element, thermostat, selector switch or a burnt wire. We test each one to find the cause.'
      },
      {
        title: 'Fan oven not working',
        text: 'The fan does not spin, makes a grinding noise or blows cold air. Often the fan motor or the fan element.'
      },
      {
        title: 'Oven tripping the electrics',
        text: 'A cooker that trips the power when you switch it on often has an element leaking to earth. Stop using it until it has been checked.'
      },
      {
        title: 'Uneven cooking or burning',
        text: 'Food burns on one side or takes far longer than it should. Usually a thermostat or one element that has stopped working.'
      },
      {
        title: 'Grill not working',
        text: 'The grill stays cold while the oven still works, or the other way round. Usually the grill element or the function switch.'
      },
      {
        title: 'Door, hinge and seal problems',
        text: 'A door that will not close properly or a worn seal lets heat escape. We replace hinges, seals and door glass.'
      },
      {
        title: 'Clock, timer and control faults',
        text: 'Many ovens will not start until the clock is set. If yours still will not respond, the timer or control board may be at fault.'
      },
      {
        title: 'Electric & induction hobs',
        text: 'Zones that will not heat, flashing error codes or touch controls that do not respond.'
      }
    ]
  },
  typesSection: {
    title: 'Ovens and cookers we repair',
    types: [
      'Built-in single and double ovens',
      'Freestanding electric cookers',
      'Range cookers',
      'Fan, conventional and multifunction ovens',
      'Dual-fuel cookers',
      'Electric, ceramic and induction hobs'
    ],
    brandsTitle: 'Brands we repair',
    brands: [...(cookerService?.supportedBrands ?? []), 'Kenwood', "De'Longhi"]
  },
  pricingSection: {
    badge: 'Clear pricing',
    title: `Oven repairs from ${businessInfo.startingPriceFormatted}`,
    subtitle:
      'The price covers the visit, the fault diagnosis and the labour for the repair you approve. If a part is needed, we quote for it before any work goes ahead.'
  },
  jobsSection: {
    badge: 'Recent oven repairs',
    title: 'Ovens We Have Fixed Recently',
    subtitle: 'Real repairs from our engineers, with photos from the job.'
  },
  faqs: [
    {
      question: 'How much does an oven repair cost?',
      answer: `Our oven and cooker repairs start from ${businessInfo.startingPriceFormatted}. That covers the engineer's visit, the fault diagnosis and the labour for the repair you approve. If a part is needed, it is charged separately and we give you a clear quote for it before any work goes ahead.`
    },
    {
      question: 'Which areas do you cover?',
      answer:
        'We cover Greater London and Surrey within about 20 miles, including TW, UB, HA, SL, KT, GU, SW, W, NW, N, WC, EC, E, SE, EN, IG, RM, SM, CR and BR postcodes. Use the postcode checker on this page, or message us on WhatsApp if you are not sure.'
    },
    {
      question: 'When can an engineer come out?',
      answer:
        'We are open 8am to 8pm every day, including weekends. Call or WhatsApp us with your postcode and the fault and we will tell you the earliest visit we can offer.'
    },
    {
      question: 'Is it worth repairing my oven?',
      answer:
        'Usually, yes. Most oven faults come down to one replaceable part, such as an element, thermostat or switch, which costs far less than a new oven or cooker. If a repair is not worth it, our engineer will tell you honestly.'
    },
    {
      question: 'What should I do before the engineer arrives?',
      answer:
        'Note which functions still work, such as the grill, the fan or the top oven, and any error code on the display. If you can, find the model number on the rating plate, which is usually on the frame around the oven door. If the oven is tripping the power, smells of burning or has scorch marks, switch it off at the wall isolator and do not use it.'
    }
  ],
  ctaBanner: {
    hoursNotice: 'Open 8am – 8pm every day',
    title: 'Oven playing up? Talk to an engineer today.',
    subtitle: `Call or WhatsApp us with your postcode and what your oven is doing. Repairs from ${businessInfo.startingPriceFormatted}.`
  }
} as const;
