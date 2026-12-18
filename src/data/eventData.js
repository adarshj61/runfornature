export const EVENT_META = {
  title: 'RUN FOR NATURE 2027',
  subtitle: 'LIKE PARI – SEASON 1',
  tagline: 'Run. Live. Inspire!',
  organiser: 'Young Runners Foundation',
  supporter: 'Marathwada Constructions',
  dateLabel: 'Sunday, 31 January 2027',
  shortDate: '31 Jan 2027',
  timeRange: '5:00 AM – 9:00 AM',
  startTimeShort: '5:00 AM Onwards',
  targetIso: '2027-01-31T05:00:00+05:30',
  city: 'Chhatrapati Sambhajinagar, Maharashtra',
  cityShort: 'Chhatrapati Sambhajinagar',
  venue: 'To be announced',
  startingPrice: '₹499',
  expoDateLabel: 'Saturday, 30 January 2027',
};

export const NAV_LINKS = [
  { label: 'About Event' },
  { label: 'Race Categories' },
  { label: 'Event Details' },
  { label: 'Prizes' },
];

export const RACE_CATEGORIES = [
  {
    id: '5k',
    distance: '5K',
    unit: 'Kilometres',
    title: '5K Competitive Run',
    fee: '₹499',
    ctaLabel: 'Register for 5K',
    accent: 'green',
    highlights: [
      { label: 'Distance', value: '5 kilometres' },
      { label: 'Registration Fee', value: '₹499' },
      { label: 'Age Eligibility', value: 'Open to all age groups' },
      { label: 'Race Format', value: 'Competitive race' },
      {
        label: 'Cash Prize Eligibility',
        value: 'Participants aged 18 and above',
      },
    ],
    note: 'Participants below 18 years may participate in the 5K category but are not eligible for cash prizes.',
  },
  {
    id: '10k',
    distance: '10K',
    unit: 'Kilometres',
    title: '10K Competitive Run',
    fee: '₹699',
    ctaLabel: 'Register for 10K',
    accent: 'orange',
    highlights: [
      { label: 'Distance', value: '10 kilometres' },
      { label: 'Registration Fee', value: '₹699' },
      { label: 'Minimum Age', value: '18 years and above' },
      { label: 'Timing', value: 'Electronic chip timing' },
      { label: 'Cash Prizes', value: 'Yes — competitive age categories' },
    ],
    note: 'Competitive 10K runners receive an electronic timing chip linked to their assigned BIB and must cross all designated timing mats.',
  },
];

export const PARTICIPANT_BENEFITS = [
  {
    id: 'bib',
    icon: 'Tag',
    title: 'Official Race BIB',
    description: 'Official race BIB with timing facility for your registered category.',
  },
  {
    id: 'tshirt',
    icon: 'Shirt',
    title: 'Event T-Shirt',
    description: 'Official Run For Nature 2027 race-day T-shirt included with your kit.',
  },
  {
    id: 'medal',
    icon: 'Award',
    title: 'Finisher Medal',
    description: 'Finisher medal awarded upon successful completion of your registered race.',
  },
  {
    id: 'certificate',
    icon: 'FileCheck2',
    title: 'Digital Certificate',
    description: 'Official digital participation E-certificate following the event.',
  },
  {
    id: 'breakfast',
    icon: 'Coffee',
    title: 'Warm Breakfast',
    description: 'Warm breakfast served to all participants after completing the run.',
  },
  {
    id: 'hydration',
    icon: 'Droplets',
    title: 'Course Hydration',
    description: 'Water and energy drinks stationed along the course route.',
  },
  {
    id: 'medical',
    icon: 'HeartPulse',
    title: 'Medical Assistance',
    description: 'Dedicated medical support available throughout the marathon.',
  },
  {
    id: 'photography',
    icon: 'Camera',
    title: 'Event Photography',
    description: 'Race-day event photography and memorable marathon experience.',
  },
];

export const PRIZE_TABLES = {
  tenK: {
    title: '10K Competitive Category',
    subtitle: 'Electronic Chip Timing • Minimum Age 18+',
    rows: [
      {
        group: 'Men and Women, 18–30',
        first: '₹10,000',
        second: '₹7,000',
        third: '₹5,000',
      },
      {
        group: 'Men and Women, 30–40',
        first: '₹10,000',
        second: '₹7,000',
        third: '₹5,000',
      },
      {
        group: 'Men and Women, 40–50',
        first: '₹10,000',
        second: '₹7,000',
        third: '₹5,000',
      },
      {
        group: 'Veteran Men and Women, 50+',
        first: '₹10,000',
        second: '₹7,000',
        third: '₹5,000',
      },
    ],
  },
  fiveK: {
    title: '5K Competitive Category',
    subtitle: 'Competitive Run • Cash Prizes for 18+ Only',
    rows: [
      {
        group: 'Men and Women, 18–35',
        first: '₹5,000',
        second: '₹3,000',
        third: '₹2,000',
      },
      {
        group: 'Men and Women, 36–50',
        first: '₹5,000',
        second: '₹3,000',
        third: '₹2,000',
      },
      {
        group: 'Veteran Men and Women, 50+',
        first: '₹5,000',
        second: '₹3,000',
        third: '₹2,000',
      },
    ],
  },
};

export const PRIZE_CONDITIONS = [
  'Only adults aged 18 or older qualify for cash awards.',
  'Each individual prize group (Men/Women and age group) requires at least 15 registered participants to qualify for cash prizes.',
  'Rankings for prizes are determined by gun time, rather than individual chip times.',
  'Awards depend on result verification and applicable statutory tax deductions.',
  'Payments are transferred within 45 days after the race, subject to successful verification.',
  'Age eligibility is based on completed age on the event date and valid date-of-birth verification. Participants completing the next age milestone by event day are placed in the next category.',
];

