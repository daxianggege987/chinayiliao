/**
 * English-only copy for MedTrip Estimate (informational tool; not medical advice).
 */

export const APP_NAME = 'MedTrip Estimate';

export const home = {
  headline: 'Compare care abroad vs. at home',
  sub:
    'A neutral trip-cost estimator for people weighing medical or dental care outside their home country. We do not provide medical advice.',
  bullets: [
    'Enter your own price quotes—nothing here is a treatment offer.',
    'See if estimated savings could cover flights, hotels, and local costs.',
    'Read planning tips and the full disclaimer before making decisions.',
  ],
  ctaCalculator: 'Open estimator',
  ctaDisclaimer: 'Disclaimer',
};

export const calculator = {
  title: 'Trip cost estimator',
  intro:
    'All amounts are in USD. Replace every number with quotes from providers you trust.',
  labels: {
    homeCost: 'Quoted cost at home (USD)',
    destCost: 'Quoted cost at destination (USD)',
    airfare: 'Round-trip airfare (USD)',
    hotelNights: 'Hotel nights',
    hotelPerNight: 'Hotel per night (USD)',
    misc: 'Visa, local transport, food, misc. (USD)',
  },
  placeholders: {
    homeCost: 'e.g. 12000',
    destCost: 'e.g. 4500',
    airfare: 'e.g. 1400',
    hotelNights: 'e.g. 5',
    hotelPerNight: 'e.g. 90',
    misc: 'e.g. 400',
  },
  results: {
    title: 'Summary',
    totalTrip: 'Total estimated trip (care + travel)',
    savings: 'vs. home quote',
    positive: 'Estimated savings vs. home quote',
    negative: 'Trip may cost more than home quote',
    note: 'This is arithmetic only—not a recommendation to travel for care.',
  },
  reset: 'Reset to samples',
};

export const guide = {
  title: 'Planning notes',
  sections: [
    {
      heading: 'What this app is for',
      body:
        'Use it to organize numbers you already have: quotes from hospitals or clinics, airfare from airlines or travel sites, and a realistic hotel budget. It does not diagnose conditions or recommend providers.',
    },
    {
      heading: 'Typical items people compare',
      body:
        'Dental implants or multi-tooth work, joint replacement when private quotes are high, IVF cycles, major imaging (MRI/PET), and elective surgery where home-country wait times or out-of-pocket costs are large. Your situation is unique—verify everything with licensed professionals.',
    },
    {
      heading: 'Before you book travel',
      body:
        'Confirm how follow-up care works when you return home, what language support exists, what is included in the quote (implants, anesthesia, facility fees), and cancellation policies. Carry copies of records and imaging.',
    },
  ],
  linkDisclaimer: 'Full disclaimer',
};

export const disclaimer = {
  title: 'Disclaimer',
  paragraphs: [
    'MedTrip Estimate is an informational tool for personal budgeting. It is not medical advice, diagnosis, or treatment. We are not a hospital, clinic, or travel agency.',
    'All figures you enter are under your control. We do not verify prices, outcomes, or provider quality. Any public ranges or examples elsewhere in the app are illustrative only and may be wrong for your region or year.',
    'Traveling for care involves medical, legal, and financial risks. Consult qualified healthcare providers and appropriate professionals before making decisions.',
    'Use of this app is at your own risk. To the maximum extent permitted by law, we disclaim liability for any loss or damage arising from reliance on these estimates.',
  ],
};
