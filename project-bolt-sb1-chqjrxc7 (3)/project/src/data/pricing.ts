// Paper pricing - values are in Rupees per sheet
// The keys are quantity thresholds, and the values are prices for single and double-sided printing
export const paperPricing: Record<string, Record<number, { singleSided: number, doubleSided: number }>> = {
  '100': {
    25: { singleSided: 21, doubleSided: 29 },
    50: { singleSided: 18, doubleSided: 26 },
    100: { singleSided: 14, doubleSided: 22 },
    500: { singleSided: 12, doubleSided: 20 },
  },
  '130': {
    25: { singleSided: 23, doubleSided: 34 },
    50: { singleSided: 19, doubleSided: 30 },
    100: { singleSided: 15, doubleSided: 26 },
    500: { singleSided: 13, doubleSided: 23 },
  },
  '170': {
    25: { singleSided: 24, doubleSided: 36 },
    50: { singleSided: 20, doubleSided: 31 },
    100: { singleSided: 16, doubleSided: 27 },
    500: { singleSided: 14, doubleSided: 24 },
  },
  '200': {
    25: { singleSided: 27, doubleSided: 39 },
    50: { singleSided: 23, doubleSided: 34 },
    100: { singleSided: 18, doubleSided: 29 },
    500: { singleSided: 15, doubleSided: 26 },
  },
  '250': {
    25: { singleSided: 29, doubleSided: 41 },
    50: { singleSided: 24, doubleSided: 36 },
    100: { singleSided: 19, doubleSided: 30 },
    500: { singleSided: 16, doubleSided: 27 },
  },
  '300': {
    25: { singleSided: 30, doubleSided: 43 },
    50: { singleSided: 25, doubleSided: 37 },
    100: { singleSided: 20, doubleSided: 31 },
    500: { singleSided: 17, doubleSided: 28 },
  },
    'NT 200 micron': {
    25: { singleSided: 90, doubleSided: 113 },
    50: { singleSided: 75, doubleSided: 95 },
    100: { singleSided: 60, doubleSided: 76 },
    500: { singleSided: 51, doubleSided: 67 },
  },
};

// Sticker pricing - values are in Rupees per sheet
export const stickerPricing: Record<string, Record<number, number>> = {
  'Paper sticker': {
    25: 37,
    50: 30,
    100: 23,
    500: 18,
  },
  'Mirrorcoat': {
    25: 46,
    50: 37,
    100: 29,
    500: 23,
  },
  'Nontearable': {
    25: 59,
    50: 49,
    100: 38,
    500: 38,
  },
  'Gold': {
    25: 71,
    50: 59,
    100: 46,
    500: 38,
  },
  'Silver': {
    25: 68,
    50: 56,
    100: 44,
    500: 36,
  },
  'Holographic': {
    25: 80,
    50: 66,
    100: 52,
    500: 43,
  },
   'NT opaque': {
    25: 59,
    50: 49,
    100: 38,
    101: 31,
  },
   'paper sticker thick': {
    25: 38,
    50: 31,
    100: 24,
    101: 19,
  },
   'paper sticker thin': {
    25: 37,
    50: 30,
    100: 23,
    101: 18,
  },

  'NT sticker': {
    25: 58,
    50: 47,
    100: 37,
    101: 30,
  },
  'woodfree white': {
    25: 40,
    50: 32,
    100: 25,
    101: 20,
  },
  'transparent sticker': {
    25: 59,
    50: 49,
    100: 38,
    101: 31,
  },
  'NT matt thick': {
    25: 58,
    50: 47,
    100: 37,
    101: 30,
  },
};

// Banner pricing - values are in Rupees per square foot
export const bannerPricing: Record<string, { standard: number, eco: number }> = {
  'Flex': { standard: 12, eco: 24 },
  'Star Flex': { standard: 22, eco: 50 },
  'Black Back Flex': { standard: 14, eco: 36 },
  'Black Back Star Flex': { standard: 24, eco: 54 },
  'Vinyl': { standard: 24, eco: 45 },
  'Black Back Vinyl': { standard: 26, eco: 48 },
  'Vinyl With Lamination': { standard: 40, eco: 60 },
  'One Way Vision Print': { standard: 45, eco: 60 },
  'Transparent Sheet Print': { standard: 26, eco: 45 },
  'Backlit Printing': { standard: 34, eco: 55 },
  '3mm Sunboard': { standard: 60, eco: 75 },
  '5mm Sunboard': { standard: 80, eco: 90 },
  '3mm Laminated Sunboard': { standard: 75, eco: 95 },
  '5mm Laminated Sunboard': { standard: 95, eco: 95 },
  '3mm Sunpack': { standard: 55, eco: 105 },
};