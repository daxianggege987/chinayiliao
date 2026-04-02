export type TripInputs = {
  homeCost: number;
  destCost: number;
  airfare: number;
  hotelNights: number;
  hotelPerNight: number;
  misc: number;
};

export type TripResult = {
  hotelTotal: number;
  totalTrip: number;
  savingsVsHome: number;
};

export function parseUsd(raw: string): number {
  const n = parseFloat(raw.replace(/,/g, '').trim());
  return Number.isFinite(n) && n >= 0 ? n : 0;
}

export function computeTrip(inputs: TripInputs): TripResult {
  const hotelTotal = inputs.hotelNights * inputs.hotelPerNight;
  const totalTrip = inputs.destCost + inputs.airfare + hotelTotal + inputs.misc;
  const savingsVsHome = inputs.homeCost - totalTrip;
  return { hotelTotal, totalTrip, savingsVsHome };
}

/** Sample defaults for first launch / reset (illustrative only). */
export const SAMPLE_INPUTS: Record<keyof TripInputs, string> = {
  homeCost: '12000',
  destCost: '4500',
  airfare: '1400',
  hotelNights: '6',
  hotelPerNight: '95',
  misc: '350',
};