export const SCHEDULE_DAYS = [
  {
    dayTag: 'DAY 01 • PRE-RACE EXPO',
    date: 'Saturday, 30 January 2027',
    title: 'Expo & Race Kit Collection',
    meta: [
      { label: 'Location', value: 'To be announced' },
      { label: 'Collection Hours', value: 'To be announced' },
    ],
    points: [
      'Participants must collect their BIB, goodie bag, and race kit during the official expo.',
      'Valid identification may be required for verification.',
      'Race kits cannot be claimed or delivered after the event if collection is missed.',
    ],
  },
  {
    dayTag: 'DAY 02 • RACE DAY',
    date: 'Sunday, 31 January 2027',
    title: 'Marathon Day',
    meta: [
      { label: 'Event Hours', value: '5:00 AM – 9:00 AM' },
      { label: 'City', value: 'Chhatrapati Sambhajinagar, Maharashtra' },
      { label: 'Exact Venue', value: 'To be announced' },
    ],
    points: [
      'Event begins at 5:00 AM onwards (published duration: 5:00 AM – 9:00 AM).',
      'Individual race start times and flag-off schedules will be shared through official event channels.',
      'Medical support, hydration stations, and warm post-run breakfast will be available.',
    ],
  },
];

export const EVENT_RULES = [
  {
    id: 'registration',
    title: 'Registration Rules',
    items: [
      'Registration charges are strictly non-refundable and non-transferable under all circumstances.',
      'Participants must compete only in the race category for which they have registered.',
      'Transferring, sharing, or exchanging a BIB with another participant is strictly prohibited.',
      'Participants must provide accurate personal information, including their date of birth, during registration.',
      'The organiser reserves the right to verify participant details and take appropriate action in case of discrepancies or violations.',
    ],
  },
  {
    id: 'bib-timing',
    title: 'BIB & Timing Rules',
    items: [
      'Competitive 10K participants will be timed using an electronic timing chip linked to their assigned BIB.',
      'Runners must pass all designated timing mats and checkpoints to ensure accurate recording of official timings.',
      'Assigned BIBs must remain visible and worn correctly throughout the race.',
      'Identity substitution, false identity participation, and BIB exchange are strictly forbidden.',
      'Private pacing or unauthorised piloting assistance is prohibited in competitive categories.',
      'Timing violations or unfair conduct can result in disqualification and further restrictions imposed by the organiser.',
    ],
  },
  {
    id: 'safety',
    title: 'Safety & General Guidelines',
    items: [
      'Participants are responsible for ensuring they are physically fit and medically ready to run their chosen distance.',
      'Participants with medical concerns are advised to consult their physician prior to participation.',
      'Medical support will be available during the event.',
      'Participants must follow the marked race route and all instructions from race officials, volunteers, medical teams, and event staff.',
      'Unsafe conduct or failure to follow safety instructions and rules may result in disqualification.',
      'The organisers retain authority over all decisions concerning event safety and management.',
    ],
  },
  {
    id: 'expo',
    title: 'Expo & Race Kit Instructions',
    items: [
      'Expo and BIB/race kit collection takes place on Saturday, 30 January 2027 (venue and collection hours to be announced).',
      'Participants must collect their BIB numbers, goodie bags, and race kits during the official expo before race day.',
      'Participants may be required to present valid identification for verification.',
      'Race kits will not be delivered or distributed after the event. Participants who fail to collect their kits during the expo will not be eligible to claim them later.',
    ],
  },
];

export const FAQ_ITEMS = [
  {
    q: 'When is the marathon?',
    a: 'Run For Nature 2027 – Like Pari – Season 1 takes place on Sunday, 31 January 2027, from 5:00 AM to 9:00 AM.',
  },
  {
    q: 'Where will the marathon take place?',
    a: 'The event will be held in Chhatrapati Sambhajinagar, Maharashtra. The exact venue will be announced through official event channels.',
  },
  {
    q: 'What is the registration fee?',
    a: 'The registration fee is ₹499 for the 5K Competitive Run and ₹699 for the 10K Competitive Run.',
  },
  {
    q: 'Can participants under 18 join the 5K?',
    a: 'Yes. The 5K Competitive Run is open to all age groups with no minimum age restriction. However, the 10K Competitive Run requires participants to be 18 years or older.',
  },
  {
    q: 'Are participants under 18 eligible for cash prizes?',
    a: 'No. Participants below 18 years may take part in the 5K category, but cash prizes are strictly eligible only for participants aged 18 years and above.',
  },
  {
    q: 'When can participants collect their race kits?',
    a: 'Race kits, BIB numbers, and goodie bags must be collected during the official Expo on Saturday, 30 January 2027 (venue and hours to be announced). Missed kits cannot be claimed or delivered after the event.',
  },
  {
    q: 'Is the registration fee refundable?',
    a: 'No. Registration fees are strictly non-refundable and non-transferable under all circumstances.',
  },
  {
    q: 'What benefits are included?',
    a: 'Every registered participant receives an official race BIB with timing facility, event T-shirt, finisher medal upon successful completion, digital participation E-certificate, warm breakfast after the run, water and energy drinks along the course, medical support, and event photography.',
  },
  {
    q: 'How do I register?',
    a: 'Click any Register Now button on this website to go directly to the official registration page on JoinTheEvent and complete your entry.',
  },
];
