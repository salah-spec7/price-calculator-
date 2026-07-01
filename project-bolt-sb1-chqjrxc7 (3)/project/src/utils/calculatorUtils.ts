export const convertToInches = (value: number, fromUnit: string): number => {
  switch (fromUnit) {
    case 'mm':
      return value / 25.4;
    case 'cm':
      return value / 2.54;
    case 'feet':
      return value * 12;
    case 'inches':
    default:
      return value;
  }
};

export const paperMaterialOptions = ['200', '250', '300', '100', '130', '170'];

export const stickerMaterialOptions = [
  'Paper',
  'Mirrorcoat',
  'Nontearable',
  'Gold',
  'Silver',
  'Holographic',
  'NT opaque',
  'paper sticker thick',
  'paper sticker thin',
  'NT sticker',
  'woodfree white',
  'transparent sticker',
  'NT matt thick'
];

export const bannerMaterialOptions = [
  'Flex',
  'Star Flex',
  'Black Back Flex',
  'Black Back Star Flex',
  'Vinyl',
  'Black Back Vinyl',
  'Vinyl With Lamination',
  'One Way Vision Print',
  'Transparent Sheet Print',
  'Backlit Printing',
  '3mm Sunboard',
  '5mm Sunboard',
  '3mm Laminated Sunboard',
  '5mm Laminated Sunboard',
  '3mm Sunpack'
];